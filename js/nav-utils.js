/**
 * 导航栏工具模块
 * 提供移动端菜单切换、导航链接高亮、返回顶部按钮功能和统一导航栏模板加载
 */

/**
 * 加载导航栏模板
 */
function loadNavbarTemplate() {
    // 直接在页面中创建导航栏HTML
    const navbarHtml = `
    <!-- 统一导航栏模板 -->
    <nav class="nav-bar">
        <div class="nav-bar-container">
            <a href="navigation.html" class="nav-logo">博客主页</a>
            <ul class="nav-links" id="navLinks">
                <li><a href="my.html" class="nav-link">关于我</a></li>
                <li><a href="journey.html" class="nav-link">旅行足迹</a></li>
                <li><a href="photo.html" class="nav-link">照片相册</a></li>
                <li><a href="book.html" class="nav-link">读书笔记</a></li>
                <li><a href="hobby.html" class="nav-link">兴趣爱好</a></li>
                <li><a href="pet.html" class="nav-link">宠物乐园</a></li>
            </ul>
            <button class="menu-toggle" id="menuToggle">☰</button>
        </div>
    </nav>
    `;
    
    // 在body开始处添加导航栏
    const body = document.body;
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = navbarHtml;
    const navbarElement = tempContainer.querySelector('.nav-bar');
    
    if (navbarElement && body.firstChild) {
        body.insertBefore(navbarElement, body.firstChild);
    }
    
    // 初始化导航栏功能
    initNavbar();
}

/**
 * 初始化导航栏功能
 */
function initNavbar() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });
    }
    
    // 导航链接高亮
    highlightActiveLink();
    
    // 初始化返回顶部按钮
    initBackToTop();
    
    // 页面访问统计
    trackPageVisit();
}

/**
 * 高亮当前页面的导航链接
 */
function highlightActiveLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    
    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        
        // 移除所有链接的active类
        link.classList.remove('active');
        
        // 为当前页面的链接添加active类
        if (currentPath.includes(linkPath)) {
            link.classList.add('active');
        }
    });
}

/**
 * 初始化返回顶部按钮功能
 */
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', '返回顶部');
    document.body.appendChild(backToTopBtn);
    
    // 返回顶部按钮点击事件
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 监听滚动事件，控制返回顶部按钮显示/隐藏
    window.addEventListener('scroll', debounce(function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }, 200));
}

/**
 * 跟踪页面访问记录
 */
function trackPageVisit() {
    // 检查是否已加载dataManager
    if (typeof dataManager !== 'undefined') {
        const pagePath = window.location.pathname;
        const timestamp = new Date().toISOString();
        
        try {
            // 获取现有的访问记录
            let visits = dataManager.getData('pageVisits') || [];
            
            // 添加新的访问记录
            visits.push({
                page: pagePath,
                time: timestamp
            });
            
            // 保存更新后的访问记录
            dataManager.saveData('pageVisits', visits);
        } catch (error) {
            console.error('保存页面访问记录失败:', error);
        }
    }
}

/**
 * 防抖函数
 * @param {Function} func - 需要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖后的函数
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
 * @param {Function} func - 需要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} - 节流后的函数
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

// DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        // 检查是否需要加载导航栏模板
        if (!document.querySelector('.nav-bar')) {
            loadNavbarTemplate();
        } else {
            // 如果已有导航栏，直接初始化功能
            initNavbar();
        }
    });
} else {
    // 如果DOM已经加载完成
    if (!document.querySelector('.nav-bar')) {
        loadNavbarTemplate();
    } else {
        initNavbar();
    }
}

// 导出函数供其他模块使用（如果支持ES模块）
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {
        initNavbar,
        highlightActiveLink,
        initBackToTop,
        trackPageVisit,
        debounce,
        throttle,
        loadNavbarTemplate
    };
}