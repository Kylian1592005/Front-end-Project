 // Add to Cart functionality
document.querySelectorAll('.equipment-item .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const item = this.closest('.equipment-item');
        const name = item.querySelector('h4').textContent;
        const price = item.querySelector('.price').textContent;
        
        let cart = JSON.parse(localStorage.getItem('bean-boutique-cart') || '[]');
        
        // Check if item already exists
        const existingItem = cart.find(cartItem => cartItem.name === name && cartItem.price === price);
        
        if (existingItem) {
            // If item exists, increase quantity
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            // If item doesn't exist, add new item with quantity 1
            cart.push({name: name, price: price, quantity: 1});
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