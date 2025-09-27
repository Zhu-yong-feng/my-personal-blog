/**
 * 统一导航栏工具模块
 * 提供最简单的导航栏加载和初始化功能
 */

/**
 * 创建并添加统一导航栏到页面
 */
function createUnifiedNavbar() {
    // 检查是否已存在导航栏
    if (document.querySelector('.nav-bar')) {
        return;
    }
    
    // 创建导航栏HTML
    const navbarHtml = `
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
    
    // 创建临时容器并设置内容
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = navbarHtml;
    
    // 获取导航栏元素
    const navbarElement = tempContainer.querySelector('.nav-bar');
    
    // 将导航栏添加到body的开头
    if (navbarElement && document.body.firstChild) {
        document.body.insertBefore(navbarElement, document.body.firstChild);
    }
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
            // 切换菜单图标
            this.textContent = navLinks.classList.contains('show') ? '✕' : '☰';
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

/**
 * 初始化统一导航栏
 * 这是主入口函数
 */
function initUnifiedNavbar() {
    // 创建导航栏
    createUnifiedNavbar();
    
    // 初始化交互功能
    initNavbarInteraction();
}

// DOM加载完成后执行初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUnifiedNavbar);
} else {
    // 如果DOM已经加载完成，直接初始化
    initUnifiedNavbar();
}