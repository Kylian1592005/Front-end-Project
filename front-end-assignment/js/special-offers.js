function applyOffer(code) {
        alert(`Promo Code "${code}" applied! Proceed to checkout to use your discount.`);
    }

    // Subscribe Button Handler
    document.querySelectorAll('.subscribe-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            alert(`You selected: ${plan}\n\nProceeding to subscription setup...`);
            // In real implementation, would go to signup page
        });
    });

    function startSubscription() {
        const sections = document.querySelectorAll('.subscription-card');
        sections[0].scrollIntoView({ behavior: 'smooth' });
    }