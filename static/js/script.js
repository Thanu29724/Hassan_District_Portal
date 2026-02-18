// Hassan District Data
const hassanData = {
    tourism: [
        { id: 'belur', name: 'Belur', category: 'Heritage', image: 'static/images/belur_temple.jpg', description: 'Marvel at the intricate soapstone carvings of the Chennakesava Temple, built in 1117 AD.' },
        { id: 'halebidu', name: 'Halebidu', category: 'Heritage', image: 'static/images/halebidu.jpg', description: 'Explore the twin Hoysaleswara and Shantaleswara temples, masterpieces of the Hoysala dynasty.' },
        { id: 'shravanabelagola', name: 'Shravanabelagola', category: 'Pilgrimage', image: 'static/images/shravanabelagola.jpg', description: 'Home to the 58-foot tall monolithic statue of Lord Gommateshwara.' },
        { id: 'bisle', name: 'Bisle Ghat', category: 'Nature', image: 'static/images/bisle_ghat.jpg', description: 'Spectacular viewing point overlooking the Western Ghats.' },
        { id: 'manjarabad', name: 'Manjarabad Fort', category: 'Heritage', image: 'static/images/manjarabad_fort.jpg', description: 'Star-shaped fort built by Tipu Sultan.' },
        { id: 'gorur', name: 'Gorur Dam', category: 'Nature', image: 'static/images/tourist.jpg', description: 'A massive dam across the Hemavati river, a popular picnic spot.' },
        { id: 'shettihalli', name: 'Shettihalli Church', category: 'Heritage', image: 'static/images/tourist.jpg', description: 'The famous floating church, submerged during monsoons.' }
    ],
    transport: {
        buses: [
            { origin: 'Hassan', destination: 'Bengaluru', first: '04:00 AM', last: '11:30 PM', type: 'Airavat / Rajahamsa' },
            { origin: 'Hassan', destination: 'Mangaluru', first: '05:30 AM', last: '10:00 PM', type: 'Sarige / Express' },
            { origin: 'Hassan', destination: 'Mysuru', first: '06:00 AM', last: '09:00 PM', type: 'Normal Bus' }
        ],
        trains: [
            { no: '16515', name: 'Karwar Express', arrival: '10:45 AM', departure: '10:50 AM', days: 'Daily' },
            { no: '16512', name: 'Mangaluru Exp', arrival: '02:15 PM', departure: '02:20 PM', days: 'Daily' },
            { no: '12726', name: 'Siddhaganga Exp', arrival: '08:10 AM', departure: '08:15 AM', days: 'Daily' }
        ]
    },
    taluks: [
        { id: 'hassan', name: 'Hassan', category: 'Administrative', image: 'static/images/taluks.jpg', description: 'The district headquarters and main commercial hub. Famous for the Hassanamba Temple.' },
        { id: 'belur', name: 'Belur', category: 'Historical', image: 'static/images/belur_temple.jpg', description: 'World-famous for the Chennakesava Temple complex, a testament to Hoysala architecture.' },
        { id: 'arasikere', name: 'Arasikere', category: 'Commercial', image: 'static/images/taluks.jpg', description: 'An important trade center and major railway junction. Known for coconut production.' },
        { id: 'channarayapatna', name: 'Channarayapatna', category: 'Agricultural', image: 'static/images/shravanabelagola.jpg', description: 'The gateway to Shravanabelagola. Known for agriculture and educational institutions.' },
        { id: 'holenarasipura', name: 'Holenarasipura', category: 'Religious', image: 'static/images/taluks.jpg', description: 'Situated on the banks of River Hemavathi. Famous for the Lakshmi Narasimha Temple.' },
        { id: 'arakalagudu', name: 'Arakalagudu', category: 'Agricultural', image: 'static/images/taluks.jpg', description: 'Known for its agricultural produce, especially coconut and potato.' },
        { id: 'sakaleshpura', name: 'Sakaleshpura', category: 'Nature', image: 'static/images/bisle_ghat.jpg', description: 'The coffee capital of the district, nestled in the heart of the Western Ghats.' },
        { id: 'alur', name: 'Alur', category: 'Nature', image: 'static/images/taluks.jpg', description: 'A serene region known for its lush green landscapes and proximity to the forest zones.' }
    ],
    culture: [
        { id: 'fest1', name: 'Hassanamba Jatre', category: 'Festival', image: 'static/images/culture.jpg', description: 'A major festival where the temple opens only for a few days in a year.' },
        { id: 'art1', name: 'Hoysala Architecture', category: 'Art', image: 'static/images/culture.jpg', description: 'The distinct style of architecture developed under the Hoysala Empire.' }
    ],
    features: [
        { title: 'Historic Heritage', desc: 'Home to the UNESCO World Heritage sites of Belur and Halebidu, showcasing the peak of Hoysala craftsmanship.', image: 'static/images/belur_temple.jpg' },
        { title: 'Natural Wonder', desc: 'Expansive coffee plantations and the breathtaking views of the Western Ghats await you in Sakaleshpura.', image: 'static/images/bisle_ghat.jpg' },
        { title: 'Spiritual Soul', desc: 'Important pilgrimage center for Jains with the towering Gommateshwara statue at Shravanabelagola.', image: 'static/images/shravanabelagola.jpg' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initSlider();
    initMap();

    // Page Content Loaded Logic
    const path = window.location.pathname;
    let pageType = 'home';
    if (path.includes('/tourist')) pageType = 'tourist';
    else if (path.includes('/transport')) pageType = 'transport';
    else if (path.includes('/taluks')) pageType = 'taluks';
    else if (path.includes('/culture')) pageType = 'culture';
    else if (path.includes('/map')) pageType = 'map';

    // Home Page Check
    if (path === '/' || path.endsWith('index.html')) {
        renderFeatures();
    }

    switch (pageType) {
        case 'tourist':
            renderPage('tourist-container', hassanData.tourism, 'tourism');
            break;
        case 'transport':
            renderTransport();
            break;
        case 'taluks':
            renderPage('taluks-container', hassanData.taluks, 'taluks');
            break;
        case 'culture':
            renderPage('culture-container', hassanData.culture, 'culture');
            break;
    }

    initScrollReveal();
    initFormValidation();
});

// --- Navigation ---
function initNav() {
    const navHTML = `
        <div class="nav-container">
            <a href="/" class="logo">
                <img src="static/images/logo.jpg" alt="Hassan District Logo" style="height:40px;">
                <span>HASSAN DISTRICT</span>
            </a>
            <div class="nav-toggle" onclick="toggleNav()">☰</div>
            <ul class="nav-links">
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/taluks">Taluks</a></li>
                <li><a href="/tourist">Tourism</a></li>
                <li><a href="/transport">Transport</a></li>
                <li><a href="/culture">Culture</a></li>
                <li><a href="/register">Registration</a></li>
                <li><a href="/map">Map</a></li>
                <li><a href="/faq">FAQ</a></li>
            </ul>
        </div>
    `;

    const navElement = document.querySelector('nav');
    if (navElement) {
        navElement.innerHTML = navHTML;
        const currentPath = window.location.pathname;
        const links = navElement.querySelectorAll('.nav-links a');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath) {
                link.classList.add('active');
            }
        });
    }
}

function toggleNav() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// --- Slider ---
function initSlider() {
    const sliderTrack = document.querySelector('.slider-track');
    if (sliderTrack) {
        const slides = document.querySelectorAll('.slide');
        let currentSlide = 0;
        const totalSlides = slides.length;
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }, 5000);
    }
}

// --- Map Logic ---
function initMap() {
    const mapSelect = document.getElementById('map-taluk-select');
    const mapFrame = document.getElementById('map-frame');

    if (mapSelect && mapFrame) {
        mapSelect.addEventListener('change', (e) => {
            const query = e.target.value;
            // Use Google Maps generic embed URL
            mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        });
    }
}

// --- Dynamic Content & Search ---
function renderPage(containerId, data, type) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Inject Search Bar
    if (!document.getElementById('search-controls')) {
        const categories = getUniqueCategories(data);
        const searchHTML = `
            <section id="search-controls" class="filter-container" style="max-width:1200px; margin:0 auto 2rem;">
                <div class="search-box">
                    <input type="text" id="searchInput" placeholder="Search ${type}...">
                </div>
                <div class="filter-options">
                    <select id="filterSelect">
                        <option value="all">All Categories</option>
                        ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                </div>
            </section>
        `;
        container.parentElement.insertAdjacentHTML('beforebegin', searchHTML);
    }

    renderCards(data, containerId);

    // Event Listeners
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('filterSelect');

    if (searchInput) searchInput.addEventListener('input', () => filterData(data, containerId));
    if (filterSelect) filterSelect.addEventListener('change', () => filterData(data, containerId));
}

function getUniqueCategories(data) {
    return [...new Set(data.map(item => item.category))];
}

function filterData(data, containerId) {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('filterSelect').value;

    const filtered = data.filter(item => {
        const matchesQuery = item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        const matchesCat = category === 'all' || item.category === category;
        return matchesQuery && matchesCat;
    });

    renderCards(filtered, containerId);
}

function renderCards(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; width:100%;">No results found.</p>';
        return;
    }

    container.innerHTML = data.map(item => `
        <div class="card" onclick="openModal('${item.id}')">
            <img src="${item.image}" onerror="this.src='static/images/logo.jpg'" alt="${item.name}" style="width:100%; border-radius:10px; margin-bottom:1rem; height:200px; object-fit:cover;">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <button class="btn" style="margin-top:1rem; padding:0.5rem 1rem; font-size:0.9rem;">View Details</button>
        </div>
    `).join('');
}

function renderFeatures() {
    const container = document.getElementById('features-container');
    if (!container) return;

    container.innerHTML = hassanData.features.map(feature => `
        <div class="card">
            <img src="${feature.image}" alt="${feature.title}" style="width:100%; height:200px; object-fit:cover; border-radius:10px; margin-bottom:1rem;">
            <h3>${feature.title}</h3>
            <p>${feature.desc}</p>
        </div>
    `).join('');
}

// --- Transport Specific Rendering ---
function renderTransport() {
    renderTable('bus-container', hassanData.transport.buses, ['Origin', 'Destination', 'First Bus', 'Last Bus', 'Type']);
    renderTable('train-container', hassanData.transport.trains, ['Train No', 'Train Name', 'Arrival', 'Departure', 'Days']);
}

function renderTable(containerId, data, headers) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
    `;

    data.forEach(row => {
        html += '<tr>';
        Object.values(row).forEach(val => html += `<td>${val}</td>`);
        html += '</tr>';
    });

    html += `</tbody></table></div>`;
    container.innerHTML = html;
}

// --- Modal ---
function openModal(itemId) {
    // Flatten all data for search
    const allItems = [...hassanData.tourism, ...hassanData.taluks, ...hassanData.culture];
    const item = allItems.find(i => i.id === itemId);

    if (!item) return;

    let modal = document.getElementById('detailModal');
    if (!modal) {
        const modalHTML = `
            <div id="detailModal" class="modal">
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <h2 id="modalTitle"></h2>
                    <img id="modalImage" src="" style="width:100%; border-radius:10px; margin:1rem 0; max-height:300px; object-fit:cover;">
                    <p id="modalDesc"></p>
                    <p><strong>Category:</strong> <span id="modalCat"></span></p>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modal = document.getElementById('detailModal');

        modal.querySelector('.close-modal').addEventListener('click', () => modal.style.display = 'none');
        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });
    }

    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalDesc').textContent = item.description;
    document.getElementById('modalCat').textContent = item.category;

    modal.style.display = 'block';
}

// --- Form Validation ---
function initFormValidation() {
    const form = document.getElementById('registrationForm') || document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            // Validate
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');

            // Basic client-side check
            if (nameInput && nameInput.value.length < 3) {
                e.preventDefault();
                alert('Name must be at least 3 characters long.');
                return;
            }

            // If valid, allow validation to proceed (do not preventDefault)
            // The form will submit normally to the Flask backend
        });
    }
}

// --- Scroll Reveal ---
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'all 1s ease';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });
}
