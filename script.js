// 幻燈片管理
class Presentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = document.querySelectorAll('.slide').length;
        this.slides = document.querySelectorAll('.slide');
        this.init();
    }

    init() {
        this.updateSlideIndicator();
        this.updateProgressBar();
        this.setupEventListeners();
        this.animateOnLoad();
    }

    setupEventListeners() {
        // 按鈕事件
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());

        // 鍵盤事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });

        // 滑鼠滾輪事件
        let wheelTimeout;
        document.addEventListener('wheel', (e) => {
            clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
                if (e.deltaY > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }, 100);
        });

        // 觸控手勢（移動設備）
        let touchStartX = 0;
        let touchEndX = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });

        // 統計數字動畫觀察器
        this.setupStatsObserver();
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlide();
        }
    }

    prevSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlide();
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlide();
        }
    }

    updateSlide() {
        // 移除所有活動狀態
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'prev');
        });

        // 設置當前幻燈片
        const currentSlideElement = this.slides[this.currentSlide - 1];
        currentSlideElement.classList.add('active');

        // 設置前一個幻燈片
        if (this.currentSlide > 1) {
            this.slides[this.currentSlide - 2].classList.add('prev');
        }

        // 更新指示器
        this.updateSlideIndicator();
        this.updateProgressBar();
        this.updateNavButtons();

        // 觸發動畫
        this.triggerAnimations();
    }

    updateSlideIndicator() {
        document.getElementById('currentSlide').textContent = this.currentSlide;
        document.getElementById('totalSlides').textContent = this.totalSlides;
    }

    updateProgressBar() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
    }

    updateNavButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.disabled = this.currentSlide === 1;
        nextBtn.disabled = this.currentSlide === this.totalSlides;
    }

    animateOnLoad() {
        // 初始動畫
        setTimeout(() => {
            this.triggerAnimations();
        }, 300);
    }

    triggerAnimations() {
        const currentSlideElement = this.slides[this.currentSlide - 1];
        
        // 重置動畫
        const animatedElements = currentSlideElement.querySelectorAll('[data-animate]');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = '';
            }, 10);
        });

        // 觸發統計數字動畫
        if (this.currentSlide === 8) {
            this.animateStats();
        }
    }

    setupStatsObserver() {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStats();
                }
            });
        }, { threshold: 0.5 });

        const statsSlide = document.querySelector('[data-slide="8"]');
        if (statsSlide) {
            statsObserver.observe(statsSlide);
        }
    }

    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateNumber = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = target;
                }
            };

            // 重置並開始動畫
            stat.textContent = '0';
            setTimeout(() => {
                updateNumber();
            }, 300);
        });
    }
}

// 初始化簡報
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new Presentation();
    
    // 添加頁面載入動畫
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// 添加平滑滾動效果
document.documentElement.style.scrollBehavior = 'smooth';

// 添加視窗大小改變時的處理
window.addEventListener('resize', () => {
    // 可以添加響應式處理邏輯
});

