'use strict';

// ── State ───────────────────────────────────────────────────────────────────
let rules = null;
let currentLang = 'en';
const LANGUAGES = ['en', 'de', 'es'];
const LANG_LABELS = { en: 'English', de: 'Deutsch', es: 'Español' };

// ── Boot ────────────────────────────────────────────────────────────────────
async function init() {
    try {
        setLoadingMsg('Checking authentication…');

        const authRes = await fetch('/.auth/me');
        const authData = await authRes.json();

        if (!authData.clientPrincipal) {
            window.location.href = '/.auth/login/aad?post_login_redirect_uri=/admin';
            return;
        }

        document.getElementById('user-name').textContent =
            authData.clientPrincipal.userDetails || authData.clientPrincipal.userId;

        setLoadingMsg('Loading rules…');

        const rulesRes = await fetch('/api/getRules');
        if (!rulesRes.ok) throw new Error('Failed to load rules (' + rulesRes.status + ')');
        rules = await rulesRes.json();

        document.getElementById('loading-screen').hidden = true;
        document.getElementById('app').hidden = false;

        document.getElementById('save-btn').addEventListener('click', saveRules);
        renderAll();
    } catch (err) {
        setLoadingMsg('Error: ' + err.message + ' — please refresh.');
    }
}

function setLoadingMsg(msg) {
    document.getElementById('loading-msg').textContent = msg;
}

// ── Render ───────────────────────────────────────────────────────────────────
function renderAll() {
    renderLangTabs();
    renderContent();
}

function renderLangTabs() {
    const container = document.getElementById('lang-tabs');
    container.innerHTML = '';
    LANGUAGES.forEach(lang => {
        const btn = document.createElement('button');
        btn.className = 'tab-btn' + (lang === currentLang ? ' active' : '');
        btn.textContent = LANG_LABELS[lang];
        btn.addEventListener('click', () => { currentLang = lang; renderAll(); });
        container.appendChild(btn);
    });
}

function renderContent() {
    const area = document.getElementById('content-area');
    area.innerHTML = '';

    const langData = rules[currentLang];

    // Page title
    const titleGroup = document.createElement('div');
    titleGroup.className = 'page-title-group';
    const titleLabel = document.createElement('label');
    titleLabel.textContent = 'Page Title:';
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.className = 'page-title-input';
    titleInput.value = langData.title || '';
    titleInput.addEventListener('input', e => { rules[currentLang].title = e.target.value; });
    titleGroup.appendChild(titleLabel);
    titleGroup.appendChild(titleInput);
    area.appendChild(titleGroup);

    // Sections
    const sections = langData.sections || {};
    Object.entries(sections).forEach(([key, section]) => {
        area.appendChild(buildSectionCard(key, section));
    });

    // Add section button
    const addRow = document.createElement('div');
    addRow.className = 'add-section-row';
    const addSectionBtn = document.createElement('button');
    addSectionBtn.className = 'btn btn-secondary';
    addSectionBtn.textContent = '+ Add Section';
    addSectionBtn.addEventListener('click', addSection);
    addRow.appendChild(addSectionBtn);
    area.appendChild(addRow);
}

// ── Section card ─────────────────────────────────────────────────────────────
function buildSectionCard(key, section) {
    const card = document.createElement('div');
    card.className = 'section-card';

    // Header
    const header = document.createElement('div');
    header.className = 'section-header';

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.className = 'section-title-input';
    titleInput.value = section.title || '';
    titleInput.placeholder = 'Section title';
    titleInput.addEventListener('input', e => {
        rules[currentLang].sections[key].title = e.target.value;
    });

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-danger btn-sm';
    removeBtn.textContent = 'Remove Section';
    removeBtn.addEventListener('click', () => removeSection(key));

    header.appendChild(titleInput);
    header.appendChild(removeBtn);
    card.appendChild(header);

    // Body — items
    const body = document.createElement('div');
    body.className = 'section-body';
    (section.items || []).forEach((item, idx) => {
        body.appendChild(buildItemRow(key, idx, item));
    });
    card.appendChild(body);

    // Add item button
    const addRow = document.createElement('div');
    addRow.className = 'add-item-row';
    const addItemBtn = document.createElement('button');
    addItemBtn.className = 'btn btn-secondary btn-sm';
    addItemBtn.textContent = '+ Add Item';
    addItemBtn.addEventListener('click', () => {
        rules[currentLang].sections[key].items.push('');
        renderContent();
    });
    addRow.appendChild(addItemBtn);
    card.appendChild(addRow);

    return card;
}

// ── Item row (simple string or object with subitems) ─────────────────────────
function buildItemRow(sectionKey, idx, item) {
    const row = document.createElement('div');
    row.className = 'item-row';

    if (typeof item === 'string') {
        // Simple text item
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'item-text-input';
        input.value = item;
        input.placeholder = 'Item text';
        input.addEventListener('input', e => {
            rules[currentLang].sections[sectionKey].items[idx] = e.target.value;
        });

        const actions = document.createElement('div');
        actions.className = 'item-actions';

        const subBtn = document.createElement('button');
        subBtn.className = 'btn btn-secondary btn-xs';
        subBtn.title = 'Convert to item with sub-bullets';
        subBtn.textContent = '+ Sub-bullets';
        subBtn.addEventListener('click', () => {
            rules[currentLang].sections[sectionKey].items[idx] = {
                text: rules[currentLang].sections[sectionKey].items[idx],
                subitems: ['']
            };
            renderContent();
        });

        const delBtn = document.createElement('button');
        delBtn.className = 'btn btn-danger btn-xs';
        delBtn.textContent = '✕';
        delBtn.title = 'Remove item';
        delBtn.addEventListener('click', () => {
            rules[currentLang].sections[sectionKey].items.splice(idx, 1);
            renderContent();
        });

        actions.appendChild(subBtn);
        actions.appendChild(delBtn);
        row.appendChild(input);
        row.appendChild(actions);

    } else if (item && typeof item === 'object') {
        // Complex item with subitems
        const complex = document.createElement('div');
        complex.className = 'item-complex';

        // Header row
        const headerRow = document.createElement('div');
        headerRow.className = 'item-header-row';

        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.className = 'item-text-input';
        textInput.value = item.text || '';
        textInput.placeholder = 'Item text';
        textInput.addEventListener('input', e => {
            rules[currentLang].sections[sectionKey].items[idx].text = e.target.value;
        });

        const actions = document.createElement('div');
        actions.className = 'item-actions';

        const flatBtn = document.createElement('button');
        flatBtn.className = 'btn btn-secondary btn-xs';
        flatBtn.title = 'Convert back to simple item (removes sub-bullets)';
        flatBtn.textContent = '− Sub-bullets';
        flatBtn.addEventListener('click', () => {
            rules[currentLang].sections[sectionKey].items[idx] = item.text || '';
            renderContent();
        });

        const delBtn = document.createElement('button');
        delBtn.className = 'btn btn-danger btn-xs';
        delBtn.textContent = '✕';
        delBtn.title = 'Remove item';
        delBtn.addEventListener('click', () => {
            rules[currentLang].sections[sectionKey].items.splice(idx, 1);
            renderContent();
        });

        actions.appendChild(flatBtn);
        actions.appendChild(delBtn);
        headerRow.appendChild(textInput);
        headerRow.appendChild(actions);
        complex.appendChild(headerRow);

        // Subitems
        const subList = document.createElement('div');
        subList.className = 'subitems-list';
        (item.subitems || []).forEach((sub, subIdx) => {
            const subRow = document.createElement('div');
            subRow.className = 'subitem-row';

            const bullet = document.createElement('span');
            bullet.className = 'subitem-bullet';
            bullet.textContent = '›';

            const subInput = document.createElement('input');
            subInput.type = 'text';
            subInput.className = 'subitem-input';
            subInput.value = sub;
            subInput.placeholder = 'Sub-bullet text';
            subInput.addEventListener('input', e => {
                rules[currentLang].sections[sectionKey].items[idx].subitems[subIdx] = e.target.value;
            });

            const subDelBtn = document.createElement('button');
            subDelBtn.className = 'btn btn-danger btn-xs';
            subDelBtn.textContent = '✕';
            subDelBtn.title = 'Remove sub-bullet';
            subDelBtn.addEventListener('click', () => {
                rules[currentLang].sections[sectionKey].items[idx].subitems.splice(subIdx, 1);
                renderContent();
            });

            subRow.appendChild(bullet);
            subRow.appendChild(subInput);
            subRow.appendChild(subDelBtn);
            subList.appendChild(subRow);
        });
        complex.appendChild(subList);

        // Add sub-bullet
        const addSubRow = document.createElement('div');
        addSubRow.className = 'add-subitem-row';
        const addSubBtn = document.createElement('button');
        addSubBtn.className = 'btn btn-secondary btn-xs';
        addSubBtn.textContent = '+ Sub-bullet';
        addSubBtn.addEventListener('click', () => {
            if (!Array.isArray(rules[currentLang].sections[sectionKey].items[idx].subitems)) {
                rules[currentLang].sections[sectionKey].items[idx].subitems = [];
            }
            rules[currentLang].sections[sectionKey].items[idx].subitems.push('');
            renderContent();
        });
        addSubRow.appendChild(addSubBtn);
        complex.appendChild(addSubRow);

        row.appendChild(complex);
    }

    return row;
}

// ── Mutations ────────────────────────────────────────────────────────────────
function addSection() {
    const key = 'section_' + Date.now();
    LANGUAGES.forEach(lang => {
        if (!rules[lang].sections) rules[lang].sections = {};
        rules[lang].sections[key] = { title: 'New Section', items: [] };
    });
    renderAll();
}

function removeSection(key) {
    if (!confirm('Remove this section from ALL languages? This cannot be undone.')) return;
    LANGUAGES.forEach(lang => {
        delete rules[lang].sections[key];
    });
    renderAll();
}

// ── Save ─────────────────────────────────────────────────────────────────────
async function saveRules() {
    const btn = document.getElementById('save-btn');
    const status = document.getElementById('save-status');

    btn.disabled = true;
    btn.textContent = 'Saving…';
    status.textContent = '';
    status.className = '';

    try {
        const res = await fetch('/api/updateRules', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rules)
        });

        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `HTTP ${res.status}`);
        }

        status.textContent = '✓ Saved successfully';
        status.className = 'status-ok';
    } catch (err) {
        status.textContent = '✗ ' + err.message;
        status.className = 'status-err';
    } finally {
        btn.disabled = false;
        btn.textContent = 'Save Changes';
        setTimeout(() => { status.textContent = ''; status.className = ''; }, 5000);
    }
}

// ── Start ────────────────────────────────────────────────────────────────────
init();
