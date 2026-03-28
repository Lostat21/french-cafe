// ========== Mobile Menu Toggle ==========
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      const icon = toggle.querySelector('svg');
      if (menu.classList.contains('open')) {
        icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
      } else {
        icon.innerHTML = '<line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line>';
      }
    });
  }

  // ========== Set Active Nav Link ==========
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ========== Scroll Animations ==========
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease-out ${el.dataset.delay || '0s'}, transform 0.6s ease-out ${el.dataset.delay || '0s'}`;
    observer.observe(el);
  });

  // ========== Menu Tabs ==========
  initMenuTabs();

  // ========== Reservation Form ==========
  initReservationForm();

  // ========== Contact Form ==========
  initContactForm();
});

// ========== Toast ==========
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== Menu Data ==========
const menuCategories = [
  {
    id: "breakfast",
    name: "Breakfast",
    description: "Start your morning the French way",
    items: [
      { name: "Croissant au Beurre", description: "Freshly baked butter croissant served with house-made jam", price: "£4.50" },
      { name: "Pain au Chocolat", description: "Flaky pastry filled with rich dark chocolate", price: "£4.95" },
      { name: "Oeufs Bénédicte", description: "Poached eggs on toasted brioche with hollandaise sauce and smoked salmon", price: "£12.50", tag: "Popular" },
      { name: "Tartine à l'Avocat", description: "Sourdough toast topped with avocado, poached egg, and chilli flakes", price: "£10.95" },
      { name: "Granola Maison", description: "House-made granola with Greek yoghurt, honey, and seasonal berries", price: "£8.50" },
      { name: "Crêpe Classique", description: "Thin French pancake with lemon and sugar or Nutella", price: "£7.95" },
    ],
  },
  {
    id: "brunch",
    name: "Brunch",
    description: "Weekend favourites served until 3pm",
    items: [
      { name: "Croque Madame", description: "Grilled ham and Gruyère sandwich topped with béchamel and a fried egg", price: "£13.50", tag: "Chef's Pick" },
      { name: "Quiche Lorraine", description: "Classic quiche with smoked bacon, cream, and Gruyère, served with mixed salad", price: "£11.95" },
      { name: "Salade Niçoise", description: "Tuna, boiled egg, olives, green beans, and anchovy vinaigrette", price: "£13.95" },
      { name: "Omelette aux Fines Herbes", description: "Three-egg omelette with chives, tarragon, parsley, and chervil", price: "£11.50" },
      { name: "French Toast Brûlée", description: "Caramelised brioche French toast with crème fraîche and maple syrup", price: "£12.50", tag: "Popular" },
    ],
  },
  {
    id: "lunch",
    name: "Lunch",
    description: "Hearty midday classics",
    items: [
      { name: "Soupe à l'Oignon", description: "Traditional French onion soup gratinéed with Comté cheese", price: "£9.50" },
      { name: "Steak Frites", description: "Pan-seared bavette steak with hand-cut frites and béarnaise sauce", price: "£22.50", tag: "Signature" },
      { name: "Poulet Rôti", description: "Roasted half chicken with Dijon mustard, roasted vegetables, and jus", price: "£18.95" },
      { name: "Moules Marinières", description: "Mussels steamed in white wine, garlic, shallots, and cream", price: "£16.50" },
      { name: "Confit de Canard", description: "Duck leg confit with lentils du Puy and a red wine reduction", price: "£19.95" },
      { name: "Ratatouille Provençale", description: "Slow-roasted Mediterranean vegetables with herbed couscous", price: "£14.50" },
    ],
  },
  {
    id: "dessert",
    name: "Dessert",
    description: "Sweet endings to your meal",
    items: [
      { name: "Crème Brûlée", description: "Classic vanilla custard with a caramelised sugar crust", price: "£8.50", tag: "Popular" },
      { name: "Tarte Tatin", description: "Upside-down caramelised apple tart with crème fraîche", price: "£9.50" },
      { name: "Mousse au Chocolat", description: "Rich dark chocolate mousse with whipped cream", price: "£8.95" },
      { name: "Profiteroles", description: "Choux pastry puffs filled with vanilla ice cream and drizzled with warm chocolate", price: "£9.95" },
      { name: "Île Flottante", description: "Poached meringue floating on crème anglaise with caramel threads", price: "£8.50" },
      { name: "Macaron Selection", description: "Assorted house-made macarons — pistachio, raspberry, vanilla, and salted caramel", price: "£7.95" },
    ],
  },
];

function initMenuTabs() {
  const tabsContainer = document.querySelector('.menu-tabs');
  const itemsContainer = document.getElementById('menu-items');
  const descEl = document.getElementById('menu-category-desc');

  if (!tabsContainer || !itemsContainer) return;

  function renderCategory(categoryId) {
    const cat = menuCategories.find(c => c.id === categoryId);
    if (!cat) return;

    // Update tabs
    tabsContainer.querySelectorAll('.menu-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.category === categoryId);
    });

    // Update description
    if (descEl) descEl.textContent = `— ${cat.description} —`;

    // Render items
    itemsContainer.innerHTML = cat.items.map(item => `
      <div class="menu-item">
        <div class="menu-item-info">
          <div class="menu-item-name">
            <h3>${item.name}</h3>
            ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ''}
          </div>
          <p>${item.description}</p>
        </div>
        <span class="menu-item-price">${item.price}</span>
      </div>
    `).join('');
  }

  tabsContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.menu-tab');
    if (tab) renderCategory(tab.dataset.category);
  });

  // Initial render
  renderCategory('breakfast');
}

function initReservationForm() {
  const form = document.getElementById('reservation-form');
  const formSection = document.getElementById('reservation-form-section');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Reservation request sent! We\'ll confirm via email shortly.');
    formSection.innerHTML = `
      <div class="success-message">
        <div class="emoji">🎉</div>
        <h3>Thank You!</h3>
        <p>Your reservation request has been received. We'll confirm your booking via email shortly.</p>
        <button class="btn btn-gold" onclick="location.reload()">Make Another Reservation</button>
      </div>
    `;
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! We\'ll get back to you soon.');
    form.reset();
  });
}
