/* ===== CART INIT - Load immediately ===== */
/* ===== CART INIT - Load immediately ===== */
(function() {
  function getCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem('bean-boutique-cart') || '[]');
      // Count total quantity across all items
      return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    } catch (e) {
      return 0;
    }
  }
  
  function updateBadgeNow() {
    const count = getCartCount();
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.textContent = count > 99 ? '99+' : count;
      if (count > 0) {
        badge.classList.remove('hidden');
        badge.style.display = 'flex';
      } else {
        badge.classList.add('hidden');
        badge.style.display = 'none';
      }
    });
  }
  
  // Update badge immediately
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateBadgeNow);
  } else {
    updateBadgeNow();
  }
  
  // Also update when page becomes visible
  document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
      updateBadgeNow();
    }
  });
})();
    
/* ===== HAMBURGER MENU ===== */
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }
  
  // Close menu when a link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
});

/* ===== SLIDESHOW FUNCTIONALITY ===== */
let slideIndex = 1;

function changeSlide(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  const slides = document.getElementsByClassName('slide');
  const dots = document.getElementsByClassName('dot');
  
  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }
  
  // hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    slides[i].classList.remove('fade');
  }

  // remove active dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove('active');
  }

  // show current slide
  slides[slideIndex - 1].style.display = "block";
  slides[slideIndex - 1].classList.add('fade');
  dots[slideIndex - 1].classList.add('active');
}
showSlides(slideIndex);

/* ===== AUTO-ADVANCE SLIDESHOW ===== */
let slideTimer = setInterval(function() {
  changeSlide(1);
}, 5000);

const slideshowContainer = document.querySelector('.slideshow-container');
if (slideshowContainer) {
  slideshowContainer.addEventListener('mouseenter', function() {
    clearInterval(slideTimer);
  });
  
  slideshowContainer.addEventListener('mouseleave', function() {
    slideTimer = setInterval(function() {
      changeSlide(1);
    }, 5000);
  });
}

/* ===== MODAL POPUP FOR FIRST-TIME VISITORS ===== */
function showModal() {
  const modal = document.getElementById('signupModal');
  if (modal) {
    modal.classList.add('show');
  }
}

function closeModal() {
  const modal = document.getElementById('signupModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

document.addEventListener("DOMContentLoaded", function () {
  showModal();
});


/* ===== MODAL EMAIL SIGNUP HANDLER ===== */
function handleSignup(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.querySelector('input[type="email"]').value;
  
  if (email) {
    // Store email in localStorage
    localStorage.setItem('userEmail', email);
    localStorage.setItem('modalSeen', 'true');
    
    // Show success message
    alert('Thank you for signing up! Check your email for your 20% discount code.');
    closeModal();
    form.reset();
  }
}

/* ===== INITIALIZE ON PAGE LOAD ===== */
document.addEventListener('DOMContentLoaded', function() {
  // Initialize slideshow
  showSlides(slideIndex);
  
  // Check if user has seen the modal
  const modalSeen = localStorage.getItem('modalSeen');
  if (!modalSeen) {
    // Show modal after 2 seconds for first-time visitors
    setTimeout(showModal, 2000);
  }
  
  // Close modal when clicking outside of it
  const modal = document.getElementById('signupModal');
  if (modal) {
    window.addEventListener('click', function(event) {
      if (event.target === modal) {
        closeModal();
      }
    });
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Add scroll animation for cards
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.product-card, .equipment-card, .event-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
  });
});

/* ===== CART FUNCTIONALITY ===== */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('bean-boutique-cart') || '[]');
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('bean-boutique-cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const cart = getCart();
  // Count total quantity across all items
  const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const badges = document.querySelectorAll('.cart-badge');
  
  if (badges.length === 0) {
    console.warn('No cart badges found in DOM');
    return;
  }
  
  badges.forEach(badge => {
    badge.textContent = totalQty > 99 ? '99+' : totalQty;
    
    // Show badge if count > 0, hide if count = 0
    if (totalQty > 0) {
      badge.classList.remove('hidden');
      badge.style.display = 'flex';
    } else {
      badge.classList.add('hidden');
      badge.style.display = 'none';
    }
  });
}

// Call immediately on script load to update badge with localStorage value
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateCartBadge);
} else {
  updateCartBadge();
}

document.addEventListener('DOMContentLoaded', function() {
  // Re-initialize cart badge to ensure it's updated
  setTimeout(updateCartBadge, 0);
  
  // Handle .add-to-cart buttons (coffee-selection, brewing-equipment)
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const card = btn.closest('.coffee-card, .equipment-card, .product-card');
      if (card) {
        const nameEl = card.querySelector('h3') || card.querySelector('h4');
        const priceEl = card.querySelector('.price');
        const name = nameEl ? nameEl.textContent.trim() : 'Item';
        const price = priceEl ? priceEl.textContent.trim() : '$0.00';
        
        const cart = getCart();
        
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.name === name && item.price === price);
        
        if (existingItem) {
          // If item exists, increase quantity
          existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
          // If item doesn't exist, add new item with quantity 1
          cart.push({ name, price, quantity: 1 });
        }
        
        saveCart(cart);
        updateCartBadge();
        
        // Brief visual feedback
        const originalText = btn.textContent;
        btn.textContent = '✓ Added';
        btn.disabled = true;
        setTimeout(() => { 
          btn.textContent = originalText; 
          btn.disabled = false; 
        }, 800);
      }
    });
  });
  
  // Expose globally for inline scripts (shopping-cart.html)
  window.updateCartBadge = updateCartBadge;
  window.getCart = getCart;
  window.saveCart = saveCart;
});

// Update badge when page becomes visible (tab switching)
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'visible') {
    updateCartBadge();
  }
});
/* ===== LIGHTBOX INITIALIZATION ===== */
  const lightbox = GLightbox({
    selector: '.glightbox'
  });


