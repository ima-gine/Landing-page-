
        // Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const sideMenu = document.querySelector('.side-menu');
       
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            sideMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const menuLinks = document.querySelectorAll('.side-menu a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                sideMenu.classList.remove('active');
            });
        });

        // Feature cards animation on scroll
        const featureCards = document.querySelectorAll('.feature-card');
       
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
       
        featureCards.forEach(card => {
            observer.observe(card);
        });

        // Add delay to each feature card
        featureCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.2}s`;
        });
