// Mock Grocery Products Data
const products = [
    { id: 1, name: 'Vine Ripe Tomatoes', category: 'produce', vendor: 'Fresh Farm Organics', price: 200, unit: 'kg', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 2, name: 'Red Onions', category: 'produce', vendor: 'Sunset Valley Farms', price: 144, unit: 'kg', img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 3, name: 'Organic Baby Spinach', category: 'produce', vendor: 'Fresh Farm Organics', price: 416, unit: 'bag', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 4, name: 'Whole Milk', category: 'dairy', vendor: 'Dairy Co-op', price: 320, unit: 'lit', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 5, name: 'Aged Cheddar Block', category: 'dairy', vendor: 'Artisan Cheeses', price: 1160, unit: 'kg', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 6, name: 'Free-Range Chicken Breast', category: 'meat', vendor: 'Valley Poultry', price: 552, unit: 'kg', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 7, name: 'Prime Beef Tenderloin', category: 'meat', vendor: 'Premium Meats', price: 1920, unit: 'kg', img: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 8, name: 'Atlantic Salmon Filets', category: 'meat', vendor: 'Oceanic Catch Co.', price: 1480, unit: 'kg', img: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 9, name: 'Jasmine Rice', category: 'pantry', vendor: 'Sysco Wholesale', price: 2560, unit: '25kg bag', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 10, name: 'Extra Virgin Olive Oil', category: 'pantry', vendor: 'Mediterranean Imports', price: 3600, unit: 'lit', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 11, name: 'All-Purpose Flour', category: 'pantry', vendor: 'Sysco Wholesale', price: 1440, unit: '25kg bag', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 12, name: 'Large Brown Eggs', category: 'dairy', vendor: 'Valley Poultry', price: 3040, unit: 'case (15 dz)', img: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=300&h=300' }
];

// App State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const categoryFilters = document.getElementById('categoryFilters');
const orderItemsContainer = document.getElementById('orderItemsContainer');
const subtotalValue = document.getElementById('subtotalValue');
const deliveryValue = document.getElementById('deliveryValue');
const totalValue = document.getElementById('totalValue');
const clearOrderBtn = document.getElementById('clearOrderBtn');
const submitRequisitionBtn = document.getElementById('submitRequisitionBtn');
const toastNotification = document.getElementById('toastNotification');
const toastCloseBtn = document.getElementById('toastCloseBtn');
const searchInput = document.getElementById('searchInput');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Set current date
    const dateOptions = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('en-US', dateOptions);
    }

    // Global listeners
    setupCalendarDropdown();
    setupMobileMenu();
    
    // Check if we are on the procurement page
    if (productGrid && categoryFilters) {
        setupEventListeners();
        renderProducts(products);
    }
});

// Calendar State
let currentCalendarDate = new Date();

// Setup Calendar Dropdown
function setupCalendarDropdown() {
    const calendarToggleBtn = document.getElementById('calendarToggleBtn');
    const calendarDropdown = document.getElementById('calendarDropdown');
    
    if (calendarToggleBtn && calendarDropdown) {
        calendarToggleBtn.addEventListener('click', (e) => {
            // Prevent event from bubbling up to document
            e.stopPropagation();
            calendarDropdown.classList.toggle('show');
            if (calendarDropdown.classList.contains('show')) {
                renderCalendar();
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!calendarToggleBtn.contains(e.target) && !calendarDropdown.contains(e.target)) {
                calendarDropdown.classList.remove('show');
            }
        });
        
        // Prevent closing when clicking inside the dropdown itself
        calendarDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Setup Month Navigation
        const prevBtn = document.getElementById('calendarPrevBtn');
        const nextBtn = document.getElementById('calendarNextBtn');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
                renderCalendar();
            });
            nextBtn.addEventListener('click', () => {
                currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
                renderCalendar();
            });
        }
        
        // Initial Render
        renderCalendar();
    }
}

function renderCalendar() {
    const calendarMonthYear = document.getElementById('calendarMonthYear');
    const calendarGrid = document.getElementById('calendarGrid');
    
    if (!calendarMonthYear || !calendarGrid) return;

    // Set Month Year text
    const opts = { month: 'long', year: 'numeric' };
    calendarMonthYear.textContent = currentCalendarDate.toLocaleDateString('en-US', opts);

    calendarGrid.innerHTML = `
        <div class="calendar-day-header">Su</div>
        <div class="calendar-day-header">Mo</div>
        <div class="calendar-day-header">Tu</div>
        <div class="calendar-day-header">We</div>
        <div class="calendar-day-header">Th</div>
        <div class="calendar-day-header">Fr</div>
        <div class="calendar-day-header">Sa</div>
    `;

    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const today = new Date();
    
    // Empty slots for previous month
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'calendar-day empty-day';
        emptyDiv.style.visibility = 'hidden';
        calendarGrid.appendChild(emptyDiv);
    }
    
    // Days of current month
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        dayDiv.textContent = i;
        
        // Highlight current day
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayDiv.classList.add('active');
        }
        
        calendarGrid.appendChild(dayDiv);
    }
}

// Setup Mobile Menu
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (mobileMenuToggle && sidebar && sidebarOverlay) {
        mobileMenuToggle.addEventListener('click', () => {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('show');
        });

        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('show');
        });
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Category Filtering
    categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            // Filter products
            const category = e.target.getAttribute('data-filter');
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        }
    });

    // Search Filtering
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const activeCategory = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        
        let filtered = products.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.vendor.toLowerCase().includes(term)
        );

        if (activeCategory !== 'all') {
            filtered = filtered.filter(p => p.category === activeCategory);
        }

        renderProducts(filtered);
    });

    // Product Grid Clicks (Add to cart)
    productGrid.addEventListener('click', (e) => {
        const addBtn = e.target.closest('.add-btn');
        if (addBtn) {
            const id = parseInt(addBtn.getAttribute('data-id'));
            addToCart(id);
        }
    });

    // Cart Clicks (Remove, increase, decrease)
    orderItemsContainer.addEventListener('click', (e) => {
        const id = parseInt(e.target.closest('button')?.getAttribute('data-id'));
        if (!id) return;

        if (e.target.closest('.increase-qty')) {
            updateCartQty(id, 1);
        } else if (e.target.closest('.decrease-qty')) {
            updateCartQty(id, -1);
        } else if (e.target.closest('.remove-item')) {
            removeFromCart(id);
        }
    });

    clearOrderBtn.addEventListener('click', () => {
        if(confirm('Are you sure you want to clear the entire requisition?')) {
            cart = [];
            updateCartUI();
        }
    });

    submitRequisitionBtn.addEventListener('click', submitRequisition);
    toastCloseBtn.addEventListener('click', () => {
        toastNotification.classList.remove('show');
    });
}

// Render Products
function renderProducts(items) {
    productGrid.innerHTML = '';
    
    if (items.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-tertiary);">No products found matching your criteria.</p>';
        return;
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                <span class="product-tag">${product.category}</span>
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-details">
                <h4>${product.name}</h4>
                <div class="product-vendor">${product.vendor}</div>
                <div class="product-bottom">
                    <div>
                        <span class="price">₹${product.price.toFixed(2)}</span>
                        <span class="unit">/ ${product.unit}</span>
                    </div>
                    <button class="add-btn" data-id="${product.id}" title="Add to Requisition">
                        <ion-icon name="add-outline"></ion-icon>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Cart Mechanics
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCartUI();
}

function updateCartQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        removeFromCart(id);
    } else {
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    // 1. Render Items
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <ion-icon name="basket-outline"></ion-icon>
                </div>
                <p>No items added yet</p>
                <span>Select products from the catalog to build your daily request.</span>
            </div>
        `;
        submitRequisitionBtn.disabled = true;
    } else {
        orderItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toFixed(2)} / ${item.unit}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn decrease-qty" data-id="${item.id}">
                                <ion-icon name="remove-outline"></ion-icon>
                            </button>
                            <span class="qty-value">${item.qty}</span>
                            <button class="qty-btn increase-qty" data-id="${item.id}">
                                <ion-icon name="add-outline"></ion-icon>
                            </button>
                        </div>
                        <span class="item-total">₹${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            `;
            orderItemsContainer.appendChild(el);
        });
        submitRequisitionBtn.disabled = false;
    }

    // 2. Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const delivery = subtotal > 0 ? 2800.00 : 0; // Flat fee structure
    const total = subtotal + delivery;

    // 3. Update DOM Totals
    subtotalValue.textContent = `₹${subtotal.toFixed(2)}`;
    deliveryValue.textContent = `₹${delivery.toFixed(2)}`;
    totalValue.textContent = `₹${total.toFixed(2)}`;
}

// Submit
function submitRequisition() {
    if (cart.length === 0) return;

    // Simulate API Call
    submitRequisitionBtn.innerHTML = '<ion-icon name="sync-outline" class="spin"></ion-icon> Processing...';
    submitRequisitionBtn.disabled = true;

    // Spin animation CSS dynamic addition just for this UX
    if(!document.getElementById('spinStyle')) {
        const style = document.createElement('style');
        style.id = 'spinStyle';
        style.textContent = `
            @keyframes spin { 100% { transform: rotate(360deg); } }
            .spin { animation: spin 1s linear infinite; }
        `;
        document.head.appendChild(style);
    }

    // Determine primary vendor (most items)
    const vendorCounts = {};
    let totalItems = 0;
    cart.forEach(item => {
        vendorCounts[item.vendor] = (vendorCounts[item.vendor] || 0) + item.qty;
        totalItems += item.qty;
    });
    
    let primaryVendor = '';
    let maxCount = 0;
    for (const [vendor, count] of Object.entries(vendorCounts)) {
        if (count > maxCount) {
            maxCount = count;
            primaryVendor = vendor;
        }
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const delivery = subtotal > 0 ? 2800.00 : 0;
    const total = subtotal + delivery;

    setTimeout(() => {
        // Add Record to Table
        const reqTableBody = document.querySelector('.data-table tbody');
        if (reqTableBody) {
            // Find highest REQ ID
            let highestReqId = 8492; // Default starting point if table is empty
            const idCells = reqTableBody.querySelectorAll('tr td:first-child strong');
            idCells.forEach(cell => {
                const idText = cell.textContent;
                const match = idText.match(/REQ-(\d+)/);
                if (match) {
                    const idNum = parseInt(match[1]);
                    if (idNum > highestReqId) {
                        highestReqId = idNum;
                    }
                }
            });

            const newReqId = `REQ-${highestReqId + 1}`;
            
            // Format time
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12; // the hour '0' should be '12'
            const timeString = `Today, ${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;

            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><strong>${newReqId}</strong></td>
                <td>${timeString}</td>
                <td>${primaryVendor}</td>
                <td>${totalItems}</td>
                <td>₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td><span class="status-pill pending">Pending Approval</span></td>
                <td>
                    <div class="action-dropdown-container">
                        <button class="action-btn req-action-toggle"><ion-icon name="ellipsis-horizontal"></ion-icon></button>
                        <div class="action-dropdown" style="right: 50%; top: 100%; min-width: 130px;">
                            <button class="dropdown-item" data-status="pending">Pending</button>
                            <button class="dropdown-item" data-status="delivering">Delivering</button>
                            <button class="dropdown-item" data-status="completed">Completed</button>
                        </div>
                    </div>
                </td>
            `;

            // Insert at top of table
            reqTableBody.insertBefore(newRow, reqTableBody.firstChild);
        }

        // Clear Cart
        cart = [];
        updateCartUI();

        // Reset Btn
        submitRequisitionBtn.innerHTML = 'Submit Requisition <ion-icon name="arrow-forward-outline"></ion-icon>';

        // Show toast
        toastNotification.classList.add('show');
        setTimeout(() => {
            toastNotification.classList.remove('show');
        }, 5000);
        
    }, 1200);
}

// Recent Requisition Action Dropdowns Logic
document.addEventListener('DOMContentLoaded', () => {
    // Dropdown toggling
    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('.req-action-toggle');
        
        // Close all dropdowns if click is outside or on a toggle
        if (!e.target.closest('.action-dropdown') || toggleBtn) {
            document.querySelectorAll('.action-dropdown.show').forEach(dropdown => {
                if (!toggleBtn || dropdown !== toggleBtn.nextElementSibling) {
                    dropdown.classList.remove('show');
                }
            });
        }

        // Toggle current dropdown
        if (toggleBtn) {
            const dropdown = toggleBtn.nextElementSibling;
            if (dropdown && dropdown.classList.contains('action-dropdown')) {
                dropdown.classList.toggle('show');
            }
        }
    });

    // Update status based on selection
    const reqTableBody = document.querySelector('.data-table tbody');
    if (reqTableBody) {
        reqTableBody.addEventListener('click', (e) => {
            const dropdownItem = e.target.closest('.dropdown-item');
            if (dropdownItem) {
                const newStatus = dropdownItem.getAttribute('data-status');
                const row = dropdownItem.closest('tr');
                const statusPill = row.querySelector('.status-pill');
                
                if (statusPill) {
                    // Remove all existing status classes
                    statusPill.classList.remove('pending', 'delivering', 'completed');
                    
                    // Add new class and update text
                    statusPill.classList.add(newStatus);
                    
                    if (newStatus === 'pending') {
                        statusPill.textContent = 'Pending Approval';
                    } else if (newStatus === 'delivering') {
                        statusPill.textContent = 'Delivering';
                    } else if (newStatus === 'completed') {
                        statusPill.textContent = 'Completed';
                    }
                }
                
                // Close the dropdown explicitly
                const dropdown = dropdownItem.closest('.action-dropdown');
                if (dropdown) {
                    dropdown.classList.remove('show');
                }
            }
        });
    }
});
