/**
 * 简化版导航栏测试工具
 */

/**
 * 加载导航栏模板
 */
function loadNavbar() {
    // 直接在页面中创建导航栏HTML
    const navbarHtml = `
    <!-- 统一导航栏 -->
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
    
    // 初始化导航栏交互
    initNavbarInteraction();
}

/**
 * 初始化导航栏交互功能
 */
function initNavbarInteraction() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });
    }
    
    // 高亮当前页面的导航链接
    highlightActiveLink();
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

// DOM加载完成后执行
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        loadNavbar();
    });
} else {
    loadNavbar();
}