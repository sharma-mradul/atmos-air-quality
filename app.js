/* ============================================
   ATMOS — Air Quality Intelligence
   Application Logic v2.0 — Premium Animations
   ============================================ */

(function () {
    'use strict';

    // ==================== DATA ====================
    const AQI_VALUE = 168;
    const AQI_STATUS = 'UNHEALTHY';

    const pollutants = [
        { id: 'pm25', label: 'PM2.5', value: 88.2, unit: 'μg/m³', status: 'DANGER', statusClass: 'status-danger', barPercent: 74, barColor: '#FF5252' },
        { id: 'pm10', label: 'PM10', value: 42.1, unit: 'μg/m³', status: 'NORMAL', statusClass: 'status-normal', barPercent: 35, barColor: '#00E676' },
        { id: 'co', label: 'CO', value: 0.8, unit: 'mg/m³', status: 'NORMAL', statusClass: 'status-normal', barPercent: 12, barColor: '#00E676' },
        { id: 'no2', label: 'NO2', value: 14.5, unit: 'ppb', status: 'NORMAL', statusClass: 'status-normal', barPercent: 24, barColor: '#00CFFF' },
        { id: 'o3', label: 'O3', value: 112, unit: 'ppb', status: 'ELEVATED', statusClass: 'status-elevated', barPercent: 56, barColor: '#FFEA00', fullWidth: true }
    ];

    // ==================== DOM REFERENCES ====================
    const aqiNumberEl = document.getElementById('aqi-number');
    const aqiStatusEl = document.getElementById('aqi-status');
    const aqiArcEl = document.getElementById('aqi-arc');
    const pollutantGridEl = document.getElementById('pollutant-grid');
    const bottomNav = document.getElementById('bottom-nav');
    const screens = document.querySelectorAll('.screen');
    const navItems = document.querySelectorAll('.nav-item');

    // ==================== INIT ====================
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        renderPollutants();
        animateAQI();
        setupNavigation();
        createPlumeParticles();
        drawForecastChart();
        setupChartTabs();
        observeAnimations();
        addCardParallax();
    }

    // ==================== EASING FUNCTIONS ====================
    function easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // ==================== AQI ANIMATION ====================
    function animateAQI() {
        const duration = 2200;
        const start = performance.now();

        // Pre-set status with fade
        aqiStatusEl.style.opacity = '0';
        aqiStatusEl.style.transform = 'translateY(4px)';

        function step(timestamp) {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = easeOutExpo(progress);
            const currentVal = Math.round(eased * AQI_VALUE);
            aqiNumberEl.textContent = currentVal;

            // Scale pulse effect during count
            if (progress < 0.8) {
                const pulse = 1 + Math.sin(progress * Math.PI * 6) * 0.01;
                aqiNumberEl.style.transform = `scale(${pulse})`;
            } else {
                aqiNumberEl.style.transform = 'scale(1)';
            }

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                aqiNumberEl.textContent = AQI_VALUE;
                aqiNumberEl.style.transform = 'scale(1)';

                // Animate status in
                aqiStatusEl.textContent = AQI_STATUS;
                aqiStatusEl.style.transition = 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)';
                requestAnimationFrame(() => {
                    aqiStatusEl.style.opacity = '1';
                    aqiStatusEl.style.transform = 'translateY(0)';
                });
            }
        }

        // Delay for premium entrance feel
        setTimeout(() => {
            requestAnimationFrame(step);
            animateArc();
        }, 700);
    }

    function animateArc() {
        const maxArc = 400;
        const percent = Math.min(AQI_VALUE / 300, 1);
        const arcLength = maxArc * percent;

        setTimeout(() => {
            aqiArcEl.style.strokeDasharray = `${arcLength} ${534 - arcLength}`;
        }, 150);
    }

    // ==================== POLLUTANT CARDS ====================
    function renderPollutants() {
        pollutantGridEl.innerHTML = '';

        pollutants.forEach((p, index) => {
            const card = document.createElement('div');
            card.className = `pollutant-card${p.fullWidth ? ' full-width' : ''}`;
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            card.innerHTML = `
                <div class="pollutant-label">
                    <span>${p.label}</span>
                    <span class="pollutant-status ${p.statusClass}">${p.status}</span>
                </div>
                <div>
                    <span class="pollutant-value">${p.value}</span>
                    <span class="pollutant-unit">${p.unit}</span>
                </div>
                <div class="pollutant-bar">
                    <div class="pollutant-bar-fill" data-width="${p.barPercent}" style="background: ${p.barColor}; color: ${p.barColor};"></div>
                </div>
            `;
            pollutantGridEl.appendChild(card);

            // Staggered entrance animation
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 400 + index * 100);

            // Animate bar fill after card appears
            setTimeout(() => {
                const fill = card.querySelector('.pollutant-bar-fill');
                fill.style.width = p.barPercent + '%';
            }, 700 + index * 100);
        });
    }

    // ==================== NAVIGATION ====================
    function setupNavigation() {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const target = item.dataset.screen;
                switchScreen(target, item);
            });

            // Micro-interaction: scale on mousedown
            item.addEventListener('mousedown', () => {
                item.style.transform = 'scale(0.92)';
            });
            item.addEventListener('mouseup', () => {
                item.style.transform = '';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = '';
            });
        });
    }

    function switchScreen(targetId, navEl) {
        // Update nav with animation
        navItems.forEach(n => n.classList.remove('active'));
        navEl.classList.add('active');

        // Get current active screen
        const currentScreen = document.querySelector('.screen.active');
        const targetScreen = document.getElementById(`screen-${targetId}`);

        if (currentScreen === targetScreen) return;

        // Fade out current with blur effect
        currentScreen.style.transition = 'opacity 0.3s cubic-bezier(0.4,0,1,1), transform 0.3s cubic-bezier(0.4,0,1,1)';
        currentScreen.style.opacity = '0';
        currentScreen.style.transform = 'translateY(-20px) scale(0.98)';

        setTimeout(() => {
            currentScreen.classList.remove('active');
            currentScreen.style.opacity = '';
            currentScreen.style.transform = '';
            currentScreen.style.transition = '';

            // Show target with entrance
            targetScreen.classList.add('active');
            targetScreen.style.opacity = '0';
            targetScreen.style.transform = 'translateY(24px) scale(0.98)';

            // Force reflow
            targetScreen.offsetHeight;

            targetScreen.style.transition = 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)';
            requestAnimationFrame(() => {
                targetScreen.style.opacity = '1';
                targetScreen.style.transform = 'translateY(0) scale(1)';
            });

            // Re-trigger stagger animations
            replayAnimations(targetScreen);

            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Screen-specific actions
            if (targetId === 'forecast') {
                setTimeout(drawForecastChart, 400);
            }
            if (targetId === 'dashboard') {
                setTimeout(() => {
                    // Re-animate pollutant bars on return
                    const fills = targetScreen.querySelectorAll('.pollutant-bar-fill');
                    fills.forEach((fill, i) => {
                        const w = fill.dataset.width;
                        fill.style.width = '0';
                        setTimeout(() => { fill.style.width = w + '%'; }, 200 + i * 80);
                    });
                }, 300);
            }
        }, 300);
    }

    function replayAnimations(screen) {
        const animElements = screen.querySelectorAll('.animate-in');
        animElements.forEach((el, i) => {
            el.style.animation = 'none';
            el.offsetHeight;
            el.style.animation = '';
        });
    }

    // ==================== PLUME PARTICLES ====================
    function createPlumeParticles() {
        const container = document.getElementById('plume-particles');
        if (!container) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'plume-particle';
            particle.style.left = `${Math.random() * 70 + 5}%`;
            particle.style.top = `${Math.random() * 80 + 10}%`;
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.animationDuration = `${4 + Math.random() * 5}s`;
            const size = 1.5 + Math.random() * 3;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.opacity = '0';
            container.appendChild(particle);
        }
    }

    // ==================== FORECAST CHART ====================
    function drawForecastChart() {
        const canvas = document.getElementById('aqi-forecast-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const container = canvas.parentElement;
        const dpr = window.devicePixelRatio || 1;

        canvas.width = container.offsetWidth * dpr;
        canvas.height = container.offsetHeight * dpr;
        canvas.style.width = container.offsetWidth + 'px';
        canvas.style.height = container.offsetHeight + 'px';
        ctx.scale(dpr, dpr);

        const w = container.offsetWidth;
        const h = container.offsetHeight;

        const data = [145, 132, 158, 88, 22, 45, 62];
        const maxVal = 200;
        const padding = { top: 20, bottom: 30, left: 10, right: 10 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        const points = data.map((val, i) => ({
            x: padding.left + (i / (data.length - 1)) * chartW,
            y: padding.top + chartH - (val / maxVal) * chartH,
            value: val
        }));

        animateChart(ctx, points, w, h, padding, chartH);
    }

    function animateChart(ctx, points, w, h, padding, chartH) {
        const duration = 1800;
        const start = performance.now();

        function draw(timestamp) {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = easeOutCubic(progress);

            ctx.clearRect(0, 0, w, h);

            // Grid lines with fade
            const gridOpacity = Math.min(progress * 3, 1);
            ctx.strokeStyle = `rgba(0,207,255,${0.04 * gridOpacity})`;
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                const y = padding.top + (chartH / 4) * i;
                ctx.beginPath();
                ctx.moveTo(padding.left, y);
                ctx.lineTo(w - padding.right, y);
                ctx.stroke();
            }

            // Animated points
            const animatedPoints = points.map(p => ({
                x: p.x,
                y: padding.top + chartH + (p.y - padding.top - chartH) * eased,
                value: p.value
            }));

            // Gradient fill area
            const gradient = ctx.createLinearGradient(0, padding.top, 0, h);
            gradient.addColorStop(0, `rgba(0,207,255,${0.12 * eased})`);
            gradient.addColorStop(0.5, `rgba(0,207,255,${0.04 * eased})`);
            gradient.addColorStop(1, 'rgba(0,207,255,0)');

            ctx.beginPath();
            ctx.moveTo(animatedPoints[0].x, h - padding.bottom);
            animatedPoints.forEach((p, i) => {
                if (i === 0) {
                    ctx.lineTo(p.x, p.y);
                } else {
                    const prev = animatedPoints[i - 1];
                    const cpx = (prev.x + p.x) / 2;
                    ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
                }
            });
            ctx.lineTo(animatedPoints[animatedPoints.length - 1].x, h - padding.bottom);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();

            // Glow line (wide, blurred)
            ctx.beginPath();
            animatedPoints.forEach((p, i) => {
                if (i === 0) ctx.moveTo(p.x, p.y);
                else {
                    const prev = animatedPoints[i - 1];
                    const cpx = (prev.x + p.x) / 2;
                    ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
                }
            });
            ctx.strokeStyle = `rgba(0,207,255,${0.1 * eased})`;
            ctx.lineWidth = 10;
            ctx.stroke();

            // Main line
            ctx.beginPath();
            animatedPoints.forEach((p, i) => {
                if (i === 0) ctx.moveTo(p.x, p.y);
                else {
                    const prev = animatedPoints[i - 1];
                    const cpx = (prev.x + p.x) / 2;
                    ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
                }
            });
            ctx.strokeStyle = '#00CFFF';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Data points and labels
            if (progress > 0.4) {
                const dotFade = easeOutCubic(Math.min((progress - 0.4) / 0.6, 1));
                animatedPoints.forEach((p, i) => {
                    // Outer glow
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0,207,255,${0.08 * dotFade})`;
                    ctx.fill();

                    // Ring
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0,207,255,${0.6 * dotFade})`;
                    ctx.fill();

                    // Center dot
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255,255,255,${dotFade})`;
                    ctx.fill();
                });

                // Value labels for peak and low
                ctx.font = '700 9px Inter, sans-serif';
                ctx.textAlign = 'center';

                const peakIdx = animatedPoints.reduce((min, p, i) => p.y < animatedPoints[min].y ? i : min, 0);
                ctx.fillStyle = `rgba(255,82,82,${dotFade})`;
                ctx.fillText(animatedPoints[peakIdx].value, animatedPoints[peakIdx].x, animatedPoints[peakIdx].y - 14);

                const lowIdx = animatedPoints.reduce((max, p, i) => p.y > animatedPoints[max].y ? i : max, 0);
                ctx.fillStyle = `rgba(0,230,118,${dotFade})`;
                ctx.fillText(animatedPoints[lowIdx].value, animatedPoints[lowIdx].x, animatedPoints[lowIdx].y - 14);
            }

            if (progress < 1) {
                requestAnimationFrame(draw);
            }
        }

        requestAnimationFrame(draw);
    }

    // ==================== CHART TABS ====================
    function setupChartTabs() {
        const tabs = document.querySelectorAll('.chart-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                drawForecastChart();
            });
        });
    }

    // ==================== SCROLL/INTERSECTION ANIMATIONS ====================
    function observeAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

        document.querySelectorAll('.animate-in').forEach(el => {
            observer.observe(el);
        });
    }

    // ==================== CARD PARALLAX MICRO-INTERACTION ====================
    function addCardParallax() {
        // Subtle tilt on AQI ring card
        const aqiCard = document.querySelector('.aqi-ring-card');
        if (aqiCard) {
            aqiCard.addEventListener('mousemove', (e) => {
                const rect = aqiCard.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                aqiCard.style.transform = `perspective(800px) rotateY(${x * 2}deg) rotateX(${-y * 2}deg)`;
            });
            aqiCard.addEventListener('mouseleave', () => {
                aqiCard.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
                aqiCard.style.transition = 'transform 0.6s cubic-bezier(0.22,1,0.36,1)';
            });
            aqiCard.addEventListener('mouseenter', () => {
                aqiCard.style.transition = 'transform 0.1s ease-out';
            });
        }

        // Subtle tilt on health advisory
        const healthCard = document.querySelector('.health-advisory-card');
        if (healthCard) {
            healthCard.addEventListener('mousemove', (e) => {
                const rect = healthCard.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                healthCard.style.transform = `perspective(600px) rotateY(${x * 1.5}deg) rotateX(${-y * 1.5}deg) translateY(-4px)`;
            });
            healthCard.addEventListener('mouseleave', () => {
                healthCard.style.transform = '';
                healthCard.style.transition = 'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s cubic-bezier(0.22,1,0.36,1)';
            });
            healthCard.addEventListener('mouseenter', () => {
                healthCard.style.transition = 'transform 0.1s ease-out, box-shadow 0.4s cubic-bezier(0.22,1,0.36,1)';
            });
        }
    }

    // ==================== RESIZE HANDLER ====================
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const forecastScreen = document.getElementById('screen-forecast');
            if (forecastScreen.classList.contains('active')) {
                drawForecastChart();
            }
        }, 200);
    });

})();
