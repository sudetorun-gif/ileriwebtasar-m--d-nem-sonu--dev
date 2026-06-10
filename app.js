
const defaultShoes = [
    { id: 1, brand: "Nike", model: "Air Force 1 '07", size: 42, notes: "Klasik beyaz deri, her kombine uyan ikonik günlük model." },
    { id: 2, brand: "Adidas", model: "Ultraboost Light", size: 43, notes: "Yüksek enerji geri dönüşümü sunan, siyah renkli premium koşu ayakkabısı." },
    { id: 3, brand: "New Balance", model: "550 Retro", size: 41, notes: "80'lerin basketbol tarzını yansıtan, bordo ve beyaz süet detaylı popüler model." },
    { id: 4, brand: "Nike", model: "Air Jordan 1 Mid", size: 42.5, notes: "Kırmızı-siyah (Bred) renk bloklu, koleksiyonluk yüksek bilekli efsane." },
    { id: 5, brand: "Adidas", model: "Samba OG", size: 40, notes: "Retro sokak modasının vazgeçilmezi, ince tabanlı beyaz deri tasarım." },
    { id: 6, brand: "Puma", model: "Suede Classic+", size: 44, notes: "Lacivert süet yapısı ve beyaz şeritleriyle zamansız bir Puma klasiği." },
    { id: 7, brand: "New Balance", model: "2002R Protection Pack", size: 43, notes: "Yırtık süet tasarımıyla dikkat çeken, yürüyüş konforu yüksek gri model." },
    { id: 8, brand: "Puma", model: "RS-X Efekt", size: 42, notes: "Fütüristik hatlara sahip, kalın tabanlı ve çok renkli dinamik sneaker." }
];


let shoes = JSON.parse(localStorage.getItem('shoes')) || defaultShoes;


const shoeContainer = document.getElementById('shoeContainer');
const shoeForm = document.getElementById('shoeForm');
const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('filterSelect');
const themeToggleBtn = document.getElementById('themeToggleBtn');


function renderShoes(filteredList = shoes) {
    shoeContainer.innerHTML = '';
    
    if (filteredList.length === 0) {
        shoeContainer.innerHTML = `
            <div class="col-12 text-center text-muted p-5">
                <i class="fas fa-box-open fa-2x mb-3"></i>
                <p>Kriterlere uygun ayakkabı modeli bulunamadı.</p>
            </div>`;
        return;
    }

    filteredList.forEach(shoe => {
        const cardHtml = `
            <div class="col">
                <div class="card h-100 shoe-card">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge bg-dark">${shoe.brand}</span>
                                <small class="text-muted fw-bold">No: ${shoe.size}</small>
                            </div>
                            <h5 class="card-title fw-bold mb-2">${shoe.model}</h5>
                            <p class="card-text text-secondary small">${shoe.notes}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        shoeContainer.insertAdjacentHTML('beforeend', cardHtml);
    });
}


function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedBrand = filterSelect.value;

    const filtered = shoes.filter(shoe => {
        const matchesSearch = shoe.model.toLowerCase().includes(searchTerm) || shoe.notes.toLowerCase().includes(searchTerm);
        const matchesBrand = selectedBrand === 'all' || shoe.brand === selectedBrand;
        return matchesSearch && matchesBrand;
    });

    renderShoes(filtered);
}

searchInput.addEventListener('input', filterData);
filterSelect.addEventListener('change', filterData);


shoeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    
    if (!shoeForm.checkValidity()) {
        e.stopPropagation();
        shoeForm.classList.add('was-validated');
        return;
    }

    const newShoe = {
        id: Date.now(),
        model: document.getElementById('shoeModel').value,
        brand: document.getElementById('shoeBrand').value,
        size: parseFloat(document.getElementById('shoeSize').value),
        notes: document.getElementById('shoeNotes').value
    };

    
    shoes.push(newShoe);
    localStorage.setItem('shoes', JSON.stringify(shoes));

   
    renderShoes();
    shoeForm.reset();
    shoeForm.classList.remove('was-validated');
});


const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeButton(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
});

function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeToggleBtn.innerHTML = `<i class="fas fa-sun"></i> Gündüz Modu`;
        themeToggleBtn.className = "btn btn-outline-warning btn-sm";
    } else {
        themeToggleBtn.innerHTML = `<i class="fas fa-moon"></i> Gece Modu`;
        themeToggleBtn.className = "btn btn-outline-light btn-sm";
    }
}


document.addEventListener('DOMContentLoaded', () => renderShoes());