document.addEventListener("DOMContentLoaded", function() {
    AOS.init({
        duration: 1000,
        once: true // Animate only once
    });

    const filterButtons = document.querySelectorAll('[data-filter]');
    const photoItems = document.querySelectorAll('.photo-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            photoItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Hide all photos initially
                item.style.display = 'none';

                // Check if the item matches the filter or if the filter is "all"
                if (filterValue === 'all' || filterValue === category) {
                    item.style.display = 'block';
                    // Re-run AOS to animate the newly displayed items
                    AOS.refreshHard();
                }
            });
        });
    });
});