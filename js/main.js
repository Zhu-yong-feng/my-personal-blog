// 主JavaScript文件，处理网站的交互功能

// 引入数据管理模块
const script = document.createElement('script');
script.src = '../js/data-manager.js';
script.defer = true;
document.head.appendChild(script);

// 引入导航工具模块
const navScript = document.createElement('script');
navScript.src = '../js/nav-utils.js';
navScript.defer = true;
document.head.appendChild(navScript);

// DOM元素加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 等待数据管理模块加载完成
    setTimeout(function() {
        // 尝试加载统一导航栏模板
        if (typeof loadNavbarTemplate === 'function') {
            // 检查是否需要加载导航栏模板
            if (!document.querySelector('.nav-bar')) {
                loadNavbarTemplate(); // 现在是同步函数
            }
        }

        // 初始化所有功能
        initGallery();
        initInfiniteScroll();
        initLikeButtons();
        trackPageVisit();
    }, 100);
});

/**
 * 初始化相册功能
 * 包括瀑布流布局和图片点击查看
 */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.createElement('div');
    modal.className = 'modal';
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    const modalImg = document.createElement('img');
    modalImg.className = 'modal-img';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-modal';
    closeBtn.innerHTML = '&times;';

    modalContent.appendChild(modalImg);
    modal.appendChild(modalContent);
    modal.appendChild(closeBtn);
    document.body.appendChild(modal);

    // 点击图片打开模态框
    galleryItems.forEach(item => {
        const img = item.querySelector('.gallery-img');
        if (img) {
            img.addEventListener('click', function() {
                modalImg.src = this.src;
                modal.classList.add('show');
                document.body.style.overflow = 'hidden'; // 防止背景滚动
            });
        }
    });

    // 关闭模态框
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    // 点击模态框背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

/**
 * 初始化无限滚动加载功能
 */
function initInfiniteScroll() {
    let isLoading = false;
    const loadMoreTrigger = document.querySelector('.load-more');
    
    if (!loadMoreTrigger) return;

    window.addEventListener('scroll', function() {
        if (isLoading) return;

        const scrollPosition = window.innerHeight + window.pageYOffset;
        const documentHeight = document.documentElement.scrollHeight;

        // 当滚动到距离底部200px时触发加载
        if (scrollPosition >= documentHeight - 200) {
            loadMore();
        }
    });

    function loadMore() {
        isLoading = true;
        loadMoreTrigger.innerHTML = '<div class="loading">加载中...</div>';

        // 模拟加载延迟
        setTimeout(function() {
            // 这里应该是实际的加载逻辑，这里仅作为示例
            isLoading = false;
            loadMoreTrigger.innerHTML = '加载更多';
            
            // 实际项目中，当没有更多内容时，可以隐藏加载触发器
            // loadMoreTrigger.style.display = 'none';
        }, 1500);
    }
}

/**
 * 初始化导航菜单功能
 */
function initNavigation() {
    // 移动端菜单切换
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // 切换图标
            const icon = this.querySelector('i') || this;
            if (navLinks.classList.contains('active')) {
                if (icon.textContent === '☰') {
                    icon.textContent = '✕';
                }
            } else {
                if (icon.textContent === '✕') {
                    icon.textContent = '☰';
                }
            }
        });
    }

    // 页面内导航高亮
    highlightActiveNavLink();

    // 移动端点击链接后关闭菜单
    const mobileLinks = document.querySelectorAll('.nav-links a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (menuToggle) {
                    const icon = menuToggle.querySelector('i') || menuToggle;
                    if (icon.textContent === '✕') {
                        icon.textContent = '☰';
                    }
                }
            }
        });
    });
}

/**
 * 高亮当前活动的导航链接
 */
function highlightActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // 移除所有链接的active类
        link.classList.remove('active');
        
        // 获取链接的路径
        const linkPath = new URL(link.href).pathname;
        
        // 判断当前路径是否与链接路径匹配
        if (currentPath === linkPath) {
            link.classList.add('active');
        }
        // 或者当前页面是链接的子页面
        else if (currentPath.startsWith(linkPath) && linkPath !== '/') {
            link.classList.add('active');
        }
    });
}

/**
 * 初始化导航栏固定效果
 */
function initNavbar() {
    const navbar = document.querySelector('nav');
    if (!navbar) return;

    const navHeight = navbar.offsetHeight;
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;

        // 滚动超过100px时，导航栏样式变化
        if (scrollTop > 100) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '15px 0';
        }

        lastScrollTop = scrollTop;
    });
}

/**
 * 跟踪页面访问
 */
function trackPageVisit() {
    if (window.dataManager) {
        const pageVisits = dataManager.getData('page_visits', {});
        const currentPage = window.location.pathname;
        
        if (!pageVisits[currentPage]) {
            pageVisits[currentPage] = 0;
        }
        pageVisits[currentPage]++;
        
        // 记录最后访问时间
        pageVisits.last_visit = new Date().toISOString();
        
        dataManager.saveData('page_visits', pageVisits);
    }
}

/**
 * 初始化点赞功能
 */
function initLikeButtons() {
    const likeButtons = document.querySelectorAll('.like-btn');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isLiked = this.classList.contains('liked');
            const likeCount = this.querySelector('.like-count');
            let count = parseInt(likeCount.textContent);

            if (isLiked) {
                this.classList.remove('liked');
                likeCount.textContent = count - 1;
            } else {
                this.classList.add('liked');
                likeCount.textContent = count + 1;
            }
        });
    });
}

/**
 * 防抖函数
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖处理后的函数
 */
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

/**
 * 节流函数
 * @param {Function} func - 要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} - 节流处理后的函数
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const context = this;
        const args = arguments;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}