// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Smooth 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        const mobileMenu = document.getElementById('mobile-menu');

        // Close mobile menu if it's open (only on mobile)
        if (mobileMenu && mobileMenu.classList.contains('!block')) {
            mobileMenu.classList.remove('!block');
            document.body.classList.remove('overflow-hidden');
        }

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Scroll Effect (Shadow addition)
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        nav.classList.add('shadow-xl', 'bg-white/95'); // Tambahkan shadow dan opacity yang lebih jelas
        nav.classList.remove('shadow-sm');
    } else {
        nav.classList.remove('shadow-xl', 'bg-white/95');
        nav.classList.add('shadow-sm');
    }
});

// Mobile Menu Toggle Implementation
function initMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-button');
    const closeButton = document.getElementById('close-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuItems = document.querySelectorAll('.menu-item'); // Ambil semua link di menu mobile

    const toggleMenu = () => {
        mobileMenu.classList.toggle('hidden');
        // Tambahkan class 'block' untuk override tailwind
        mobileMenu.classList.toggle('!block'); 
        // Cegah scrolling pada body saat menu terbuka
        document.body.classList.toggle('overflow-hidden');
    };

    menuButton.addEventListener('click', toggleMenu);
    closeButton.addEventListener('click', toggleMenu);

    // Tutup menu saat link di klik di mobile
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('!block');
            document.body.classList.remove('overflow-hidden');
        });
    });
}

// Product Card Interactions (Original logic - no change needed)
const productButtons = document.querySelectorAll('.bg-gradient-to-r.from-green-700');

productButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Add to Cart')) {
            e.preventDefault();
            
            // Simple animation feedback
            this.textContent = '✓ Added!';
            this.classList.add('opacity-75');
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.classList.remove('opacity-75');
            }, 2000);
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Matcha Premium Website Loaded! 🍵');
    initMobileMenu(); // Panggil fungsi inisialisasi menu mobile
});