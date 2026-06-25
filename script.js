const rules = {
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
                    "Clean all dishes, cutlery, and surfaces after use.",
                    "Do not leave food or dirty dishes out overnight.",
                    "Use appliances according to instructions and unplug when not in use.",
                    "Dispose of food waste in the designated bins.",
                    "Do not use metal utensils on non-stick pans.",
                    "Please do not store perishable food in the cupboards."
                ]
            },
            parking: {
                title: "Parking",
                items: [
                    "Use only the designated parking spots.",
                    "Do not block other vehicles or entrances.",
                    "Lock your car and do not leave valuables inside.",
                    "Please drive slowly and carefully in the parking area.",
                    "Do not wash your car on the premises."
                ]
            },
            terrace: {
                title: "Terrace",
                items: [
                    "Keep noise to a minimum after 10 PM.",
                    "No smoking or open flames on the terrace.",
                    "Do not hang towels or laundry over the railings.",
                    "Please bring cushions inside overnight or in case of rain.",
                    "Do not feed birds or stray animals."
                ]
            },
            garden: {
                title: "Garden",
                items: [
                    "Respect the plants, flowers, and garden furniture.",
                    "No pets allowed in the garden.",
                    "Do not pick fruit or flowers without permission.",
                    "Children must be supervised at all times.",
                    "Do not play ball games in the garden."
                ]
            },
            publicpool: {
                title: "Public Garden/Pool",
                items: [
                    "The pool is open from 9:00 AM to 8:00 PM.",
                    "Shower before entering the pool.",
                    "No glass containers or food in the pool area.",
                    "Children under 12 must be accompanied by an adult.",
                    "No diving or running around the pool.",
                    "Respect other guests' privacy and comfort.",
                    "Do not reserve sunbeds with towels.",
                    "Keep the garden and pool area clean and tidy."
                ]
            },
            noise: {
                title: "Noise",
                items: [
                    "Please respect the quiet hours from 10 PM to 8 AM.",
                    "Keep music and TV at a reasonable volume.",
                    "Inform your guests about the noise policy.",
                    "Avoid loud conversations in common areas.",
                    "Use headphones for personal devices after 10 PM."
                ]
            },
            waste: {
                title: "Waste Disposal",
                items: [
                    "Separate waste into recycling, organic, and general bins.",
                    "Take out the trash regularly, especially before checkout.",
                    "Do not leave garbage bags in hallways or outside the door.",
                    "Rinse containers before recycling.",
                    "Do not dispose of hazardous materials in household waste."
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
                    "Bitte schließen Sie beim Verlassen alle Fenster und Türen.",
                    "Licht und elektrische Geräte bei Nichtgebrauch ausschalten."
                ]
            },
            kitchen: {
                title: "Küche",
                items: [
                    "Bitte Geschirr, Besteck und Oberflächen nach Gebrauch reinigen.",
                    "Keine Lebensmittel oder schmutziges Geschirr über Nacht stehen lassen.",
                    "Geräte gemäß Anleitung benutzen und nach Gebrauch ausstecken.",
                    "Essensreste in die vorgesehenen Behälter entsorgen.",
                    "Keine Metallbestecke in beschichteten Pfannen verwenden.",
                    "Bitte keine verderblichen Lebensmittel in den Schränken lagern."
                ]
            },
            parking: {
                title: "Parkplatz",
                items: [
                    "Nur die ausgewiesenen Parkplätze benutzen.",
                    "Keine anderen Fahrzeuge oder Einfahrten blockieren.",
                    "Auto abschließen und keine Wertsachen im Fahrzeug lassen.",
                    "Bitte fahren Sie langsam und vorsichtig im Parkbereich.",
                    "Fahrzeuge dürfen auf dem Gelände nicht gewaschen werden."
                ]
            },
            terrace: {
                title: "Terrasse",
                items: [
                    "Nach 22 Uhr bitte leise sein.",
                    "Rauchen und offenes Feuer auf der Terrasse sind verboten.",
                    "Keine Handtücher oder Wäsche über das Geländer hängen.",
                    "Bitte Polster über Nacht oder bei Regen ins Haus bringen.",
                    "Keine Vögel oder streunende Tiere füttern."
                ]
            },
            garden: {
                title: "Garten",
                items: [
                    "Bitte Pflanzen, Blumen und Gartenmöbel respektieren.",
                    "Keine Haustiere im Garten erlaubt.",
                    "Obst oder Blumen nicht ohne Erlaubnis pflücken.",
                    "Kinder müssen jederzeit beaufsichtigt werden.",
                    "Ballspiele im Garten sind nicht gestattet."
                ]
            },
            publicpool: {
                title: "Öffentlicher Garten/Pool",
                items: [
                    "Der Pool ist von 9:00 bis 20:00 Uhr geöffnet.",
                    "Vor dem Schwimmen bitte duschen.",
                    "Keine Glasbehälter oder Speisen im Poolbereich.",
                    "Kinder unter 12 Jahren nur in Begleitung eines Erwachsenen.",
                    "Nicht vom Beckenrand springen oder rennen.",
                    "Bitte Privatsphäre und Komfort anderer Gäste respektieren.",
                    "Liegen nicht mit Handtüchern reservieren.",
                    "Garten- und Poolbereich sauber und ordentlich halten."
                ]
            },
            noise: {
                title: "Lärm",
                items: [
                    "Bitte beachten Sie die Ruhezeiten von 22 bis 8 Uhr.",
                    "Musik und Fernseher auf Zimmerlautstärke halten.",
                    "Informieren Sie Ihre Gäste über die Lärmregeln.",
                    "Vermeiden Sie laute Gespräche in Gemeinschaftsbereichen.",
                    "Kopfhörer für persönliche Geräte nach 22 Uhr verwenden."
                ]
            },
            waste: {
                title: "Müllentsorgung",
                items: [
                    "Müll bitte in Recycling, Bio und Restmüll trennen.",
                    "Müll regelmäßig entsorgen, besonders vor der Abreise.",
                    "Keine Müllsäcke im Flur oder vor der Tür abstellen.",
                    "Behälter vor dem Recycling ausspülen.",
                    "Gefährliche Stoffe nicht im Hausmüll entsorgen."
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
                    "Solo los huéspedes registrados pueden pasar la noche.",
                    "No se permite fumar dentro del apartamento.",
                    "Por favor, cierre todas las ventanas y puertas al salir.",
                    "Apague las luces y los dispositivos eléctricos cuando no los use."
                ]
            },
            kitchen: {
                title: "Cocina",
                items: [
                    "Limpie todos los platos, cubiertos y superficies después de usar.",
                    "No deje comida ni platos sucios fuera durante la noche.",
                    "Utilice los electrodomésticos según las instrucciones y desenchúfelos cuando no los use.",
                    "Deseche los restos de comida en los cubos designados.",
                    "No use utensilios de metal en sartenes antiadherentes.",
                    "Por favor, no guarde alimentos perecederos en los armarios."
                ]
            },
            parking: {
                title: "Aparcamiento",
                items: [
                    "Utilice solo las plazas de aparcamiento designadas.",
                    "No bloquee otros vehículos ni entradas.",
                    "Cierre su coche y no deje objetos de valor dentro.",
                    "Conduzca despacio y con cuidado en el área de aparcamiento.",
                    "No lave su coche en las instalaciones."
                ]
            },
            terrace: {
                title: "Terraza",
                items: [
                    "Mantenga el ruido al mínimo después de las 22:00.",
                    "No se permite fumar ni encender fuego en la terraza.",
                    "No cuelgue toallas ni ropa sobre las barandillas.",
                    "Por favor, guarde los cojines dentro por la noche o si llueve.",
                    "No alimente a los pájaros ni a los animales callejeros."
                ]
            },
            garden: {
                title: "Jardín",
                items: [
                    "Respete las plantas, flores y muebles de jardín.",
                    "No se permiten mascotas en el jardín.",
                    "No recoja frutas ni flores sin permiso.",
                    "Los niños deben estar supervisados en todo momento.",
                    "No se permiten juegos de pelota en el jardín."
                ]
            },
            publicpool: {
                title: "Jardín/Piscina Pública",
                items: [
                    "La piscina está abierta de 9:00 a 20:00.",
                    "Dúchese antes de entrar en la piscina.",
                    "No se permiten envases de vidrio ni comida en la zona de la piscina.",
                    "Los niños menores de 12 años deben estar acompañados por un adulto.",
                    "Prohibido saltar o correr alrededor de la piscina.",
                    "Respete la privacidad y comodidad de los demás huéspedes.",
                    "No reserve tumbonas con toallas.",
                    "Mantenga el jardín y la zona de la piscina limpios y ordenados."
                ]
            },
            noise: {
                title: "Ruido",
                items: [
                    "Respete las horas de silencio de 22:00 a 8:00.",
                    "Mantenga la música y la televisión a un volumen razonable.",
                    "Informe a sus invitados sobre la política de ruido.",
                    "Evite conversaciones ruidosas en las zonas comunes.",
                    "Use auriculares para dispositivos personales después de las 22:00."
                ]
            },
            waste: {
                title: "Eliminación de residuos",
                items: [
                    "Separe los residuos en reciclaje, orgánicos y generales.",
                    "Saque la basura regularmente, especialmente antes de la salida.",
                    "No deje bolsas de basura en los pasillos ni fuera de la puerta.",
                    "Enjuague los envases antes de reciclar.",
                    "No tire materiales peligrosos en la basura doméstica."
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
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
        rulesDiv.appendChild(ul);
    }
}

// Set default language
setLanguage('en');
