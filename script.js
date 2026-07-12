/* ============================================================
   HERBAL OIL E-COMMERCE WEBSITE - JAVASCRIPT
   ============================================================
   INSTRUCTIONS:
   1. REPLACE the whatsappNumber variable below with your number
   2. REPLACE product data in the products object with your info
   3. REPLACE image URLs in the products object with your photos
   ============================================================ */

// ==================== CONFIGURATION ====================
// REPLACE: Add your WhatsApp number here (with country code, no + sign)
// Example: "94712345678" for Sri Lanka
const WHATSAPP_NUMBER = "947XXXXXXXXX";

// ==================== PRODUCT DATA ====================
// REPLACE: Update all product details below with your real information
const products = {
    1: {
        name: "Ayurvedic Herbal Relief Oil",
        description: "A powerful blend of traditional herbs formulated to provide natural relief and rejuvenation. Made with 100% organic ingredients sourced from the finest herbal gardens. Perfect for joint pain, muscle relaxation, and daily wellness.",
        badge: "Premium Quality",
        theme: "green",
        // REPLACE: Update with your actual product 1 image
        image: "https://via.placeholder.com/500x600/2d6a4f/ffffff?text=Herbal+Oil+1",
        // REPLACE: Update with your actual product 1 logo
        logo: "https://via.placeholder.com/120x50/2d6a4f/ffffff?text=HERBAL+OIL+1",
        reviews: [
            {
                stars: "★★★★★",
                text: "Amazing product! I have been using this oil for 2 weeks and the results are incredible. My joint pain has reduced significantly.",
                name: "Nimal Perera",
                location: "Colombo, Sri Lanka",
                // REPLACE: Update with real customer photo
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=C1"
            },
            {
                stars: "★★★★★",
                text: "Best herbal oil I have ever used. The quality is outstanding and the delivery was very fast. Highly recommended!",
                name: "Kamala Silva",
                location: "Kandy, Sri Lanka",
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=C2"
            },
            {
                stars: "★★★★☆",
                text: "Very effective for muscle relaxation. The natural fragrance is soothing. Will definitely order again.",
                name: "Sunil Fernando",
                location: "Galle, Sri Lanka",
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=C3"
            }
        ],
        // REPLACE: Update gallery images with your real photos
        gallery: [
            "https://via.placeholder.com/400x300/2d6a4f/ffffff?text=Product+Photo+1",
            "https://via.placeholder.com/400x300/40916c/ffffff?text=Product+Photo+2",
            "https://via.placeholder.com/400x300/52b788/ffffff?text=Before+%26+After",
            "https://via.placeholder.com/400x300/74c69d/ffffff?text=Customer+Usage",
            "https://via.placeholder.com/400x300/95d5b2/ffffff?text=Packaging",
            "https://via.placeholder.com/400x300/d8f3dc/333333?text=Ingredients"
        ]
    },
    2: {
        name: "Cooling Blue Herbal Therapy Oil",
        description: "An advanced cooling formula designed for deep tissue therapy and stress relief. Infused with rare blue herbs and essential oils that penetrate deep for maximum therapeutic benefit. Ideal for athletes and active lifestyles.",
        badge: "New Formula",
        theme: "blue",
        // REPLACE: Update with your actual product 2 image
        image: "https://via.placeholder.com/500x600/1b4965/ffffff?text=Herbal+Oil+2",
        // REPLACE: Update with your actual product 2 logo
        logo: "https://via.placeholder.com/120x50/1b4965/ffffff?text=HERBAL+OIL+2",
        reviews: [
            {
                stars: "★★★★★",
                text: "The cooling sensation is incredible! Perfect after my gym sessions. My recovery time has improved dramatically.",
                name: "Dinesh Kumara",
                location: "Negombo, Sri Lanka",
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=D1"
            },
            {
                stars: "★★★★★",
                text: "I use this every night before bed. It helps me relax and sleep better. The blue herbal scent is very calming.",
                name: "Priya Rathnayake",
                location: "Matara, Sri Lanka",
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=D2"
            },
            {
                stars: "★★★★☆",
                text: "Great for back pain relief. I apply it twice daily and feel much better. Worth every rupee!",
                name: "Ruwan Jayasuriya",
                location: "Kurunegala, Sri Lanka",
                image: "https://via.placeholder.com/60x60/cccccc/666666?text=D3"
            }
        ],
        // REPLACE: Update gallery images with your real photos
        gallery: [
            "https://via.placeholder.com/400x300/1b4965/ffffff?text=Product+Photo+1",
            "https://via.placeholder.com/400x300/2c7da0/ffffff?text=Product+Photo+2",
            "https://via.placeholder.com/400x300/5fa8d3/ffffff?text=Before+%26+After",
            "https://via.placeholder.com/400x300/90e0ef/ffffff?text=Customer+Usage",
            "https://via.placeholder.com/400x300/cae9ff/333333?text=Packaging",
            "https://via.placeholder.com/400x300/e0f4f8/333333?text=Ingredients"
        ]
    }
};

// ==================== STATE MANAGEMENT ====================
let currentProduct = 1;
let quantities = {
    '50ML': 1,
    '100ML': 1,
    '200ML': 1
};

// ==================== PRODUCT SWITCHING ====================
function switchProduct(productId) {
    if (productId === currentProduct) return;
    
    currentProduct = productId;
    const product = products[productId];
    
    // Update toggle buttons
    document.getElementById('btnProduct1').classList.toggle('active', productId === 1);
    document.getElementById('btnProduct2').classList.toggle('active', productId === 2);
    
    // Move indicator
    const indicator = document.getElementById('switchIndicator');
    indicator.style.transform = productId === 1 ? 'translateX(0)' : 'translateX(100%)';
    
    // Update CSS variables for theme
    const root = document.documentElement;
    if (product.theme === 'blue') {
        root.style.setProperty('--primary', 'var(--p2-primary)');
        root.style.setProperty('--secondary', 'var(--p2-secondary)');
        root.style.setProperty('--accent', 'var(--p2-accent)');
        root.style.setProperty('--light', 'var(--p2-light)');
        root.style.setProperty('--dark', 'var(--p2-dark)');
        root.style.setProperty('--glow', 'var(--p2-glow)');
    } else {
        root.style.setProperty('--primary', 'var(--p1-primary)');
        root.style.setProperty('--secondary', 'var(--p1-secondary)');
        root.style.setProperty('--accent', 'var(--p1-accent)');
        root.style.setProperty('--light', 'var(--p1-light)');
        root.style.setProperty('--dark', 'var(--p1-dark)');
        root.style.setProperty('--glow', 'var(--p1-glow)');
    }
    
    // Update product content with fade animation
    updateProductContent(product);
    
    // Show toast
    showToast(`Switched to ${product.name}`);
}

function updateProductContent(product) {
    // Update text content
    const nameEl = document.getElementById('productName');
    const descEl = document.getElementById('productDescription');
    const badgeEl = document.getElementById('productBadge');
    const imageEl = document.getElementById('productImage');
    const logoEl = document.getElementById('logo1');
    const logo2El = document.getElementById('logo2');
    
    // Fade out
    [nameEl, descEl, badgeEl, imageEl].forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'all 0.3s ease';
    });
    
    setTimeout(() => {
        // Update content
        nameEl.textContent = product.name;
        descEl.textContent = product.description;
        badgeEl.textContent = product.badge;
        imageEl.src = product.image;
        imageEl.alt = product.name;
        
        // Update logos (highlight active, dim other)
        if (currentProduct === 1) {
            logoEl.style.opacity = '1';
            logoEl.style.transform = 'scale(1)';
            logo2El.style.opacity = '0.4';
            logo2El.style.transform = 'scale(0.9)';
        } else {
            logo2El.style.opacity = '1';
            logo2El.style.transform = 'scale(1)';
            logoEl.style.opacity = '0.4';
            logoEl.style.transform = 'scale(0.9)';
        }
        
        // Update reviews
        updateReviews(product.reviews);
        
        // Update gallery
        updateGallery(product.gallery);
        
        // Fade in
        [nameEl, descEl, badgeEl, imageEl].forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 300);
}

function updateReviews(reviews) {
    const grid = document.getElementById('reviewsGrid');
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(20px)';
    grid.style.transition = 'all 0.4s ease';
    
    setTimeout(() => {
        grid.innerHTML = reviews.map(review => `
            <div class="review-card">
                <div class="review-stars">${review.stars}</div>
                <p class="review-text">"${review.text}"</p>
                <div class="reviewer">
                    <img src="${review.image}" alt="${review.name}" class="reviewer-img">
                    <div class="reviewer-info">
                        <h4 class="reviewer-name">${review.name}</h4>
                        <p class="reviewer-location">${review.location}</p>
                    </div>
                </div>
            </div>
        `).join('');
        
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
    }, 300);
}

function updateGallery(images) {
    const grid = document.getElementById('galleryGrid');
    const labels = ['Product View', 'Close Up', 'Before & After', 'Customer Usage', 'Premium Packaging', 'Natural Ingredients'];
    
    grid.style.opacity = '0';
    grid.style.transition = 'opacity 0.4s ease';
    
    setTimeout(() => {
        grid.innerHTML = images.map((img, i) => `
            <div class="gallery-item">
                <img src="${img}" alt="Gallery Image" class="gallery-img">
                <div class="gallery-overlay">
                    <span class="gallery-label">${labels[i]}</span>
                </div>
            </div>
        `).join('');
        
        grid.style.opacity = '1';
    }, 300);
}

// ==================== QUANTITY MANAGEMENT ====================
function updateQuantity(size, change) {
    const newQty = quantities[size] + change;
    if (newQty >= 1 && newQty <= 10) {
        quantities[size] = newQty;
        document.getElementById(`qty-${size}`).textContent = newQty;
        
        // Animate the number
        const qtyEl = document.getElementById(`qty-${size}`);
        qtyEl.style.transform = 'scale(1.3)';
        setTimeout(() => {
            qtyEl.style.transform = 'scale(1)';
        }, 200);
    }
}

// ==================== BUY & ORDER SYSTEM ====================
function buyNow(size, price) {
    const qty = quantities[size];
    const total = price * qty;
    const productName = products[currentProduct].name;
    
    const message = `Hello! I would like to order:\n\n` +
        `Product: ${productName}\n` +
        `Size: ${size}\n` +
        `Quantity: ${qty}\n` +
        `Total Price: Rs.${total}/=\n\n` +
        `Please confirm my order. Thank you!`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    showToast(`Opening WhatsApp for ${size} order...`);
}

function orderNow() {
    // Find the first item with quantity > 0 (default to 100ML if none selected)
    let selectedSize = '100ML';
    let maxQty = 0;
    
    for (const [size, qty] of Object.entries(quantities)) {
        if (qty > maxQty) {
            maxQty = qty;
            selectedSize = size;
        }
    }
    
    const prices = { '50ML': 990, '100ML': 1990, '200ML': 2990 };
    buyNow(selectedSize, prices[selectedSize]);
}

// ==================== UTILITY FUNCTIONS ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showComingSoon() {
    showToast('Coming soon!');
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all cards
    document.querySelectorAll('.price-card, .review-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize logo states
    const logo1 = document.getElementById('logo1');
    const logo2 = document.getElementById('logo2');
    
    logo1.style.transition = 'all 0.4s ease';
    logo2.style.transition = 'all 0.4s ease';
    
    // Set initial active state
    logo1.style.opacity = '1';
    logo1.style.transform = 'scale(1)';
    logo2.style.opacity = '0.4';
    logo2.style.transform = 'scale(0.9)';
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Add smooth hover effects to gallery
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.gallery-img');
            showToast('Gallery image clicked - Replace with lightbox if needed');
        });
    });
    
    // Add parallax effect to hero image
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.product-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    console.log('🌿 Herbal Oil Website Loaded Successfully!');
    console.log('📱 WhatsApp Number:', WHATSAPP_NUMBER);
    console.log('✅ Replace placeholder images and WhatsApp number before going live.');
});