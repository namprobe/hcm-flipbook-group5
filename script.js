// Flipbook Controller
class FlipBook {
    constructor() {
        this.currentPage = 0;
        this.totalPages = 28; // 0-28 (29 trang: 0=bìa, 1=thông tin, 2=mục lục, 3-11=PHẦN 1, 12-21=PHẦN 2, 22-28=PHẦN 3+bìa cuối)
        this.pages = document.querySelectorAll('.page');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.pageInfo = document.getElementById('pageInfo');
        this.soundEnabled = true;
        
        // Khởi tạo âm thanh lật trang
        this.initSound();
        
        this.init();
    }

    initSound() {
        // Tạo AudioContext cho hiệu ứng âm thanh
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.soundEnabled = true;
        } catch (e) {
            console.log('Web Audio API không được hỗ trợ');
            this.soundEnabled = false;
        }
    }

    playPageTurnSound() {
        if (!this.soundEnabled || !this.audioContext) return;

        try {
            const currentTime = this.audioContext.currentTime;
            const duration = 0.15; // Rất ngắn như lật giấy thật
            
            // Tạo white noise (tiếng xoạt giấy)
            const bufferSize = this.audioContext.sampleRate * duration;
            const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
            const data = buffer.getChannelData(0);
            
            // Fill với white noise
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            
            const noise = this.audioContext.createBufferSource();
            noise.buffer = buffer;
            
            // Filter để tạo âm thanh "xoạt" giấy
            const filter = this.audioContext.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 2000; // Âm cao
            
            // Gain node để điều chỉnh âm lượng
            const gainNode = this.audioContext.createGain();
            gainNode.gain.setValueAtTime(0.15, currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + duration);
            
            // Kết nối: noise -> filter -> gain -> destination
            noise.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Phát âm thanh
            noise.start(currentTime);
            noise.stop(currentTime + duration);
        } catch (e) {
            console.log('Không thể phát âm thanh:', e);
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = document.getElementById('soundToggle');
        if (soundBtn) {
            soundBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
            soundBtn.classList.toggle('muted', !this.soundEnabled);
        }
    }

    init() {
        // Khởi tạo trạng thái ban đầu
        this.updatePageDisplay();
        this.updateButtons();
        
        // Gắn sự kiện
        this.prevBtn.addEventListener('click', () => this.previousPage());
        this.nextBtn.addEventListener('click', () => this.nextPage());
        
        // Hỗ trợ phím mũi tên
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.previousPage();
            } else if (e.key === 'ArrowRight') {
                this.nextPage();
            }
        });

        // Hỗ trợ swipe trên mobile
        this.initSwipeGestures();
        
        // Auto-hide controls trên mobile
        this.initAutoHideControls();
    }
    
    initAutoHideControls() {
        const controls = document.querySelector('.controls');
        const bookContainer = document.querySelector('.book-container');
        const book = document.querySelector('.book');
        let hideTimeout;
        let isControlsLocked = false; // Khóa controls khi đang tương tác
        
        // Hàm show controls
        const showControls = () => {
            controls.classList.remove('hidden');
            clearTimeout(hideTimeout);
            
            // Auto-hide sau 3 giây không tương tác (TẤT CẢ thiết bị)
            if (!isControlsLocked) {
                hideTimeout = setTimeout(() => {
                    controls.classList.add('hidden');
                }, 3000);
            }
        };
        
        // Hàm hide controls
        const hideControls = () => {
            clearTimeout(hideTimeout);
            if (!isControlsLocked) {
                hideTimeout = setTimeout(() => {
                    controls.classList.add('hidden');
                }, 3000);
            }
        };
        
        // Hàm toggle controls
        const toggleControls = (e) => {
            // Ngăn chặn click vào controls tự toggle
            if (controls.contains(e.target)) {
                return;
            }
            
            // Toggle hiển thị
            if (controls.classList.contains('hidden')) {
                showControls();
            } else {
                controls.classList.add('hidden');
                clearTimeout(hideTimeout);
            }
        };
        
        // Click vào book để toggle controls
        book.addEventListener('click', toggleControls);
        
        // Mousemove để hiện controls tạm thời
        bookContainer.addEventListener('mousemove', () => {
            if (!isControlsLocked) {
                showControls();
            }
        });
        
        // Touch để hiện controls
        bookContainer.addEventListener('touchstart', () => {
            if (!isControlsLocked) {
                showControls();
            }
        });
        
        // Giữ controls hiển thị khi hover/touch vào nó
        controls.addEventListener('mouseenter', () => {
            isControlsLocked = true;
            clearTimeout(hideTimeout);
        });
        
        controls.addEventListener('mouseleave', () => {
            isControlsLocked = false;
            hideControls();
        });
        
        controls.addEventListener('touchstart', (e) => {
            e.stopPropagation(); // Ngăn toggle khi touch vào controls
            isControlsLocked = true;
            clearTimeout(hideTimeout);
        });
        
        // Khi click nút trong controls, unlock sau khi xong
        controls.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                setTimeout(() => {
                    isControlsLocked = false;
                    hideControls();
                }, 500);
            });
        });
        
        // Khởi động auto-hide lần đầu (TẤT CẢ thiết bị)
        hideTimeout = setTimeout(() => {
            controls.classList.add('hidden');
        }, 4000); // 4 giây lần đầu để user nhìn thấy
    }

    updatePageDisplay() {
        this.pages.forEach((page, index) => {
            const pageNum = parseInt(page.getAttribute('data-page'));
            
            // Reset classes
            page.classList.remove('flipped', 'current');
            
            if (pageNum < this.currentPage) {
                // Các trang đã lật
                page.classList.add('flipped');
                page.style.zIndex = pageNum;
            } else if (pageNum === this.currentPage) {
                // Trang hiện tại
                page.classList.add('current');
                page.style.zIndex = 100;
            } else {
                // Các trang chưa lật
                page.style.zIndex = this.totalPages - pageNum;
            }
        });

        // Cập nhật thông tin trang
        this.pageInfo.textContent = `Trang ${this.currentPage} / ${this.totalPages}`;
    }

    updateButtons() {
        // Disable nút khi ở đầu hoặc cuối sách
        this.prevBtn.disabled = this.currentPage === 0;
        this.nextBtn.disabled = this.currentPage === this.totalPages;
    }

    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updatePageDisplay();
            this.updateButtons();
            this.animatePageTurn('forward');
            this.playPageTurnSound();
        }
    }

    previousPage() {
        if (this.currentPage > 0) {
            this.currentPage--;
            this.updatePageDisplay();
            this.updateButtons();
            this.animatePageTurn('backward');
            this.playPageTurnSound();
        }
    }

    goToPage(pageNumber) {
        if (pageNumber >= 0 && pageNumber <= this.totalPages) {
            this.currentPage = pageNumber;
            this.updatePageDisplay();
            this.updateButtons();
        }
    }

    animatePageTurn(direction) {
        const book = document.getElementById('book');
        
        // Thêm hiệu ứng nhẹ khi lật trang
        if (direction === 'forward') {
            book.style.transform = 'translateX(-5px)';
        } else {
            book.style.transform = 'translateX(5px)';
        }
        
        setTimeout(() => {
            book.style.transform = 'translateX(0)';
        }, 300);
    }

    initSwipeGestures() {
        let touchStartX = 0;
        let touchEndX = 0;
        const book = document.getElementById('book');

        book.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        book.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, false);

        const handleSwipe = () => {
            const swipeThreshold = 50; // Minimum distance for a swipe
            
            if (touchEndX < touchStartX - swipeThreshold) {
                // Swipe left - next page
                this.nextPage();
            }
            
            if (touchEndX > touchStartX + swipeThreshold) {
                // Swipe right - previous page
                this.previousPage();
            }
        };

        this.handleSwipe = handleSwipe;
    }
}

// Khởi tạo flipbook khi DOM đã load
document.addEventListener('DOMContentLoaded', () => {
    const flipBook = new FlipBook();
    
    // Gắn sự kiện cho nút âm thanh
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            flipBook.toggleSound();
        });
    }
    
    // Thêm hiệu ứng fade in cho tiêu đề
    const mainTitle = document.querySelector('.main-title');
    mainTitle.style.opacity = '0';
    mainTitle.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        mainTitle.style.transition = 'all 1s ease';
        mainTitle.style.opacity = '1';
        mainTitle.style.transform = 'translateY(0)';
    }, 100);

    // Console log cho debug
    console.log('Flipbook initialized successfully!');
    console.log(`Total pages: ${flipBook.totalPages + 1}`);
    console.log('Sound enabled:', flipBook.soundEnabled);
});
