// Business Presentation Interactive Features
class BusinessPresentation {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.createCharts();
        this.startCounterAnimations();
        this.initializeTimeline();
        this.setupSmoothScrolling();
    }

    setupEventListeners() {
        // Navigation active states
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                navLinks.forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Scroll-based animations
        this.setupScrollAnimations();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger specific animations based on element type
                    if (entry.target.classList.contains('adoption-item')) {
                        this.animateAdoptionBars(entry.target);
                    }
                    
                    if (entry.target.classList.contains('metric-number')) {
                        this.animateCounter(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.opportunity-card, .marketing-channel, .operations-card, .risk-card, .metric-category, .kpi-card');
        animatedElements.forEach(el => observer.observe(el));

        // Observe adoption bars
        const adoptionItems = document.querySelectorAll('.adoption-item');
        adoptionItems.forEach(el => observer.observe(el));

        // Observe metric numbers
        const metricNumbers = document.querySelectorAll('.metric-number');
        metricNumbers.forEach(el => observer.observe(el));
    }

    initializeAnimations() {
        // Add CSS for scroll animations
        const style = document.createElement('style');
        style.textContent = `
            .opportunity-card,
            .marketing-channel,
            .operations-card,
            .risk-card,
            .metric-category,
            .kpi-card {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            }
            
            .opportunity-card.animate-in,
            .marketing-channel.animate-in,
            .operations-card.animate-in,
            .risk-card.animate-in,
            .metric-category.animate-in,
            .kpi-card.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }

    animateAdoptionBars(adoptionItem) {
        const bar = adoptionItem.querySelector('.adoption-fill');
        if (bar && !bar.classList.contains('animated')) {
            const percentage = bar.getAttribute('data-percentage');
            setTimeout(() => {
                bar.style.width = percentage + '%';
                bar.classList.add('animated');
            }, 300);
        }
    }

    startCounterAnimations() {
        // Animate hero stats immediately
        const heroStats = document.querySelectorAll('.hero-stats .stat-number');
        heroStats.forEach((stat, index) => {
            setTimeout(() => {
                this.animateCounter(stat);
            }, index * 200);
        });
    }

    animateCounter(element) {
        if (element.classList.contains('animated')) return;
        
        const target = parseInt(element.getAttribute('data-target'));
        const isPercentage = element.textContent.includes('%');
        const isDollar = element.textContent.includes('$');
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                let displayValue = Math.floor(current);
                if (isDollar) {
                    displayValue = '$' + displayValue.toLocaleString();
                } else if (isPercentage) {
                    displayValue = displayValue + '%';
                } else {
                    displayValue = displayValue.toLocaleString();
                }
                element.textContent = displayValue;
                requestAnimationFrame(updateCounter);
            } else {
                let finalValue = target;
                if (isDollar) {
                    finalValue = '$' + target.toLocaleString();
                } else if (isPercentage) {
                    finalValue = target + '%';
                } else {
                    finalValue = target.toLocaleString();
                }
                element.textContent = finalValue;
                element.classList.add('animated');
            }
        };

        updateCounter();
    }

    createCharts() {
        this.createRevenueChart();
    }

    createRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        const data = {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [0, 2000, 6000, 12000],
                    backgroundColor: '#1FB8CD',
                    borderColor: '#1FB8CD',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Investment',
                    data: [55, 300, 550, 400],
                    backgroundColor: '#FFC185',
                    borderColor: '#FFC185',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Net Profit',
                    data: [-55, 1700, 5450, 11600],
                    backgroundColor: '#5D878F',
                    borderColor: '#5D878F',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                }
            ]
        };

        const config = {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            padding: 15,
                            font: {
                                size: 12,
                                family: 'var(--font-family-base)'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#2563eb',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                label += '$' + context.parsed.y.toLocaleString();
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 11
                            },
                            color: '#64748b'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9',
                            lineWidth: 1
                        },
                        ticks: {
                            font: {
                                size: 11
                            },
                            color: '#64748b',
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                },
                elements: {
                    point: {
                        radius: 4,
                        hoverRadius: 6,
                        borderWidth: 2,
                        hoverBorderWidth: 3
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        };

        new Chart(ctx, config);
    }

    initializeTimeline() {
        // Fix timeline week interactions
        const timelineWeeks = document.querySelectorAll('.timeline-week');
        
        timelineWeeks.forEach((week, index) => {
            const weekHeader = week.querySelector('.week-header');
            
            weekHeader.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Close all weeks first
                timelineWeeks.forEach(w => w.classList.remove('active'));
                
                // Open clicked week
                week.classList.add('active');
                
                // Smooth scroll to week if needed
                week.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            });
        });

        // Auto-expand first week initially
        if (timelineWeeks.length > 0) {
            timelineWeeks[0].classList.add('active');
        }

        // Add hover effects
        timelineWeeks.forEach(week => {
            week.addEventListener('mouseenter', () => {
                if (!week.classList.contains('active')) {
                    week.style.transform = 'translateY(-2px)';
                }
            });

            week.addEventListener('mouseleave', () => {
                if (!week.classList.contains('active')) {
                    week.style.transform = 'translateY(0)';
                }
            });
        });
    }

    setupSmoothScrolling() {
        // Enhanced smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navbarHeight = 80;
                    const offsetTop = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        });

        // Update active nav link based on scroll position
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
}

// Additional interactive features
class InteractiveFeatures {
    constructor() {
        this.init();
    }

    init() {
        this.addHoverEffects();
        this.addClickEffects();
        this.addProgressiveDisclosure();
    }

    addHoverEffects() {
        // Enhanced hover effects for cards
        const cards = document.querySelectorAll('.opportunity-card, .marketing-channel, .operations-card, .risk-card, .kpi-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px) scale(1.02)';
                card.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.15)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '';
            });
        });

        // Stat card hover effects
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px) scale(1.05)';
                card.style.background = 'rgba(255, 255, 255, 0.15)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.background = 'rgba(255, 255, 255, 0.1)';
            });
        });
    }

    addClickEffects() {
        // Add click ripple effect to timeline weeks
        const timelineWeeks = document.querySelectorAll('.timeline-week .week-header');
        
        timelineWeeks.forEach(element => {
            element.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                const rect = element.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    z-index: 1;
                `;
                
                element.style.position = 'relative';
                element.style.overflow = 'hidden';
                element.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    addProgressiveDisclosure() {
        // Add expandable sections for detailed information
        const detailSections = document.querySelectorAll('.risk-card, .operations-card');
        
        detailSections.forEach(section => {
            const header = section.querySelector('h3');
            if (header) {
                header.style.cursor = 'pointer';
                header.style.position = 'relative';
                
                // Add expand/collapse indicator
                const indicator = document.createElement('span');
                indicator.innerHTML = '▼';
                indicator.style.cssText = `
                    position: absolute;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 12px;
                    transition: transform 0.3s ease;
                `;
                header.appendChild(indicator);
                
                header.addEventListener('click', () => {
                    const content = section.querySelector('.risk-mitigation, .tech-stack, .service-details, .scaling-points');
                    if (content) {
                        const isExpanded = content.style.display !== 'none';
                        content.style.display = isExpanded ? 'none' : 'block';
                        indicator.style.transform = isExpanded ? 'translateY(-50%) rotate(-90deg)' : 'translateY(-50%) rotate(0deg)';
                    }
                });
            }
        });
    }
}

// Performance optimization
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.lazyLoadImages();
        this.optimizeAnimations();
        this.debounceScrollEvents();
    }

    lazyLoadImages() {
        // Placeholder for image lazy loading if images are added later
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }

    optimizeAnimations() {
        // Reduce animations on low-performance devices
        const isLowPerformance = navigator.hardwareConcurrency < 4 || navigator.deviceMemory < 4;
        
        if (isLowPerformance) {
            document.documentElement.style.setProperty('--duration-fast', '0ms');
            document.documentElement.style.setProperty('--duration-normal', '100ms');
        }
    }

    debounceScrollEvents() {
        // Debounce scroll events for better performance
        let scrollTimeout;
        const originalScrollHandler = window.onscroll;
        
        window.onscroll = function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (originalScrollHandler) originalScrollHandler();
            }, 16); // ~60fps
        };
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new BusinessPresentation();
    const interactiveFeatures = new InteractiveFeatures();
    const performanceOptimizer = new PerformanceOptimizer();
    
    // Add loading state management
    document.body.classList.add('loaded');
    
    // Add smooth reveal animation for the page
    const style = document.createElement('style');
    style.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease-in-out;
        }
        
        body.loaded {
            opacity: 1;
        }
        
        .nav-link.active {
            color: var(--business-blue-primary);
            background-color: var(--business-gray-light);
        }
    `;
    document.head.appendChild(style);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BusinessPresentation, InteractiveFeatures, PerformanceOptimizer };
}