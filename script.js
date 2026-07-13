// --- DATA KATALOG HIDANGAN ---
const listMenu = [
    { id: 1, name: "Ayam Geprek Original Nasi", desc: "Ayam Goreng Tepung Renyah + Sambal Bawang (Level 1-5) + Nasi Hangat", price: 15000, img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=400" },
    { id: 2, name: "Ayam Geprek Keju Melted", desc: "Ayam Geprek Gurih diselimuti lelehan Keju Mozzarella premium + Nasi", price: 20000, img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=400" },
    { id: 3, name: "Ayam Geprek Sambal Ijo", desc: "Paduan Ayam krispi empuk berlumur ulekan cabai hijau segar khas + Nasi", price: 16000, img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=400" },
    { id: 4, name: "Kulit Ayam Geprek Crispy", desc: "Nasi ditambah porsi Kulit Ayam kriuk gurih digeprek sambal korek mercon", price: 13000, img: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=400" }
];

let authMode = 'login';
let cart = [];
const WHATSAPP_NUMBER = "6287722588201"; 

// Referensi DOM Element
const authScreen = document.getElementById('auth-screen');
const shopScreen = document.getElementById('shop-screen');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const groupName = document.getElementById('group-name');
const btnSubmitText = document.getElementById('btn-submit-text');

const menuContainer = document.getElementById('menu-container');
const cartSidebar = document.getElementById('cart-sidebar');
const btnOpenCart = document.getElementById('btn-open-cart');
const btnCloseCart = document.getElementById('btn-close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartBadge = document.getElementById('cart-badge');
const textTotalPrice = document.getElementById('text-total-price');

// --- PENGATURAN TAMPILAN LOGIN & REGISTER ---
function switchAuthMode(mode) {
    authMode = mode;
    if (mode === 'login') {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        groupName.style.display = 'none';
        btnSubmitText.innerText = "MASUK SEKARANG";
    } else {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        groupName.style.display = 'block';
        btnSubmitText.innerText = "DAFTAR AKUN";
    }
}

// Menangani Submit Form Login/Daftar
function handleAuthSubmit(event) {
    event.preventDefault();
    
    if (authMode === 'register') {
        alert("Registrasi Berhasil! Selamat Datang di Sistem.");
    } else {
        alert("Login Sukses! Selamat datang kembali.");
    }

    // Efek Transisi Menghilangkan Login Room
    authScreen.style.transform = 'translateY(-100%)';
    
    // Tampilkan Dashboard Utama Toko
    shopScreen.style.display = 'block';
    setTimeout(() => { shopScreen.style.opacity = '1'; }, 150);

    renderMenu();
}

// --- RENDERING MENU KATALOG DI BERANDA ---
function renderMenu() {
    menuContainer.innerHTML = "";
    listMenu.forEach(item => {
        const card = `
            <div class="menu-card">
                <img src="${item.img}" alt="${item.name}" class="menu-img">
                <div class="menu-details">
                    <h3 class="menu-name">${item.name}</h3>
                    <p class="menu-desc">${item.desc}</p>
                    <p class="menu-price">Rp ${item.price.toLocaleString('id-ID')}</p>
                    <button class="btn-order" onclick="addToCart(${item.id})">Tambah ke Pembelian</button>
                </div>
            </div>
        `;
        menuContainer.innerHTML += card;
    });
}

// --- OPERASIONAL KERANJANG BELANJA ---
btnOpenCart.addEventListener('click', () => cartSidebar.classList.add('active'));
btnCloseCart.addEventListener('click', () => cartSidebar.classList.remove('active'));

function addToCart(id) {
    const menuSelected = listMenu.find(m => m.id === id);
    const itemExist = cart.find(c => c.id === id);

    if (itemExist) {
        itemExist.qty += 1;
    } else {
        cart.push({ ...menuSelected, qty: 1 });
    }
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    let totalQty = 0;
    let totalCost = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p style='text-align:center; color:#636e72; margin-top:30px;'>Keranjang belanja masih kosong.</p>";
    } else {
        cart.forEach(item => {
            totalQty += item.qty;
            totalCost += item.price * item.qty;

            const row = `
                <div class="item-row">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p>${item.qty} x Rp ${item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <button class="btn-delete" onclick="removeFromCart(${item.id})">Batal</button>
                </div>
            `;
            cartItemsContainer.innerHTML += row;
        });
    }

    cartBadge.innerText = totalQty;
    textTotalPrice.innerText = `Rp ${totalCost.toLocaleString('id-ID')}`;
}

// --- INTEGRASI PENGIRIMAN DATA KE WHATSAPP ---
function checkoutToWhatsApp() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong, silahkan pilih menu makan siang/malam Anda!");
        return;
    }

    let textWA = `Halo Ayam Geprek Ibu Cindy, saya mau order:\n\n`;
    let totalBayar = 0;

    cart.forEach((item, index) => {
        textWA += `${index + 1}. ${item.name} (x${item.qty}) -> Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n`;
        totalBayar += item.price * item.qty;
    });

    textWA += `\n*Total Nota:* Rp ${totalBayar.toLocaleString('id-ID')}`;
    textWA += `\n*Alamat Kirim:* Sekitar Penggilingan, Cakung, Jakarta Timur.`;

    const finalURL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(textWA)}`;
    
    window.open(finalURL, '_blank');
    
    // Reset State & Tutup Sidebar
    cart = [];
    updateCartUI();
    cartSidebar.classList.remove('active');
}