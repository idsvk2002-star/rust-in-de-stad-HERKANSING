document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const menuLinks = document.querySelectorAll('.mobile-nav-links a');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        
        // Transform hamburger to X
        const spans = menuToggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });

    // Close mobile menu on link click
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });

    // 3. Reveal on Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 5. Booking Form logic moved to checkout simulation at the bottom of the file

    // 6. Route Modal Logic
    const routeWrappers = document.querySelectorAll('.route-img-wrapper');
    const modal = document.getElementById('route-modal');
    if (modal) {
        const closeBtn = document.querySelector('.close-modal');
        const modalImg = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalDesc = document.getElementById('modal-desc');
        const modalMap = document.getElementById('modal-map-iframe');
        const modalExtraImg = document.getElementById('modal-extra-img');

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; 
            setTimeout(() => { 
                modalMap.src = ''; 
                if (modalExtraImg) {
                    modalExtraImg.src = '';
                    modalExtraImg.style.display = 'none';
                }
            }, 400); // clear after transition
        };

        routeWrappers.forEach(wrapper => {
            // Ignore route timeline items, they are handled by the interactive map now
            if (wrapper.closest('.route-timeline')) {
                return;
            }

            wrapper.addEventListener('click', () => {
                modalImg.src = wrapper.dataset.img;
                modalTitle.textContent = wrapper.dataset.title;
                modalDesc.textContent = wrapper.dataset.desc;
                
                if (wrapper.dataset.map && wrapper.dataset.map !== "") {
                    modalMap.src = wrapper.dataset.map;
                    modalMap.parentElement.style.display = 'block';
                } else {
                    modalMap.src = '';
                    modalMap.parentElement.style.display = 'none';
                }

                if (modalExtraImg) {
                    if (wrapper.dataset.extraImg && wrapper.dataset.extraImg !== "") {
                        modalExtraImg.src = wrapper.dataset.extraImg;
                        modalExtraImg.style.display = 'block';
                    } else {
                        modalExtraImg.src = '';
                        modalExtraImg.style.display = 'none';
                    }
                }
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; 
            });
            
            wrapper.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    wrapper.click();
                }
            });
        });

        closeBtn.addEventListener('click', closeModal);

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // 7. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
    const htmlEl = document.documentElement;

    const toggleTheme = () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', newTheme);
        const icon = newTheme === 'dark' ? '☀️' : '🌓';
        const label = newTheme === 'dark' ? '☀️ Dagmodus' : '🌓 Nachtmodus';
        
        if (themeToggleBtn) themeToggleBtn.textContent = icon;
        if (themeToggleMobileBtn) themeToggleMobileBtn.textContent = label;
    };

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (themeToggleMobileBtn) themeToggleMobileBtn.addEventListener('click', toggleTheme);
    
    // 8. Checkout Simulation
    const bookingForm = document.getElementById('booking-form');
    const checkoutModal = document.getElementById('checkout-modal');
    
    if (bookingForm && checkoutModal) {
        const loadingState = document.getElementById('checkout-loading');
        const successState = document.getElementById('checkout-success');
        const successEmail = document.getElementById('success-email');
        const closeCheckout = document.getElementById('close-checkout');

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email').value;
            successEmail.textContent = emailInput;
            
            // Show modal loading state
            checkoutModal.classList.add('active');
            loadingState.style.display = 'flex';
            setTimeout(() => { loadingState.classList.add('active'); }, 50);
            
            successState.classList.remove('active');
            successState.style.display = 'none';
            document.body.style.overflow = 'hidden';
            
            // Simulate iDeal delay
            setTimeout(() => {
                loadingState.classList.remove('active');
                setTimeout(() => {
                    loadingState.style.display = 'none';
                    successState.style.display = 'flex';
                    setTimeout(() => { successState.classList.add('active'); }, 50);
                }, 400);
            }, 2500);
        });

        closeCheckout.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            bookingForm.reset();
        });
    }

    // 8b. B2B Booking Form Simulation (boeken.html)
    const b2bBookingForm = document.getElementById('b2b-booking-form');
    if (b2bBookingForm) {
        const participantInput = document.getElementById('participantCount');
        const displayParticipants = document.getElementById('display-participants');
        const displayTotal = document.getElementById('display-total');
        
        // Dynamic price calculation
        if (participantInput && displayParticipants && displayTotal) {
            participantInput.addEventListener('input', (e) => {
                const count = parseInt(e.target.value) || 0;
                displayParticipants.textContent = `${count} deelnemers`;
                const total = count * 25;
                displayTotal.textContent = `€ ${total.toFixed(2).replace('.', ',')}`;
            });
        }
        
        // Form submission simulation
        b2bBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formContainer = document.getElementById('booking-form-container');
            const loadingState = document.getElementById('booking-loading');
            const successState = document.getElementById('booking-success');
            
            // Hide form, show loading
            gsap.to(formContainer, { opacity: 0, height: 0, duration: 0.3, onComplete: () => {
                formContainer.style.display = 'none';
                loadingState.style.display = 'block';
                gsap.fromTo(loadingState, { opacity: 0 }, { opacity: 1, duration: 0.3 });
                
                // Simulate delay
                setTimeout(() => {
                    gsap.to(loadingState, { opacity: 0, duration: 0.3, onComplete: () => {
                        loadingState.style.display = 'none';
                        successState.style.display = 'block';
                        gsap.fromTo(successState, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
                    }});
                }, 2000);
            }});
        });
    }

    // 9. Interactive Route Map (MapLibre + GSAP)
    const mapElement = document.getElementById('route-map');
    if (mapElement && typeof maplibregl !== 'undefined') {
        const WAYPOINTS = [
            { id: 1, name: "Rokin", type: "Startpunt", desc: "Het drukke beginpunt waar we de hectiek van de stad achter ons laten en ons richten op de rust van het water.", coords: [4.8926, 52.3704], img: "assets/images/rokin-metro.png" },
            { id: 2, name: "Begijnhof", type: "Historie", desc: "Een stil, historisch hofje midden in de stad waar al eeuwenlang absolute stilte wordt bewaard.", coords: [4.8900, 52.3687], img: "assets/images/begijnhof.png" },
            { id: 3, name: "Hartenstraat", type: "Architectuur", desc: "Karakteristieke straat waar we details in de architectuur leren zien die je normaal voorbijloopt.", coords: [4.8856, 52.3718], img: "assets/images/hartenstraat.png" },
            { id: 4, name: "Runstraat", type: "Sfeer", desc: "Een levendige straat vol sfeer en inspirerende etalages, waar we de zintuigen prikkelen.", coords: [4.8853, 52.3698], img: "assets/images/hartenstraat.png" },
            { id: 5, name: "Leliegracht", type: "Natuur", desc: "Een uiterst kalme gracht waar water en de groei van de stad op harmonieuze wijze samenkomen.", coords: [4.8851, 52.3746], img: "assets/images/leliegracht.png" },
            { id: 6, name: "Westerkerk", type: "Overzicht", desc: "Een symbool van Amsterdam dat rust en ruimtelijk overzicht biedt over de Jordaan.", coords: [4.8842, 52.3744], img: "assets/images/westerkerk.png" },
            { id: 7, name: "Café ’t Papeneiland", type: "Koffiepauze", desc: "Een warme koffiepauze in een klassieke, lokale bruine kroeg die geborgenheid biedt.", coords: [4.8863, 52.3789], img: "assets/images/papeneiland.png" },
            { id: 8, name: "Haarlemmerstraat", type: "Sfeer", desc: "Een dynamische maar plezierige mix van lokaal leven richting ons laatste groene stop.", coords: [4.8893, 52.3812], img: "assets/images/haarlemmerstraat.png" },
            { id: 9, name: "Westerpark", type: "Mindfulness", desc: "Het ruime, groene eindpunt. Hier sluiten we af met een mindfulness oefening.", coords: [4.8722, 52.3862], img: "assets/images/westerpark.png" }
        ];

        const map = new maplibregl.Map({
            container: 'route-map',
            style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
            center: [4.888, 52.376],
            zoom: 13.5,
            pitch: 45,
            attributionControl: false,
            scrollZoom: false
        });

        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

        const infoCard = document.getElementById('map-info-card');
        const closeBtn = document.getElementById('close-map-card');
        let activeMarkerEl = null;

        map.on('load', () => {
            // Add 3D buildings
            map.addLayer({
                'id': '3d-buildings',
                'source': 'carto',
                'source-layer': 'building',
                'filter': ['==', 'extrude', 'true'],
                'type': 'fill-extrusion',
                'minzoom': 15,
                'paint': {
                    'fill-extrusion-color': '#FAF9F6',
                    'fill-extrusion-height': ['get', 'height'],
                    'fill-extrusion-base': ['get', 'min_height'],
                    'fill-extrusion-opacity': 0.6
                }
            });

            // Draw Route Line
            const coords = WAYPOINTS.map(w => w.coords);
            map.addSource('route', {
                'type': 'geojson',
                'data': {
                    'type': 'Feature',
                    'properties': {},
                    'geometry': {
                        'type': 'LineString',
                        'coordinates': coords
                    }
                }
            });
            
            map.addLayer({
                'id': 'route-line',
                'type': 'line',
                'source': 'route',
                'layout': {
                    'line-join': 'round',
                    'line-cap': 'round'
                },
                'paint': {
                    'line-color': '#2C3E2E',
                    'line-width': 4,
                    'line-dasharray': [2, 2]
                }
            });

            const mapMarkers = [];

            // Add Markers
            WAYPOINTS.forEach((loc, i) => {
                const container = document.createElement('div');
                container.style.cursor = 'pointer';

                const el = document.createElement('div');
                el.className = `custom-map-marker`;
                el.innerHTML = `<span>${i + 1}</span>`;
                el.style.backgroundColor = '#2C3E2E';
                el.style.color = '#FAF9F6';
                el.style.border = '2px solid #FAF9F6';
                el.style.borderRadius = '50%';
                el.style.width = '28px';
                el.style.height = '28px';
                el.style.display = 'flex';
                el.style.alignItems = 'center';
                el.style.justifyContent = 'center';
                el.style.fontWeight = 'bold';
                el.style.fontSize = '12px';
                el.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
                el.style.transition = 'all 0.3s ease';
                el.style.fontFamily = "'Outfit', sans-serif";

                container.appendChild(el);

                container.onmouseenter = () => { if (activeMarkerEl !== el) el.style.transform = 'scale(1.2)'; };
                container.onmouseleave = () => { if (activeMarkerEl !== el) el.style.transform = 'scale(1)'; };

                container.addEventListener('click', () => {
                    if (activeMarkerEl) {
                        activeMarkerEl.style.backgroundColor = '#2C3E2E';
                        activeMarkerEl.style.transform = 'scale(1)';
                    }
                    activeMarkerEl = el;
                    el.style.backgroundColor = '#6F8F72';
                    el.style.transform = 'scale(1.2)';

                    document.getElementById('map-card-img').src = loc.img;
                    document.getElementById('map-card-type').textContent = loc.type;
                    document.getElementById('map-card-title').textContent = `${loc.id}. ${loc.name}`;
                    document.getElementById('map-card-desc').textContent = loc.desc;

                    infoCard.style.display = 'flex';
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(infoCard,
                            { y: 30, opacity: 0, scale: 0.95 },
                            { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.2)" }
                        );
                    }

                    map.flyTo({
                        center: loc.coords,
                        zoom: 16,
                        pitch: 55,
                        speed: 1.2
                    });

                    // Sync with timeline
                    const allTimelineCards = document.querySelectorAll('.route-timeline .timeline-content');
                    allTimelineCards.forEach(card => card.style.boxShadow = 'var(--shadow-soft)'); // reset
                    
                    if (allTimelineCards[i]) {
                        allTimelineCards[i].style.boxShadow = '0 0 0 3px #6F8F72';
                    }
                });

                new maplibregl.Marker({ element: container })
                    .setLngLat(loc.coords)
                    .addTo(map);

                // Add to array for external triggering (we click the container)
                mapMarkers.push({ el: container, loc: loc });
            });

            // Connect Timeline to Map (Redirect to map.html)
            const timelineItems = document.querySelectorAll('.route-timeline .timeline-content');
            timelineItems.forEach((item, index) => {
                item.addEventListener('click', () => {
                    window.location.href = `map.html?location=${index + 1}`;
                });
                
                item.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        item.click();
                    }
                });
            });
        });

        closeBtn.addEventListener('click', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(infoCard, {
                    y: 20, opacity: 0, duration: 0.3, ease: "power2.in",
                    onComplete: () => { infoCard.style.display = 'none'; }
                });
            } else {
                infoCard.style.display = 'none';
            }
            if (activeMarkerEl) {
                activeMarkerEl.style.backgroundColor = '#2C3E2E';
                activeMarkerEl.style.transform = 'scale(1)';
                activeMarkerEl = null;
            }
            map.flyTo({ zoom: 13.5, pitch: 45 });
        });
    }

});
