document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    
    hamburger.addEventListener('click', function() {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Cart Toggle
    const cartIcon = document.querySelector('.cart-icon');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartOverlay = document.querySelector('.cart-overlay');
    const closeCart = document.querySelector('.close-cart');
    
    cartIcon.addEventListener('click', function() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    cartOverlay.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Product Data
    const products = [
        {
            id: 1,
            title: 'Wireless Headphones',
            category: 'Electronics',
            price: 99.99,
            originalPrice: 129.99,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            rating: 4,
            badge: 'Sale'
        },
        {
            id: 2,
            title: 'Smart Watch',
            category: 'Electronics',
            price: 199.99,
            originalPrice: 249.99,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1399&q=80',
            rating: 5,
            badge: 'Popular'
        },
        {
            id: 3,
            title: 'Running Shoes',
            category: 'Men\'s Fashion',
            price: 79.99,
            originalPrice: 89.99,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            rating: 4,
            badge: 'New'
        },
        {
            id: 4,
            title: 'Denim Jacket',
            category: 'Women\'s Fashion',
            price: 59.99,
            originalPrice: 79.99,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=736&q=80',
            rating: 3,
            badge: 'Sale'
        },
        {
            id: 5,
            title: 'Backpack',
            category: 'Accessories',
            price: 49.99,
            originalPrice: 59.99,
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            rating: 5,
            badge: 'Bestseller'
        },
        {
            id: 6,
            title: 'Sunglasses',
            category: 'Accessories',
            price: 39.99,
            originalPrice: 49.99,
            image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80',
            rating: 4,
            badge: 'Trending'
        },
        {
            id: 7,
            title: 'Fitness Tracker',
            category: 'Electronics',
            price: 89.99,
            originalPrice: 99.99,
            image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            rating: 4,
            badge: 'Sale'
        },
        {
            id: 8,
            title: 'Casual T-Shirt',
            category: 'Men\'s Fashion',
            price: 24.99,
            originalPrice: 29.99,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80',
            rating: 3,
            badge: 'New'
        }
    ];
    
    // Display Products
    const productContainer = document.querySelector('.product-container');
    
    function displayProducts() {
        productContainer.innerHTML = '';
        
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card animate-fade';
            
            let ratingStars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= product.rating) {
                    ratingStars += '<i class="fas fa-star"></i>';
                } else if (i - 0.5 <= product.rating) {
                    ratingStars += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    ratingStars += '<i class="far fa-star"></i>';
                }
            }
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-wishlist">
                        <i class="far fa-heart"></i>
                    </div>
                </div>
                <div class="product-details">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-rating">
                        ${ratingStars} (${product.rating})
                    </div>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            
            productContainer.appendChild(productCard);
        });
        
        // Initialize animations
        initAnimations();
    }
    
    displayProducts();
    
    // Cart Functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    function updateCart() {
        const cartCount = document.querySelector('.cart-count');
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.total-price');
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                    <button class="btn continue-shopping">Continue Shopping</button>
                </div>
            `;
            
            document.querySelector('.continue-shopping').addEventListener('click', function() {
                cartSidebar.classList.remove('active');
                cartOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
            
            cartTotal.textContent = '$0.00';
        } else {
            cartItems.innerHTML = '';
            
            cart.forEach(item => {
                const product = products.find(p => p.id === item.id);
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                cartItem.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${product.title}</h4>
                        <p class="cart-item-price">$${product.price.toFixed(2)}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-id="${product.id}">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${product.id}">
                            <button class="quantity-btn plus" data-id="${product.id}">+</button>
                        </div>
                    </div>
                    <div class="remove-item" data-id="${product.id}">
                        <i class="fas fa-times"></i>
                    </div>
                `;
                
                cartItems.appendChild(cartItem);
            });
            
            // Calculate total
            const total = cart.reduce((sum, item) => {
                const product = products.find(p => p.id === item.id);
                return sum + (product.price * item.quantity);
            }, 0);
            
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // Add to Cart
    productContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: productId,
                    quantity: 1
                });
            }
            
            updateCart();
            
            // Show notification
            showNotification(`${product.title} added to cart`);
        }
        
        // Wishlist toggle
        if (e.target.classList.contains('product-wishlist') || e.target.closest('.product-wishlist')) {
            const wishlistBtn = e.target.classList.contains('product-wishlist') ? e.target : e.target.closest('.product-wishlist');
            const icon = wishlistBtn.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showNotification('Added to wishlist');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        }
    });
    
    // Cart Item Quantity Controls
    document.querySelector('.cart-items').addEventListener('click', function(e) {
        if (e.target.classList.contains('minus') || e.target.classList.contains('plus')) {
            const btn = e.target;
            const productId = parseInt(btn.getAttribute('data-id'));
            const input = btn.parentElement.querySelector('.quantity-input');
            let quantity = parseInt(input.value);
            
            if (btn.classList.contains('minus')) {
                if (quantity > 1) {
                    quantity -= 1;
                }
            } else {
                quantity += 1;
            }
            
            input.value = quantity;
            
            // Update cart
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity = quantity;
                updateCart();
            }
        }
        
        if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
            const removeBtn = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
            const productId = parseInt(removeBtn.getAttribute('data-id'));
            
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            
            // Show notification
            const product = products.find(p => p.id === productId);
            showNotification(`${product.title} removed from cart`);
        }
    });
    
    // Quantity Input Change
    document.querySelector('.cart-items').addEventListener('change', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const input = e.target;
            const productId = parseInt(input.getAttribute('data-id'));
            let quantity = parseInt(input.value);
            
            if (isNaN(quantity)) {
                quantity = 1;
                input.value = 1;
            }
            
            // Update cart
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity = quantity;
                updateCart();
            }
        }
    });
    
    // Notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Add notification style
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--primary-color);
            color: white;
            padding: 12px 24px;
            border-radius: 30px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 2000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .notification.show {
            opacity: 1;
        }
    `;
    document.head.appendChild(notificationStyle);
    
    // Initialize cart
    updateCart();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                nav.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // Animation on scroll
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.animate-slide, .animate-fade, .animate-pop, .animate-scale');
        
        function checkAnimation() {
            animatedElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (elementTop < windowHeight - 100) {
                    element.style.animationPlayState = 'running';
                }
            });
        }
        
        // Initial check
        checkAnimation();
        
        // Check on scroll
        window.addEventListener('scroll', checkAnimation);
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter form');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email && isValidEmail(email)) {
            showNotification('Thank you for subscribing!');
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address');
        }
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            showNotification('Proceeding to checkout...');
            setTimeout(() => {
                cart = [];
                updateCart();
            }, 1000);
        } else {
            showNotification('Your cart is empty');
        }
    });
});