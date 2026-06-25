// Fallback rules — used when the API is unavailable.
// Edit content via /admin (requires Entra ID login).
let rules = {
    en: {
        title: "House Rules",
        sections: {
            general: {
                title: "General",
                items: [
                    "Please treat the apartment and its inventory with care.",
                    "Report any damages or issues immediately.",
                    "Only registered guests are allowed to stay overnight.",
                    "Smoking is not permitted inside the apartment.",
                    "Please close all windows and doors when leaving the apartment.",
                    "Turn off lights and electrical devices when not in use."
                ]
            },
            kitchen: {
                title: "Kitchen",
                items: [
                    "Small tap for drinking water with osmosis filter.",
                    "Please clean dishes, cutlery, and surfaces after use.",
                    "Always wipe kitchen countertops (wood) dry",
                    "Do not place hot pans or objects on kitchen countertops! - Burn marks",
                    "Do not leave food or dirty dishes overnight. (Ants!)",
                    "Use appliances according to the instructions and unplug them after use.",
                    "Do not use metal utensils in coated pans.",
                    "Please do not store perishable food in the cupboards."
                ]
            },
            noise: {
                title: "Noise",
                items: [
                    "Please respect the quiet hours from 10 PM to 8 AM.",
                    "Keep music and TV at a reasonable volume.",
                    "Inform your guests about the noise policy.",
                    "Avoid loud conversations in common areas.",
                    "Do not organize parties."
                ]
            },
            waste: {
                title: "Waste Disposal",
                items: [
                    {
                        text: "Please recycle your trash:",
                        subitems: [
                            "Yellow bins for plastics, metal, and Tetra Paks",
                            "Blue bins for paper and cardboard",
                            "Brown bins for organic waste",
                            "Gray bins for residual waste"
                        ]
                    },
                    "Take out the trash regularly, especially before checkout.",
                    "Do not leave garbage bags in hallways or outside the door.",
                    "Do not dispose of hazardous materials in household waste."
                ]
            },
            terrace: {
                title: "Terrace",
                items: [
                    "Keep noise to a minimum after 10 PM.",
                    "After using the gas grill, please clean it and turn off/close the gas.",
                    "Do not hang towels or laundry over the railing. Use the designated clothes racks.",
                    "Retract the awnings when leaving the apartment. Wind and rain damage will be charged.",
                    "Do not feed animals."
                ]
            },
            garden: {
                title: "Garden",
                items: [
                    "Please respect plants, flowers and garden furniture.",
                    "No pets allowed in the garden.",
                    "Children must be supervised at all times and not be too noisy.",
                    "Ball games and other activities involving throwing objects in the garden are not permitted.",
                    "Do not hang towels, swimsuits, wetsuits, or other clothing or items over the green chain-link fence."
                ]
            },
            publicpool: {
                title: "Public Garden/Pool",
                items: [
                    "Observe the general/pool rules. (posted at the entrance)",
                    "The pool is open from 9:00 to 20:00.",
                    "Keep the garden and pool area clean and tidy."
                ]
            },
            parking: {
                title: "Parking",
                items: [
                    "Only use the designated parking spaces.",
                    "No parking space reservations available - first come, first served.",
                    "Do not block other vehicles or driveways.",
                    "Lock the car and do not leave any valuables in the vehicle.",
                    "Do not leave lighters or flammable materials in the vehicle.",
                    "Please drive slowly and carefully in the parking area.",
                    "Vehicles may not be washed on the premises."
                ]
            }
        }
    },
    de: {
        title: "Hausordnung",
        sections: {
            general: {
                title: "Allgemeines",
                items: [
                    "Bitte gehen Sie sorgsam mit der Wohnung und dem Inventar um.",
                    "Melden Sie Schäden oder Probleme umgehend.",
                    "Nur angemeldete Gäste dürfen übernachten.",
                    "Rauchen ist in der Wohnung nicht gestattet.",
                    "Bitte schliessen Sie beim Verlassen alle Fenster und Türen.",
                    "Licht und elektrische Geräte bei Nichtgebrauch ausschalten."
                ]
            },
            kitchen: {
                title: "Küche",
                items: [
                    "Kleiner Wasserhahn für Drinkwasser mit Osmosefilter.",
                    "Bitte Geschirr, Besteck und Oberflächen nach Gebrauch reinigen.",
                    "Küchenabdeckung (Holz) immer trockenwischen.",
                    "Keine heissen Pfannen oder Gegenstände auf Küchenabdeckung stellen! - Brandspuren",
                    "Keine Lebensmittel oder schmutziges Geschirr über Nacht stehen lassen. (Ameisen!)",
                    "Geräte gemäss Anleitung benutzen und nach Gebrauch ausstecken.",
                    "Keine Metallbestecke in beschichteten Pfannen verwenden.",
                    "Bitte keine verderblichen Lebensmittel in den Schränken lagern."
                ]
            },
            noise: {
                title: "Lärm",
                items: [
                    "Bitte beachten Sie die Ruhezeiten von 22 bis 8 Uhr.",
                    "Musik und Fernseher auf Zimmerlautstärke halten.",
                    "Informieren Sie Ihre Gäste über die Lärmregeln.",
                    "Vermeiden Sie laute Gespräche in Gemeinschaftsbereichen.",
                    "Keine Partys veranstalten."
                ]
            },
            waste: {
                title: "Müllentsorgung",
                items: [
                    {
                        text: "Müll bitte in recyceln:",
                        subitems: [
                            "Gelbe Container für Kunststoffe, Metall und Tetrapacks",
                            "Blaue Container für Papier und Karton",
                            "Braune Container für Bioabfall",
                            "Graue Container für Restmüll"
                        ]
                    },
                    "Müll regelmässig entsorgen, besonders vor der Abreise.",
                    "Keine Müllsäcke im Flur oder vor der Tür abstellen.",
                    "Gefährliche Stoffe nicht im Hausmüll entsorgen."
                ]
            },
            terrace: {
                title: "Terrasse",
                items: [
                    "Nach 22 Uhr bitte leise sein.",
                    "Nach Gebrauch des Gasgrills bitte reinigen und Gas abschalten/schliessen.",
                    "Keine Handtücher oder Wäsche über das Geländer hängen. Vorgesehene Wäscheständer benutzen.",
                    "Sonnenstoren beim Verlassen der Wohnung einziehen. Wind- und Regenschäden werden verrechnet.",
                    "Keine Tiere füttern."
                ]
            },
            garden: {
                title: "Gartenplatz",
                items: [
                    "Bitte Pflanzen, Blumen und Gartenmöbel respektieren.",
                    "Keine Haustiere im Garten erlaubt.",
                    "Obst oder Blumen nicht ohne Erlaubnis pflücken.",
                    "Kinder müssen jederzeit beaufsichtigt werden und nicht zu laut sein.",
                    "Ballspiele und andere Aktivitäten mit Wurfgegenständen im Garten sind nicht gestattet.",
                    "Keine Tücher, Badekleider, Neoprenanzüge oder andere Kleider oder Gegenstände über den grünen Maschendrahtzaun hängen."
                ]
            },
            publicpool: {
                title: "Öffentlicher Garten/Pool",
                items: [
                    "Allgemeine Poolregeln beachten. (beim Eingang aufgehängt)",
                    "Der Pool ist von 9:00 bis 20:00 Uhr geöffnet.",
                    "Garten- und Poolbereich sauber und ordentlich halten."
                ]
            },
            parking: {
                title: "Parkplatz",
                items: [
                    "Nur die ausgewiesenen Parkplätze benutzen.",
                    "Keine Parkplatz-Reservierungen vorhanden - First come, first served.",
                    "Keine anderen Fahrzeuge oder Einfahrten blockieren.",
                    "Auto abschliessen und keine Wertsachen im Fahrzeug lassen.",
                    "Keine Feuerzeuge oder brennbare Materialien im Fahrzeug lassen.",
                    "Bitte fahren Sie langsam und vorsichtig im Parkbereich.",
                    "Fahrzeuge dürfen auf dem Gelände nicht gewaschen werden."
                ]
            }
        }
    },
    es: {
        title: "Normas de la casa",
        sections: {
            general: {
                title: "General",
                items: [
                    "Por favor, trate el apartamento y su inventario con cuidado.",
                    "Informe inmediatamente de cualquier daño o problema.",
                    "Solo los huéspedes registrados pueden pernoctar en el apartamento.",
                    "No se permite fumar dentro del apartamento.",
                    "Por favor, cierre todas las ventanas y puertas al salir del apartamento.",
                    "Apague las luces y los aparatos eléctricos cuando no los utilice."
                ]
            },
            kitchen: {
                title: "Cocina",
                items: [
                    "Grifo pequeño para agua potable con filtro de ósmosis.",
                    "Limpie los platos, los cubiertos y las superficies después de su uso.",
                    "Seque siempre la encimera de la cocina (de madera) con un paño seco.",
                    "No coloque sartenes u objetos calientes sobre la encimera de la cocina - Marcas de quemaduras",
                    "No deje alimentos ni platos sucios durante la noche. (¡Hormigas!)",
                    "Utilice los aparatos según las instrucciones y desenchúfelos después de su uso.",
                    "No utilice cubiertos de metal en sartenes recubiertas.",
                    "No guarde alimentos perecederos en los armarios."
                ]
            },
            noise: {
                title: "Ruido",
                items: [
                    "Por favor, respete el horario de silencio de 10 p. m. a 8 a. m.",
                    "Mantenga el volumen de la música y la televisión a un nivel razonable.",
                    "Informe a sus invitados sobre la política de ruido.",
                    "Evite las conversaciones en voz alta en las zonas comunes.",
                    "No organice fiestas."
                ]
            },
            waste: {
                title: "Eliminación de residuos",
                items: [
                    {
                        text: "Por favor, recicle su basura:",
                        subitems: [
                            "Contenedores amarillos para plásticos, metales y envases Tetra Pak",
                            "Contenedores azules para papel y cartón",
                            "Contenedores marrones para residuos orgánicos",
                            "Contenedores grises para residuos residuales"
                        ]
                    },
                    "Saque la basura con regularidad, especialmente antes de la salida.",
                    "No deje bolsas de basura en los pasillos ni fuera de la puerta.",
                    "No tire materiales peligrosos con la basura doméstica."
                ]
            },
            terrace: {
                title: "Terraza",
                items: [
                    "Mantenga el ruido al mínimo después de las 10 de la noche.",
                    "Después de usar la parrilla de gas, límpiela y apague/cierre el gas.",
                    "No cuelgue toallas ni ropa sobre la barandilla. Utilice los tendederos designados.",
                    "Retraiga los toldos al salir del apartamento. Se cobrarán los daños causados por el viento y la lluvia.",
                    "No alimente a los animales."
                ]
            },
            garden: {
                title: "Jardín",
                items: [
                    "Por favor, respete las plantas, las flores y el mobiliario del jardín.",
                    "No se admiten mascotas en el jardín.",
                    "Los niños deben estar supervisados en todo momento y no hacer demasiado ruido.",
                    "No se permiten los juegos con pelotas ni otras actividades que impliquen lanzar objetos en el jardín.",
                    "No cuelgues toallas, trajes de baño, trajes de neopreno ni otras prendas o artículos sobre la valla metálica verde."
                ]
            },
            publicpool: {
                title: "Jardín/Piscina Pública",
                items: [
                    "Respete las normas generales y de la piscina (expuestas en la entrada).",
                    "La piscina está abierta de 9:00 a 20:00.",
                    "Mantenga limpios y ordenados el jardín y la zona de la piscina."
                ]
            },
            parking: {
                title: "Aparcamiento",
                items: [
                    "Utilice únicamente las plazas de aparcamiento designadas.",
                    "No se admiten reservas de plazas de aparcamiento: se asignan por orden de llegada.",
                    "No bloquee otros vehículos ni entradas de garajes.",
                    "Cierre el coche con llave y no deje objetos de valor en el interior.",
                    "No deje mecheros ni materiales inflamables en el vehículo.",
                    "Conduzca despacio y con precaución en la zona de aparcamiento.",
                    "No se permite lavar vehículos en las instalaciones."
                ]
            }
        }
    }
};

function setLanguage(lang) {
    const data = rules[lang];
    document.getElementById('title').textContent = data.title;
    const rulesDiv = document.getElementById('rules');
    rulesDiv.innerHTML = '';
    for (const key in data.sections) {
        const section = data.sections[key];
        const sectionTitle = document.createElement('div');
        sectionTitle.className = 'section-title';
        sectionTitle.textContent = section.title;
        rulesDiv.appendChild(sectionTitle);
        const ul = document.createElement('ul');
        section.items.forEach(item => {
            if (typeof item === 'string') {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            } else if (item && typeof item === 'object' && (item.text || item.subitems)) {
                const li = document.createElement('li');
                li.textContent = item.text || '';
                if (Array.isArray(item.subitems)) {
                    const subUl = document.createElement('ul');
                    item.subitems.forEach(subitem => {
                        const subLi = document.createElement('li');
                        subLi.textContent = subitem;
                        subUl.appendChild(subLi);
                    });
                    li.appendChild(subUl);
                }
                ul.appendChild(li);
            }
        });
        rulesDiv.appendChild(ul);
    }
}

// Wire language buttons
document.querySelectorAll('.lang-select button').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Load rules from API; fall back to built-in data if the API is unavailable
(async () => {
    const rulesDiv = document.getElementById('rules');
    rulesDiv.innerHTML = '<p style="padding:16px;color:#666">Loading…</p>';
    try {
        const res = await fetch('/api/getRules');
        if (res.ok) {
            rules = await res.json();
        }
    } catch (_) {
        // silently fall back to built-in rules
    }
    setLanguage('en');
})();
