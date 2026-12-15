document.addEventListener('DOMContentLoaded', () => {
    // 0. Barra de progreso de scroll + estado del header
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    const siteHeader = document.getElementById('siteHeader');

    const updateScrollUI = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollProgressBar && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            scrollProgressBar.style.width = `${pct}%`;
        }
        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollTop > 40);
        }
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // 0.5 Menú móvil
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        mainNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 1. Control del Carrusel (Slide) de fondo en la Sección Hero
    const heroSlides = document.querySelectorAll('.hero-bg-slide');
    let currentHeroSlide = 0;

    if (heroSlides.length > 0) {
        setInterval(() => {
            heroSlides[currentHeroSlide].classList.remove('active');
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            heroSlides[currentHeroSlide].classList.add('active');
        }, 4500);
    }

    // 2. Control de salida del Intro Loader (Pantalla de carga inicial)
    const introLoader = document.getElementById('introLoader');
    const skipIntroBtn = document.getElementById('skipIntroBtn');
    const closeIntro = () => {
        if (introLoader) {
            introLoader.classList.add('fade-out');
        }
    };

    if (introLoader) {
        const introTimer = setTimeout(closeIntro, 2500);
        if (skipIntroBtn) {
            skipIntroBtn.addEventListener('click', () => {
                clearTimeout(introTimer);
                closeIntro();
            });
        }
    }

    // 2.5 Carruseles escalonados en tarjetas "¿Qué necesitas proteger?"
    document.querySelectorAll('.app-card').forEach((card) => {
        const slides = card.querySelectorAll('.app-slide');
        const dots = card.querySelectorAll('.app-slide-dots .dot');
        if (slides.length <= 1) return;

        let idx = 0;
        let paused = false;
        const delay = Number(card.dataset.carouselDelay) || 0;

        card.addEventListener('mouseenter', () => { paused = true; });
        card.addEventListener('mouseleave', () => { paused = false; });

        const nextSlide = () => {
            if (paused) return;
            slides[idx].classList.remove('active');
            if (dots[idx]) dots[idx].classList.remove('active');

            idx = (idx + 1) % slides.length;

            slides[idx].classList.add('active');
            if (dots[idx]) dots[idx].classList.add('active');
        };

        setTimeout(() => {
            setInterval(nextSlide, 3600);
        }, delay);
    });

    // 3. Comparador Técnico CNC (Slider + Tabs + Telemetría + Shadow-Board)
    const compSection = document.getElementById('comparador');
    const sliderRange = document.getElementById('sliderRange');
    const compBeforeImg = document.getElementById('compBeforeImg');
    const compAfterImg = document.getElementById('compAfterImg');
    const compDivider = document.getElementById('comparisonDivider');
    const compTabs = document.querySelectorAll('.comp-tab');
    const sbButtons = document.querySelectorAll('.sb-color-btn');

    const telDensidad = document.getElementById('telDensidad');
    const telTolerancia = document.getElementById('telTolerancia');
    const telAcabado = document.getElementById('telAcabado');

    const compData = {
        camara: {
            before: 'img/comp-camara-antes.jpg',
            after: 'img/comp-camara-despues.jpg',
            densidad: '35 kg/m³',
            tolerancia: '±0.2 mm',
            acabado: 'Bicolor de alto contraste'
        },
        drones: {
            before: 'img/comp-drones-antes.jpg',
            after: 'img/comp-drones-despues.jpg',
            densidad: '30 kg/m³ Celda Cerrada',
            tolerancia: '±0.2 mm',
            acabado: 'Listo para despegue + LiPo'
        },
        industrial: {
            before: 'img/comp-industrial-antes.jpg',
            after: 'img/comp-industrial-despues.jpg',
            densidad: '45 kg/m³ Alta Densidad',
            tolerancia: '±0.2 mm',
            acabado: 'Shadow-Board anti-aceite'
        }
    };

    if (sliderRange && compBeforeImg && compDivider) {
        const updateSlider = (val) => {
            compBeforeImg.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
            compDivider.style.left = `${val}%`;
        };
        sliderRange.addEventListener('input', (e) => updateSlider(e.target.value));
        updateSlider(sliderRange.value);
    }

    compTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            compTabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const key = tab.dataset.comp;
            const data = compData[key];
            if (data) {
                if (compBeforeImg) compBeforeImg.src = data.before;
                if (compAfterImg) compAfterImg.src = data.after;
                if (telDensidad) telDensidad.textContent = data.densidad;
                if (telTolerancia) telTolerancia.textContent = data.tolerancia;
                if (telAcabado) telAcabado.textContent = data.acabado;
            }
        });
    });

    sbButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            sbButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const color = btn.dataset.color;
            if (compSection && color) {
                compSection.style.setProperty('--sb-accent', color);
            }
        });
    });

    // 3.5 Simulación interactiva: Dron volando hacia el Case CNC
    const droneStageCanvas = document.getElementById('droneStageCanvas');
    const replayDroneBtn = document.getElementById('replayDroneBtn');
    const droneStageStatus = document.getElementById('droneStageStatus');

    if (droneStageCanvas) {
        let statusTimers = [];

        const clearStatusTimers = () => {
            statusTimers.forEach((t) => clearTimeout(t));
            statusTimers = [];
        };

        const setStageStatus = (text) => {
            if (droneStageStatus) droneStageStatus.textContent = `ESTADO: ${text}`;
        };

        const playDroneSequence = () => {
            clearStatusTimers();
            droneStageCanvas.classList.remove('is-playing');
            void droneStageCanvas.offsetWidth;
            droneStageCanvas.classList.add('is-playing');

            setStageStatus('ABRIENDO CASE');
            statusTimers.push(setTimeout(() => setStageStatus('APROXIMACIÓN DE DRON'), 800));
            statusTimers.push(setTimeout(() => setStageStatus('ALINEACIÓN CNC ±0.2 MM'), 2800));
            statusTimers.push(setTimeout(() => setStageStatus('ENCAJE PERFECTO'), 3900));
            statusTimers.push(setTimeout(() => setStageStatus('RESGUARDO SELLADO'), 5000));
        };

        if (replayDroneBtn) {
            replayDroneBtn.addEventListener('click', playDroneSequence);
        }

        if ('IntersectionObserver' in window) {
            const droneObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    obs.unobserve(entry.target);
                    playDroneSequence();
                });
            }, { threshold: 0.4 });
            droneObserver.observe(droneStageCanvas);
        } else {
            playDroneSequence();
        }
    }

    // 3.8 Catálogo Técnico Interactivo: Filtros + Prellenado de Cotización
    const filterButtons = document.querySelectorAll('.catalog-filters .filter-btn');
    const catalogCards = document.querySelectorAll('#catalogGrid .catalog-card');
    const serieButtons = document.querySelectorAll('.js-select-serie');
    const equipoInput = document.getElementById('equipo');
    const nombreInput = document.getElementById('nombre');

    if (filterButtons.length > 0 && catalogCards.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter || 'all';

                filterButtons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');

                catalogCards.forEach((card) => {
                    const categories = (card.dataset.category || '').split(/\s+/);
                    const matches = filter === 'all' || categories.includes(filter);
                    card.classList.toggle('is-hidden', !matches);
                });
            });
        });
    }

    if (serieButtons.length > 0 && equipoInput) {
        serieButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const serie = btn.dataset.serie;
                if (!serie) return;
                equipoInput.value = serie;
                setTimeout(() => {
                    if (nombreInput && !nombreInput.value.trim()) {
                        nombreInput.focus();
                    } else {
                        equipoInput.focus();
                    }
                }, 450);
            });
        });
    }

    // 4. Lógica del Formulario de Cotización
    const cotizacionForm = document.getElementById('cotizacionForm');

    if (cotizacionForm) {
        cotizacionForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value;
            const equipo = document.getElementById('equipo').value;
            const piezas = document.getElementById('piezas').value;

            const nuevoContacto = {
                nombre: nombre,
                equipo: equipo,
                piezas: piezas,
                fecha: new Date().toLocaleString()
            };

            let carteraContactos = JSON.parse(localStorage.getItem('cartera_leads')) || [];
            carteraContactos.push(nuevoContacto);
            localStorage.setItem('cartera_leads', JSON.stringify(carteraContactos));

            alert(`¡Gracias ${nombre}! Tu solicitud para ${equipo} (${piezas}) ha sido registrada en el sistema.`);
            cotizacionForm.reset();
        });
    }
});