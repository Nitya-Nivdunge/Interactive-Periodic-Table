
        // Element data with names, symbols, atomic numbers, and categories
        const elements = [
            { number: 1, symbol: 'H', name: 'Hydrogen', block: "s",category: 'other-nonmetals', row: 1, col: 1 },
            { number: 2, symbol: 'He', name: 'Helium', block: "p",category: 'noble-gases', row: 1, col: 18 },
            { number: 3, symbol: 'Li', name: 'Lithium', block: "s",category: 'alkali-metals', row: 2, col: 1 },
            { number: 4, symbol: 'Be', name: 'Beryllium', block: "s",category: 'alkaline-earth-metals', row: 2, col: 2 },
            { number: 5, symbol: 'B', name: 'Boron', block: "p",category: 'metalloids', row: 2, col: 13 },
            { number: 6, symbol: 'C', name: 'Carbon', block: "p",category: 'other-nonmetals', row: 2, col: 14 },
            { number: 7, symbol: 'N', name: 'Nitrogen', block: "p",category: 'other-nonmetals', row: 2, col: 15 },
            { number: 8, symbol: 'O', name: 'Oxygen', block: "p",category: 'other-nonmetals', row: 2, col: 16 },
            { number: 9, symbol: 'F', name: 'Fluorine', block: "p",category: 'halogens', row: 2, col: 17 },
            { number: 10, symbol: 'Ne', name: 'Neon', block: "p",category: 'noble-gases', row: 2, col: 18 },
            { number: 11, symbol: 'Na', name: 'Sodium', block: "s",category: 'alkali-metals', row: 3, col: 1 },
            { number: 12, symbol: 'Mg', name: 'Magnesium', block: "s",category: 'alkaline-earth-metals', row: 3, col: 2 },
            { number: 13, symbol: 'Al', name: 'Aluminum', block: "p",category: 'post-transition-metals', row: 3, col: 13 },
            { number: 14, symbol: 'Si', name: 'Silicon', block: "p",category: 'metalloids', row: 3, col: 14 },
            { number: 15, symbol: 'P', name: 'Phosphorus', block: "p",category: 'other-nonmetals', row: 3, col: 15 },
            { number: 16, symbol: 'S', name: 'Sulfur', block: "p",category: 'other-nonmetals', row: 3, col: 16 },
            { number: 17, symbol: 'Cl', name: 'Chlorine', block: "p",category: 'halogens', row: 3, col: 17 },
            { number: 18, symbol: 'Ar', name: 'Argon', block: "p",category: 'noble-gases', row: 3, col: 18 },
            { number: 19, symbol: 'K', name: 'Potassium', block: "s",category: 'alkali-metals', row: 4, col: 1 },
            { number: 20, symbol: 'Ca', name: 'Calcium', block: "s",category: 'alkaline-earth-metals', row: 4, col: 2 },
            { number: 21, symbol: 'Sc', name: 'Scandium', block: "d",category: 'transition-metals', row: 4, col: 3 },
            { number: 22, symbol: 'Ti', name: 'Titanium', block: "d",category: 'transition-metals', row: 4, col: 4 },
            { number: 23, symbol: 'V', name: 'Vanadium', block: "d",category: 'transition-metals', row: 4, col: 5 },
            { number: 24, symbol: 'Cr', name: 'Chromium', block: "d",category: 'transition-metals', row: 4, col: 6 },
            { number: 25, symbol: 'Mn', name: 'Manganese', block: "d",category: 'transition-metals', row: 4, col: 7 },
            { number: 26, symbol: 'Fe', name: 'Iron', block: "d",category: 'transition-metals', row: 4, col: 8 },
            { number: 27, symbol: 'Co', name: 'Cobalt', block: "d",category: 'transition-metals', row: 4, col: 9 },
            { number: 28, symbol: 'Ni', name: 'Nickel', block: "d",category: 'transition-metals', row: 4, col: 10 },
            { number: 29, symbol: 'Cu', name: 'Copper', block: "d",category: 'transition-metals', row: 4, col: 11 },
            { number: 30, symbol: 'Zn', name: 'Zinc', block: "d",category: 'transition-metals', row: 4, col: 12 },
            { number: 31, symbol: 'Ga', name: 'Gallium', block: "p",category: 'post-transition-metals', row: 4, col: 13 },
            { number: 32, symbol: 'Ge', name: 'Germanium', block: "p",category: 'metalloids', row: 4, col: 14 },
            { number: 33, symbol: 'As', name: 'Arsenic', block: "p",category: 'metalloids', row: 4, col: 15 },
            { number: 34, symbol: 'Se', name: 'Selenium', block: "p",category: 'other-nonmetals', row: 4, col: 16 },
            { number: 35, symbol: 'Br', name: 'Bromine', block: "p",category: 'halogens', row: 4, col: 17 },
            { number: 36, symbol: 'Kr', name: 'Krypton', block: "p",category: 'noble-gases', row: 4, col: 18 },
            { number: 37, symbol: 'Rb', name: 'Rubidium', block: "s",category: 'alkali-metals', row: 5, col: 1 },
            { number: 38, symbol: 'Sr', name: 'Strontium', block: "s",category: 'alkaline-earth-metals', row: 5, col: 2 },
            { number: 39, symbol: 'Y', name: 'Yttrium', block: "d",category: 'transition-metals', row: 5, col: 3 },
            { number: 40, symbol: 'Zr', name: 'Zirconium', block: "d",category: 'transition-metals', row: 5, col: 4 },
            { number: 41, symbol: 'Nb', name: 'Niobium', block: "d",category: 'transition-metals', row: 5, col: 5 },
            { number: 42, symbol: 'Mo', name: 'Molybdenum', block: "d",category: 'transition-metals', row: 5, col: 6 },
            { number: 43, symbol: 'Tc', name: 'Technetium', block: "d",category: 'transition-metals', row: 5, col: 7 },
            { number: 44, symbol: 'Ru', name: 'Ruthenium', block: "d",category: 'transition-metals', row: 5, col: 8 },
            { number: 45, symbol: 'Rh', name: 'Rhodium', block: "d",category: 'transition-metals', row: 5, col: 9 },
            { number: 46, symbol: 'Pd', name: 'Palladium', block: "d",category: 'transition-metals', row: 5, col: 10 },
            { number: 47, symbol: 'Ag', name: 'Silver', block: "d",category: 'transition-metals', row: 5, col: 11 },
            { number: 48, symbol: 'Cd', name: 'Cadmium', block: "d",category: 'transition-metals', row: 5, col: 12 },
            { number: 49, symbol: 'In', name: 'Indium', block: "p",category: 'post-transition-metals', row: 5, col: 13 },
            { number: 50, symbol: 'Sn', name: 'Tin', block: "p",category: 'post-transition-metals', row: 5, col: 14 },
            { number: 51, symbol: 'Sb', name: 'Antimony', block: "p",category: 'metalloids', row: 5, col: 15 },
            { number: 52, symbol: 'Te', name: 'Tellurium', block: "p",category: 'metalloids', row: 5, col: 16 },
            { number: 53, symbol: 'I', name: 'Iodine', block: "p",category: 'halogens', row: 5, col: 17 },
            { number: 54, symbol: 'Xe', name: 'Xenon', block: "p",category: 'noble-gases', row: 5, col: 18 },
            { number: 55, symbol: 'Cs', name: 'Cesium', block: "s",category: 'alkali-metals', row: 6, col: 1 },
            { number: 56, symbol: 'Ba', name: 'Barium', block: "s",category: 'alkaline-earth-metals', row: 6, col: 2 },
            { number: 57, symbol: 'La', name: 'Lanthanum', block: "f",category: 'lanthanides', row: 6, col: 3 },
            { number: 58, symbol: 'Ce', name: 'Cerium', block: "f",category: 'lanthanides', row: 8, col: 4 },
            { number: 59, symbol: 'Pr', name: 'Praseodymium', block: "f",category: 'lanthanides', row: 8, col: 5 },
            { number: 60, symbol: 'Nd', name: 'Neodymium', block: "f",category: 'lanthanides', row: 8, col: 6 },
            { number: 61, symbol: 'Pm', name: 'Promethium', block: "f",category: 'lanthanides', row: 8, col: 7 },
            { number: 62, symbol: 'Sm', name: 'Samarium', block: "f",category: 'lanthanides', row: 8, col: 8 },
            { number: 63, symbol: 'Eu', name: 'Europium', block: "f",category: 'lanthanides', row: 8, col: 9 },
            { number: 64, symbol: 'Gd', name: 'Gadolinium', block: "f",category: 'lanthanides', row: 8, col: 10 },
            { number: 65, symbol: 'Tb', name: 'Terbium', block: "f",category: 'lanthanides', row: 8, col: 11 },
            { number: 66, symbol: 'Dy', name: 'Dysprosium', block: "f",category: 'lanthanides', row: 8, col: 12 },
            { number: 67, symbol: 'Ho', name: 'Holmium', block: "f",category: 'lanthanides', row: 8, col: 13 },
            { number: 68, symbol: 'Er', name: 'Erbium', block: "f",category: 'lanthanides', row: 8, col: 14 },
            { number: 69, symbol: 'Tm', name: 'Thulium', block: "f",category: 'lanthanides', row: 8, col: 15 },
            { number: 70, symbol: 'Yb', name: 'Ytterbium', block: "f",category: 'lanthanides', row: 8, col: 16 },
            { number: 71, symbol: 'Lu', name: 'Lutetium', block: "f",category: 'lanthanides', row: 8, col: 17 },
            { number: 72, symbol: 'Hf', name: 'Hafnium', block: "d",category: 'transition-metals', row: 6, col: 4 },
            { number: 73, symbol: 'Ta', name: 'Tantalum', block: "d",category: 'transition-metals', row: 6, col: 5 },
            { number: 74, symbol: 'W', name: 'Tungsten', block: "d",category: 'transition-metals', row: 6, col: 6 },
            { number: 75, symbol: 'Re', name: 'Rhenium', block: "d",category: 'transition-metals', row: 6, col: 7 },
            { number: 76, symbol: 'Os', name: 'Osmium', block: "d",category: 'transition-metals', row: 6, col: 8 },
            { number: 77, symbol: 'Ir', name: 'Iridium', block: "d",category: 'transition-metals', row: 6, col: 9 },
            { number: 78, symbol: 'Pt', name: 'Platinum', block: "d",category: 'transition-metals', row: 6, col: 10 },
            { number: 79, symbol: 'Au', name: 'Gold', block: "d",category: 'transition-metals', row: 6, col: 11 },
            { number: 80, symbol: 'Hg', name: 'Mercury', block: "d",category: 'transition-metals', row: 6, col: 12 },
            { number: 81, symbol: 'Tl', name: 'Thallium', block: "p",category: 'post-transition-metals', row: 6, col: 13 },
            { number: 82, symbol: 'Pb', name: 'Lead', block: "p",category: 'post-transition-metals', row: 6, col: 14 },
            { number: 83, symbol: 'Bi', name: 'Bismuth', block: "p",category: 'post-transition-metals', row: 6, col: 15 },
            { number: 84, symbol: 'Po', name: 'Polonium', block: "p",category: 'metalloids', row: 6, col: 16 },
            { number: 85, symbol: 'At', name: 'Astatine', block: "p",category: 'halogens', row: 6, col: 17 },
            { number: 86, symbol: 'Rn', name: 'Radon', block: "p",category: 'noble-gases', row: 6, col: 18 },
            { number: 87, symbol: 'Fr', name: 'Francium', block: "s",category: 'alkali-metals', row: 7, col: 1 },
            { number: 88, symbol: 'Ra', name: 'Radium', block: "s",category: 'alkaline-earth-metals', row: 7, col: 2 },
            { number: 89, symbol: 'Ac', name: 'Actinium', block: "f",category: 'actinides', row: 7, col: 3 },
            { number: 90, symbol: 'Th', name: 'Thorium', block: "f",category: 'actinides', row: 9, col: 4 },
            { number: 91, symbol: 'Pa', name: 'Protactinium', block: "f",category: 'actinides', row: 9, col: 5 },
            { number: 92, symbol: 'U', name: 'Uranium', block: "f",category: 'actinides', row: 9, col: 6 },
            { number: 93, symbol: 'Np', name: 'Neptunium', block: "f",category: 'actinides', row: 9, col: 7 },
            { number: 94, symbol: 'Pu', name: 'Plutonium', block: "f",category: 'actinides', row: 9, col: 8 },
            { number: 95, symbol: 'Am', name: 'Americium', block: "f",category: 'actinides', row: 9, col: 9 },
            { number: 96, symbol: 'Cm', name: 'Curium', block: "f",category: 'actinides', row: 9, col: 10 },
            { number: 97, symbol: 'Bk', name: 'Berkelium', block: "f",category: 'actinides', row: 9, col: 11 },
            { number: 98, symbol: 'Cf', name: 'Californium', block: "f",category: 'actinides', row: 9, col: 12 },
            { number: 99, symbol: 'Es', name: 'Einsteinium', block: "f",category: 'actinides', row: 9, col: 13 },
            { number: 100, symbol: 'Fm', name: 'Fermium', block: "f",category: 'actinides', row: 9, col: 14 },
            { number: 101, symbol: 'Md', name: 'Mendelevium', block: "f",category: 'actinides', row: 9, col: 15 },
            { number: 102, symbol: 'No', name: 'Nobelium', block: "f",category: 'actinides', row: 9, col: 16 },
            { number: 103, symbol: 'Lr', name: 'Lawrencium', block: "f",category: 'actinides', row: 9, col: 17 },
            { number: 104, symbol: 'Rf', name: 'Rutherfordium', block: "d",category: 'transition-metals', row: 7, col: 4 },
            { number: 105, symbol: 'Db', name: 'Dubnium', block: "d",category: 'transition-metals', row: 7, col: 5 },
            { number: 106, symbol: 'Sg', name: 'Seaborgium', block: "d",category: 'transition-metals', row: 7, col: 6 },
            { number: 107, symbol: 'Bh', name: 'Bohrium', block: "d",category: 'transition-metals', row: 7, col: 7 },
            { number: 108, symbol: 'Hs', name: 'Hassium', block: "d",category: 'transition-metals', row: 7, col: 8 },
            { number: 109, symbol: 'Mt', name: 'Meitnerium', block: "d",category: 'unknown', row: 7, col: 9 },
            { number: 110, symbol: 'Ds', name: 'Darmstadtium', block: "d",category: 'unknown', row: 7, col: 10 },
            { number: 111, symbol: 'Rg', name: 'Roentgenium', block: "d",category: 'unknown', row: 7, col: 11 },
            { number: 112, symbol: 'Cn', name: 'Copernicium', block: "d",category: 'transition-metals', row: 7, col: 12 },
            { number: 113, symbol: 'Nh', name: 'Nihonium', block: "p",category: 'unknown', row: 7, col: 13 },
            { number: 114, symbol: 'Fl', name: 'Flerovium', block: "p",category: 'unknown', row: 7, col: 14 },
            { number: 115, symbol: 'Mc', name: 'Moscovium', block: "p",category: 'unknown', row: 7, col: 15 },
            { number: 116, symbol: 'Lv', name: 'Livermorium', block: "p",category: 'unknown', row: 7, col: 16 },
            { number: 117, symbol: 'Ts', name: 'Tennessine', block: "p",category: 'halogens', row: 7, col: 17 },
            { number: 118, symbol: 'Og', name: 'Oganesson', block: "p",category: 'noble-gases', row: 7, col: 18 }
        ];

        document.addEventListener('DOMContentLoaded', function () {
            generatePeriodicTable();
            setupPopup();
            setupLegendFilters();
            setupMultiFilters();
        });
    
        function generatePeriodicTable() {
            const table = document.getElementById('periodic-table');
            const grid = {};
            for (let i = 1; i <= 9; i++) grid[i] = {};
            elements.forEach(e => {
                if (!grid[e.row]) grid[e.row] = {};
                grid[e.row][e.col] = e;
            });
    
            for (let row = 1; row <= 7; row++) {
                for (let col = 1; col <= 18; col++) {
                    const e = grid[row][col];
                    if (e) addElementToTable(e, table);
                    else table.appendChild(createSpacer());
                }
            }
    
            table.appendChild(createGapRow());
    
            table.appendChild(createLabel("* Lanthanides", 3));
            for (let col = 4; col <= 17; col++) {
                const e = grid[8][col];
                if (e) addElementToTable(e, table);
                else table.appendChild(createSpacer());
            }
    
            table.appendChild(createLabel("** Actinides", 3));
            for (let col = 4; col <= 17; col++) {
                const e = grid[9][col];
                if (e) addElementToTable(e, table);
                else table.appendChild(createSpacer());
            }
        }
    
        function createSpacer() {
            const spacer = document.createElement('div');
            spacer.className = 'spacer';
            return spacer;
        }
    
        function createGapRow() {
            const gap = document.createElement('div');
            gap.className = 'spacer';
            gap.style.gridColumn = 'span 18';
            gap.style.height = '1px';
            return gap;
        }
    
        function createLabel(text, span) {
            const label = document.createElement('div');
            label.className = 'spacer';
            label.style.gridColumn = `span ${span}`;
            label.style.textAlign = 'right';
            label.style.paddingRight = '10px';
            label.style.fontWeight = 'bold';
            label.textContent = text;
            return label;
        }
    
        function addElementToTable(element, table) {
            const div = document.createElement('div');
            div.className = `element ${element.category}`;
            div.dataset.category = element.category;
            div.dataset.number = element.number;
            div.dataset.name = element.name;
            div.dataset.symbol = element.symbol;
            div.dataset.state = element.state || 'solid';
            div.dataset.block = element.block || 's';
    
            const number = document.createElement('span');
            number.className = 'number';
            number.textContent = element.number;
    
            const symbol = document.createElement('span');
            symbol.className = 'symbol';
            symbol.textContent = element.symbol;
    
            const name = document.createElement('span');
            name.className = 'name';
            name.textContent = element.name;
    
            div.appendChild(number);
            div.appendChild(symbol);
            div.appendChild(name);
            div.addEventListener('click', () => showElementDetails(element));
            table.appendChild(div);
        }
    
        function setupPopup() {
            const popup = document.getElementById('element-popup');
            const closeBtn = document.getElementById('popup-close');
            closeBtn.addEventListener('click', () => popup.style.display = 'none');
            window.addEventListener('click', (e) => {
                if (e.target === popup) popup.style.display = 'none';
            });
        }
    
        function showElementDetails(element) {
            const popup = document.getElementById('element-popup');
            const content = document.getElementById('popup-content');
            const details = getElementDetails(element);
    
            content.innerHTML = `
                <h2>${element.name} (${element.symbol})</h2>
                <p><strong>Atomic Number:</strong> ${element.number}</p>
                <p><strong>Category:</strong> ${formatCategory(element.category)}</p>
                <p><strong>Atomic Mass:</strong> ${details.mass}</p>
                <p><strong>Electron Configuration:</strong> ${details.electronConfig}</p>
                <p><strong>Electronegativity:</strong> ${details.electronegativity}</p>
                <p><strong>Discovered:</strong> ${details.discovered}</p>
                <p><strong>Description:</strong> ${details.description}</p>
            `;
            popup.style.display = 'block';
        }
    
        function getElementDetails(element) {
            const details = {
                mass: '—',
                electronConfig: '—',
                electronegativity: '—',
                discovered: '—',
                description: 'No additional information available.'
            };
    
            switch (element.number) {
                case 1:
                    details.mass = '1.008';
                    details.electronConfig = '1s¹';
                    details.electronegativity = '2.20';
                    details.discovered = '1766';
                    details.description = 'Hydrogen is the most abundant chemical substance in the universe.';
                    break;
                case 6:
                    details.mass = '12.011';
                    details.electronConfig = '1s² 2s² 2p²';
                    details.electronegativity = '2.55';
                    details.discovered = 'Ancient';
                    details.description = 'Carbon is essential to all known life.';
                    break;
                case 8:
                    details.mass = '15.999';
                    details.electronConfig = '1s² 2s² 2p⁴';
                    details.electronegativity = '3.44';
                    details.discovered = '1774';
                    details.description = 'Oxygen supports combustion and respiration.';
                    break;
                case 79:
                    details.mass = '196.967';
                    details.electronConfig = '[Xe] 4f¹⁴ 5d¹⁰ 6s¹';
                    details.electronegativity = '2.54';
                    details.discovered = 'Ancient';
                    details.description = 'Gold is a precious metal used for currency and jewelry.';
                    break;
            }
            return details;
        }
    
        function formatCategory(category) {
            return category
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        }
    
        function setupLegendFilters() {
            const legendItems = document.querySelectorAll('.legend-item');
            legendItems.forEach(item => {
                item.addEventListener('click', () => {
                    const category = item.dataset.category;
                    document.getElementById('filter-category').value = category;
                    applyFilters();
                });
            });
        }
    
        function setupMultiFilters() {
            const categorySelect = document.getElementById('filter-category');
            const stateSelect = document.getElementById('filter-state');
            const blockSelect = document.getElementById('filter-block');
    
            categorySelect.addEventListener('change', applyFilters);
            stateSelect.addEventListener('change', applyFilters);
            blockSelect.addEventListener('change', applyFilters);
        }
    
        function applyFilters() {
            const category = document.getElementById('filter-category').value;
            const state = document.getElementById('filter-state').value;
            const block = document.getElementById('filter-block').value;
    
            const elements = document.querySelectorAll('.element');
    
            elements.forEach(el => {
                const matchesCategory = (category === 'all' || el.dataset.category === category);
                const matchesState = (state === 'all' || el.dataset.state === state);
                const matchesBlock = (block === 'all' || el.dataset.block === block);
    
                if (matchesCategory && matchesState && matchesBlock) {
                    el.classList.remove('dimmed');
                } else {
                    el.classList.add('dimmed');
                }
            });
        }
    
        function clearFilters() {
            document.getElementById('filter-category').value = 'all';
            document.getElementById('filter-state').value = 'all';
            document.getElementById('filter-block').value = 'all';
            applyFilters();
        }