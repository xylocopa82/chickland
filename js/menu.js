document.addEventListener('DOMContentLoaded', () => {
    // Menu Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuSections = document.querySelectorAll('.menu-category-section');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuSections.forEach(section => {
                if (filterValue === 'all' || section.id === filterValue) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });

    // Menu Search
    const searchInput = document.getElementById('menu-search');
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const menuCards = document.querySelectorAll('.menu-card');

            menuCards.forEach(card => {
                const title = card.querySelector('.menu-title span:first-child').textContent.toLowerCase();
                const desc = card.querySelector('.menu-desc').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // WhatsApp Order Generator
    const orderBtns = document.querySelectorAll('.order-btn');
    
    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.menu-card');
            const itemName = card.querySelector('.menu-title span:first-child').textContent;
            const itemPrice = card.querySelector('.menu-price').textContent;
            
            const message = `Hello Chick Land, I would like to order: %0A%0A- ${itemName} (${itemPrice}) %0A%0APlease confirm availability. Thank you.`;
            const phone = "919656770644"; 
            
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        });
    });
});
