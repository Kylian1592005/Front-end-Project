// Coffee Selection Page - Animated Search Functionality
const searchInput = document.getElementById('coffeeSearch');
const coffeeCards = document.querySelectorAll('.coffee-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const resultCount = document.getElementById('resultCount');

let currentFilter = 'all';

// Search/Filter functionality
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    let visibleCount = 0;

    coffeeCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const type = card.dataset.type;
        const roast = card.dataset.roast;
        const content = card.textContent.toLowerCase();

        const matchesSearch = name.includes(searchTerm) || content.includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || type === currentFilter || roast === currentFilter;

        if (matchesSearch && matchesFilter) {
            card.style.display = 'flex';
            card.style.animation = 'fadeIn 0.3s ease';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    resultCount.textContent = visibleCount;

    // Add animation to search input
    searchInput.style.borderColor = visibleCount > 0 ? '#6f4e37' : '#d4a574';
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;

        // Trigger search to apply combined filter
        searchInput.dispatchEvent(new Event('input'));
    });
});

// Add to Cart functionality
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.coffee-card');
        const coffeeName = card.dataset.name;
        const price = card.querySelector('.price').textContent;
        
        let cart = JSON.parse(localStorage.getItem('bean-boutique-cart') || '[]');
        
        // Check if item already exists
        const existingItem = cart.find(item => item.name === coffeeName && item.price === price);
        
        if (existingItem) {
            // If item exists, increase quantity
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            // If item doesn't exist, add new item with quantity 1
            cart.push({name: coffeeName, price: price, quantity: 1});
        }
        
        localStorage.setItem('bean-boutique-cart', JSON.stringify(cart));
        
        // Update the badge
        if (typeof updateCartBadge === 'function') {
            updateCartBadge();
        }
        
        this.textContent = '✓ Added!';
        this.style.backgroundColor = '#6f4e37';
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = '';
        }, 2000);
    });
});

// Flavor Wheel Plugin
document.querySelectorAll('.flavor-segment').forEach(segment => {
    segment.addEventListener('click', function() {
        const flavor = this.dataset.flavor;
        const flavorInfo = document.getElementById('flavorInfo');
        const descriptions = {
            fruit: '🍓 Fruity coffees showcase bright acidity and vibrant taste. Try Ethiopian Yirgacheffe!',
            chocolate: '🍫 Rich chocolate notes are common in darker roasts. Try our House Espresso Blend!',
            nuts: '🌰 Nutty flavors bring warmth and balance. Try Costa Rican Tarrazú!',
            floral: '🌸 Floral notes are delicate and complex. Try Guatemalan Huehuetenango!',
            spice: '🌶️ Spiced coffees have bold, warming characteristics. Try Indonesian Sumatra!',
            earth: '🌿 Earthy coffees are grounding and full-bodied. Try Kenyan AA!'
        };
        flavorInfo.textContent = descriptions[flavor];
        flavorInfo.style.animation = 'fadeIn 0.5s ease';
    });
});

// Add fade-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);