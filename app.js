const PRODUCTS = [ 
    { 
        id: 1, 
        category: 'protein', 
        catName: 'Протеин', 
        tag: 'Хит', 
        featured: true, 
        title: 'Whey Protein Concentrate 80% (1 кг)', 
        desc: 'Сывороточный концентрат с высокой биодоступностью для восстановления 
мышц после силовых тренировок.', 
        price: 2690, 
        img: 'https://images.unsplash.com/photo-1593095948071
474c5cc2989d?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 2, 
        category: 'protein', 
        catName: 'Протеин', 
        tag: 'Изолят', 
        featured: false, 
        title: '100% Whey Isolate Zero (900 г)', 
        desc: 'Очищенный сывороточный изолят с минимумом жиров и углеводов для 
периода сушки и рельефа.', 
        price: 3890, 
        img: 'https://images.unsplash.com/photo-1546483875
ad9014c88eba?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 3, 
        category: 'protein', 
        catName: 'Гейнер', 
        tag: 'Набор массы', 
        featured: false, 
        title: 'Mass Gainer High Calorie (3 кг)', 
        desc: 'Белково-углеводная смесь для дополнительного калоража и набора 
мышечной массы.', 
        price: 3250, 
        img: 'https://images.unsplash.com/photo-1579722820308
d74e571900a9?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 4, 
        category: 'creatine', 
        catName: 'Креатин', 
        tag: 'База', 
        featured: true, 
        title: 'Creatine Monohydrate 200 Mesh (300 г)', 
        desc: 'Мелкодисперсный моногидрат креатина для роста силовых показателей и 
выносливости.', 
        price: 1390, 
        img: 'https://images.unsplash.com/photo-1584308666744
24d5c474f2ae?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 5, 
        category: 'amino', 
        catName: 'Аминокислоты', 
        tag: '2:1:1', 
        featured: true, 
        title: 'BCAA Instant Powder (400 г)', 
        desc: 'Лейцин, изолейцин и валин в растворимой форме для поддержки мышц во 
время нагрузок.', 
        price: 1790, 
        img: 'https://images.unsplash.com/photo-1517836357463
d25dfeac3438?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 6, 
        category: 'amino', 
        catName: 'Аминокислоты', 
        tag: 'Полный спектр', 
        featured: false, 
        title: 'EAA + Electrolytes Complex (350 г)', 
        desc: 'Незаменимые аминокислоты и минеральные соли для восполнения 
жидкости на длинных тренировках.', 
        price: 1990, 
        img: 'https://images.unsplash.com/photo-1534438327276
14e5300c3a48?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 7, 
        category: 'preworkout', 
        catName: 'Предтрен', 
        tag: 'Энергия', 
        featured: true, 
        title: 'Pre-Workout Pump & Focus (240 г)', 
        desc: 'Цитруллин малат, бета-аланин, кофеин и тирозин для концентрации и 
рабочего пампинга.', 
        price: 2390, 
        img: 'https://images.unsplash.com/photo-1550572017
edd951aa8f72?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 8, 
        category: 'preworkout', 
        catName: 'Изотоник', 
        tag: 'Гидратация', 
        featured: false, 
        title: 'Isotonic Drink Powder (600 г)', 
        desc: 'Напиток с электролитами и углеводами для поддержания водно-солевого 
баланса.', 
        price: 1150, 
        img: 'https://images.unsplash.com/photo-1584017911766
d451b3d0e843?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 9, 
        category: 'vitamins', 
        catName: 'Витамины', 
        tag: 'Омега-3', 
        featured: false, 
        title: 'Omega-3 TG 1000 mg (120 капсул)', 
        desc: 'Жирные кислоты EPA и DHA в триглицеридной форме для сердца, сосудов и 
суставов.', 
        price: 1290, 
        img: 'https://images.unsplash.com/photo-1550572017
edd951aa8f72?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 10, 
        category: 'vitamins', 
        catName: 'Минералы', 
        tag: 'Сон и нервы', 
        featured: false, 
        title: 'Magnesium Bisglycinate + B6 (90 капс)', 
        desc: 'Хелатная форма магния с витамином B6 для мышечного расслабления и 
восстановления.', 
        price: 1090, 
        img: 'https://images.unsplash.com/photo-1584017911766
d451b3d0e843?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 11, 
        category: 'vitamins', 
        catName: 'Витамины', 
        tag: 'Иммунитет', 
        featured: false, 
        title: 'Vitamin D3 2000 IU (120 капсул)', 
        desc: 'Ежедневная поддержка костной ткани, гормонального баланса и защитных 
функций организма.', 
        price: 890, 
        img: 'https://images.unsplash.com/photo-1584308666744
24d5c474f2ae?auto=format&fit=crop&w=600&q=80' 
    }, 
    { 
        id: 12, 
        category: 'creatine', 
        catName: 'Креатин', 
        tag: 'Капсулы', 
        featured: false, 
        title: 'Creatine HCL Caps (180 капсул)', 
        desc: 'Удобная капсульная форма креатина без необходимости отмерять порошок 
мерной ложкой.', 
        price: 1650, 
        img: 'https://images.unsplash.com/photo-1579722820308
d74e571900a9?auto=format&fit=crop&w=600&q=80' 
    } 
]; 
 
function getCart() { 
    return JSON.parse(localStorage.getItem('ironfuel_cart')) || []; 
} 
 
function saveCart(cart) { 
    localStorage.setItem('ironfuel_cart', JSON.stringify(cart)); 
    updateHeaderUI(); 
} 
 
function getCurrentUser() { 
    return JSON.parse(localStorage.getItem('ironfuel_user')) || null; 
} 
 
function showToast(message) { 
    let toast = document.getElementById('toast'); 
    if (!toast) { 
        toast = document.createElement('div'); 
        toast.id = 'toast'; 
        toast.className = 'toast'; 
        document.body.appendChild(toast); 
    } 
    toast.innerText = message; 
    toast.classList.add('show'); 
    clearTimeout(window.toastTimer); 
    window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2400); 
} 
 
function updateHeaderUI() { 
    const cart = getCart(); 
    const count = cart.reduce((sum, item) => sum + item.qty, 0); 
    const badge = document.getElementById('cartCount'); 
    if (badge) badge.innerText = count; 
 
    const user = getCurrentUser(); 
    const authLink = document.getElementById('authNavBtn'); 
    if (authLink) { 
        authLink.innerText = user ? user.phone : 'Войти по телефону'; 
    } 
} 
 
function productCardHTML(p) { 
    return ` 
        <div class="product-card"> 
            <div class="product-img"> 
                <span class="product-tag">${p.tag}</span> 
                <img src="${p.img}" alt="${p.title}"> 
            </div> 
            <div class="product-info"> 
                <div class="product-cat">${p.catName}</div> 
                <h3 class="product-title">${p.title}</h3> 
                <p class="product-desc">${p.desc}</p> 
                <div class="product-bottom"> 
                    <span class="product-price">${p.price.toLocaleString('ru-RU')} ₽</span> 
                    <button class="btn" onclick="addToCart(${p.id})">В корзину</button> 
                </div> 
            </div> 
        </div> 
    `; 
} 
 
function addToCart(id) { 
    const cart = getCart(); 
    const existing = cart.find(item => item.id === id); 
    if (existing) { 
        existing.qty += 1; 
    } else { 
        const product = PRODUCTS.find(p => p.id === id); 
        if (!product) return; 
        cart.push({ ...product, qty: 1 }); 
    } 
    saveCart(cart); 
    showToast('Товар добавлен в корзину'); 
} 
 
function formatPhoneMask(input) { 
    input.addEventListener('input', function (e) { 
        const digits = e.target.value.replace(/\D/g, '').slice(0, 11); 
        let formatted = ''; 
        if (digits.length > 0) formatted = '+7'; 
        if (digits.length > 1) formatted += ' (' + digits.slice(1, 4); 
if (digits.length >= 4) formatted += ')'; 
if (digits.length > 4) formatted += ' ' + digits.slice(4, 7); 
if (digits.length > 7) formatted += '-' + digits.slice(7, 9); 
if (digits.length > 9) formatted += '-' + digits.slice(9, 11); 
e.target.value = formatted; 
}); 
} 
document.addEventListener('DOMContentLoaded', updateHeaderUI); 
