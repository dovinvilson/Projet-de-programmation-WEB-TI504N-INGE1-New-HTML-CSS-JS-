document.addEventListener('DOMContentLoaded', () => {
    const sliderWrapper = document.getElementById('imageSlider');
    const slides = document.querySelectorAll('.slide');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    const dotsContainer = document.getElementById('sliderDots');

    let currentIndex = 0;

    // ===================================
    // 1. Initialisation : Création des points de navigation
    // ===================================
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');


    // ===================================
    // 2. Fonctions de Navigation
    // ===================================

    function updateSlides() {
        // Cache toutes les slides et enlève la classe active des points
        slides.forEach(slide => slide.classList.remove('active-slide'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Affiche la slide courante et active le point correspondant
        slides[currentIndex].classList.add('active-slide');
        dots[currentIndex].classList.add('active');
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlides();
        
        // Réinitialise l'intervalle lors d'une interaction manuelle
        resetInterval(); 
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlides();
    }


    // ===================================
    // 3. Gestion des Événements
    // ===================================

    prevButton.addEventListener('click', prevSlide);
    nextButton.addEventListener('click', nextSlide);


    // ===================================
    // 4. Défilement Automatique (Intervalle de 5 secondes)
    // ===================================

    let slideInterval = setInterval(nextSlide, 5000); // 5000 millisecondes = 5 secondes

    // Fonction pour réinitialiser le timer
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // Initialisation
    updateSlides();
});


/**
 * PROJET : T1504N-INGE1-New
 * AUTEURS : Tchoffo, Mathivanan, Meriem
 * DESCRIPTION : Gestion dynamique de l'annuaire JSON et interactivité du formulaire
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CHARGEMENT DYNAMIQUE DU JSON ---
    const servicesGrid = document.getElementById('liste-services-dynamique');

    if (servicesGrid) {
        // Simulation d'un délai pour montrer le sérieux (UX)
        servicesGrid.innerHTML = '<p class="status">Chargement des données sécurisées...</p>';

        fetch('../media/json/data.json')
            .then(response => {
                if (!response.ok) throw new Error('Erreur réseau lors du chargement du JSON');
                return response.json();
            })
            .then(data => {
                // On vide le message de chargement
                servicesGrid.innerHTML = '';

                // On boucle sur les 10 services du JSON
                data.services.forEach(service => {
                    const card = document.createElement('article');
                    card.className = 'service-card-dynamique';
                    
                    card.innerHTML = `
                        <div class="service-icon">🏢</div>
                        <div class="service-body">
                            <h3>${service.nom}</h3>
                            <p><strong>Localisation:</strong> ${service.bureau}</p>
                            <p><strong>Contact:</strong> <a href="mailto:${service.email}">${service.email}</a></p>
                            <p class="service-tel">📞 ${service.tel}</p>
                        </div>
                    `;
                    servicesGrid.appendChild(card);
                });
            })
            .catch(error => {
                console.error('Erreur:', error);
                servicesGrid.innerHTML = `<p class="error">Impossible de charger l'annuaire. Veuillez contacter l'administration.</p>`;
            });
    }

    // --- 2. GESTION DU FORMULAIRE ET REDIRECTION ---
    const contactForm = document.getElementById('contact-multiservice');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Empêche le rechargement de la page

            // Récupération des valeurs
            const nom = document.getElementById('nom-complet').value;
            const serviceSelected = document.getElementById('select-service').value;
            const email = document.getElementById('email-pro').value;

            // Simulation d'envoi professionnel
            const btn = contactForm.querySelector('.btn-envoyer');
            btn.textContent = "Transmission en cours...";
            btn.disabled = true;

            setTimeout(() => {
                alert(`Merci ${nom}. Votre message a été transmis avec succès au ${serviceSelected.toUpperCase()}. \nUn accusé de réception a été envoyé à ${email}.`);
                
                // Réinitialisation
                contactForm.reset();
                btn.textContent = "Envoyer la demande au service";
                btn.disabled = false;
            }, 1500);
        });
    }
});