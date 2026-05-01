// Initialize Lucide Icons
        lucide.createIcons();

        // Sidebar Elements
        const mainSidebar = document.getElementById('main-sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const openSidebarBtn = document.getElementById('open-sidebar');
        const closeSidebarBtn = document.getElementById('close-sidebar');

        // Sidebar Functions
        const openSidebar = () => {
            mainSidebar.classList.remove('-translate-x-full');
            sidebarOverlay.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
        };

        const closeSidebar = () => {
            mainSidebar.classList.add('-translate-x-full');
            sidebarOverlay.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        };

        openSidebarBtn.addEventListener('click', openSidebar);
        closeSidebarBtn.addEventListener('click', closeSidebar);
        sidebarOverlay.addEventListener('click', closeSidebar);

        // Toggle Categories logic
        const toggleBtn = document.getElementById('toggle-categories');
        const extraCategories = document.querySelectorAll('.extra-category');
        const toggleText = document.getElementById('toggle-text');
        const toggleSubtext = document.getElementById('toggle-subtext');
        const toggleDots = document.getElementById('toggle-dots');
        const toggleIcon = document.getElementById('toggle-icon');

        let isExpanded = false;

        toggleBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;
            extraCategories.forEach(cat => {
                if (isExpanded) {
                    cat.classList.remove('hidden');
                    cat.classList.add('flex');
                } else {
                    cat.classList.add('hidden');
                    cat.classList.remove('flex');
                }
            });

            if (isExpanded) {
                toggleText.innerText = 'Show Less';
                toggleSubtext.innerText = 'Hide extra';
                toggleDots.classList.add('hidden');
                toggleIcon.classList.remove('hidden');
            } else {
                toggleText.innerText = 'More Services';
                toggleSubtext.innerText = 'View all';
                toggleDots.classList.remove('hidden');
                toggleIcon.classList.add('hidden');
            }
        });

        // Live Search Logic
        const desktopSearch = document.getElementById('desktop-search');
        const mobileSearch = document.getElementById('mobile-search');
        const categoryCards = document.querySelectorAll('.category-card');
        const categoriesGrid = document.getElementById('categories-grid');

        // Add click listener to route to booking page
        categoryCards.forEach(card => {
            if (card.id !== 'toggle-categories') {
                card.addEventListener('click', () => {
                    const title = card.querySelector('h3').innerText;
                    window.location.href = `booking.html?category=${encodeURIComponent(title)}`;
                });
            }
        });

        // Create and append a "No Results" message if it doesn't exist
        const noResultsDiv = document.createElement('div');
        noResultsDiv.id = 'no-results';
        noResultsDiv.className = 'hidden col-span-full py-10 text-center flex flex-col items-center justify-center text-slate-400';
        noResultsDiv.innerHTML = `
            <i data-lucide="search-x" class="w-12 h-12 mb-2 opacity-20"></i>
            <p class="font-medium text-slate-500">No services found matching your search</p>
            <p class="text-xs">Try searching for "plumbing", "cleaning", or "electrical"</p>
        `;
        categoriesGrid.appendChild(noResultsDiv);
        lucide.createIcons();

        function filterServices(query) {
            const searchTerm = query.toLowerCase().trim();
            let visibleCount = 0;
            
            categoryCards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                
                if (searchTerm === '') {
                    // Reset to default view (honoring expansion state)
                    card.style.display = 'flex';
                    if (card.classList.contains('extra-category') && !isExpanded) {
                        card.style.display = 'none';
                    }
                    if (card.id === 'toggle-categories') {
                        card.style.display = 'flex';
                    }
                    visibleCount++;
                } else {
                    // Search state
                    if (card.id === 'toggle-categories') {
                        card.style.display = 'none'; // Hide "More" button during search
                    } else if (title.includes(searchTerm)) {
                        card.style.display = 'flex';
                        visibleCount++;
                    } else {
                        card.style.display = 'none';
                    }
                }
            });

            // Show/Hide "No Results" message
            const noResults = document.getElementById('no-results');
            if (visibleCount === 0) {
                noResults.classList.remove('hidden');
                noResults.classList.add('flex');
            } else {
                noResults.classList.add('hidden');
                noResults.classList.remove('flex');
            }
        }

        desktopSearch.addEventListener('input', (e) => filterServices(e.target.value));
        mobileSearch.addEventListener('input', (e) => filterServices(e.target.value));