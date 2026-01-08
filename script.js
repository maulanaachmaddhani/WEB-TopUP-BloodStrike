// Cart functionality
let cart = [];
let total = 0;

function addToCart(product, price) {
    const existingItem = cart.find(item => item.product === product);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ product, price, quantity: 1 });
    }
    updateCart();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    updateCartCount();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCart();
    }
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    cartItems.innerHTML = '';
    total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <h4>${item.product}</h4>
                <p>Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
            </div>
            <div>
                <button onclick="updateQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${index}, 1)">+</button>
                <button onclick="removeFromCart(${index})">Hapus</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    totalPrice.textContent = total.toLocaleString();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function showCheckout() {
    if (cart.length === 0) {
        alert('Keranjang kosong. Tambahkan produk terlebih dahulu.');
        return;
    }
    document.getElementById('cart-modal').style.display = 'none';
    document.getElementById('checkout-modal').style.display = 'block';
}

function hideCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Checkout form submission
document.getElementById('checkout-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const playerId = document.getElementById('player-id').value;
    const nickname = document.getElementById('nickname').value;
    const paymentMethod = document.getElementById('payment-method').value;

    // Generate WhatsApp message
    const cartDetails = cart.map(item => `${item.product} x${item.quantity}`).join('\n');
    const message = `Halo, saya ingin topup Bloodstrike!\n\nDetail Pembelian:\n${cartDetails}\n\nTotal: Rp ${total.toLocaleString()}\nPlayer ID: ${playerId}\nNickname: ${nickname}\nMetode Pembayaran: ${paymentMethod}\n\nMohon konfirmasi pembayaran.`;

    // WhatsApp URL (replace with your WhatsApp number)
    const whatsappUrl = `https://wa.me/6287796895736?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Reset cart and form
    cart = [];
    updateCart();
    updateCartCount();
    document.getElementById('checkout-form').reset();
    hideCheckout();
});

// Contact form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah dikirim.');
    this.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Close modals when clicking outside
window.onclick = function(event) {
    const cartModal = document.getElementById('cart-modal');
    const checkoutModal = document.getElementById('checkout-modal');
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
    if (event.target === checkoutModal) {
        checkoutModal.style.display = 'none';
    }
}
