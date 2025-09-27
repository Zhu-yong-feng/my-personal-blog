// 批量更新所有主要页面的导航栏脚本

/**
 * 要更新的页面列表
 */
const pagesToUpdate = [
    '../pages/my.html',
    '../pages/journey.html',
    '../pages/photo.html',
    '../pages/book.html',
    '../pages/hobby.html',
    '../pages/pet.html',
    '../pages/note-detail.html',
    '../pages/trip-detail.html'
];

/**
 * 更新指定页面的导航栏脚本
 * @param {string} pagePath - 页面路径
 */
function updatePageNavigation(pagePath) {
    try {
        // 读取页面内容
        const fs = require('fs');
        const path = require('path');
        const fullPath = path.resolve(__dirname, pagePath);
        
        let content = fs.readFileSync(fullPath, 'utf8');
        
        // 替换脚本引用
        const oldScript = '<script src="../js/main.js" defer></script>';
        const newScript = '<!-- 使用新版统一导航栏工具 -->\n<script src="../js/unified-nav.js"></script>';
        
        if (content.includes(oldScript)) {
            content = content.replace(oldScript, newScript);
            fs.writeFileSync(fullPath, content, 'utf8');
            console.log(`已更新页面: ${pagePath}`);
        } else {
            console.log(`页面已更新或不需要更新: ${pagePath}`);
        }
    } catch (error) {
        console.error(`更新页面失败 ${pagePath}:`, error);
    }
}

/**
 * 更新所有页面
 */
function updateAllPages() {
    console.log('开始更新所有页面的导航栏脚本...');
    
    pagesToUpdate.forEach(pagePath => {
        updatePageNavigation(pagePath);
    });
    
    console.log('所有页面更新完成！');
}

// 执行更新
if (require.main === module) {
    updateAllPages();
}

module.exports = { updateAllPages, updatePageNavigation };