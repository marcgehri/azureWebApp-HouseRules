'use strict';

const FALLBACK_RULES = {
    en: { title: 'House Rules', sections: {} },
    de: { title: 'Hausordnung', sections: {} },
    es: { title: 'Normas de la casa', sections: {} }
};

module.exports = async function (context, req) {
    context.res = {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        body: FALLBACK_RULES
    };
};
