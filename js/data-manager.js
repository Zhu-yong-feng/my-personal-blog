/**
 * 数据存储管理模块
 * 负责统一管理整个网站的数据存储和检索功能
 * 使用 localStorage 进行本地数据持久化
 */
class DataManager {
    constructor() {
        this.prefix = 'personal_space_'; // 数据前缀，避免与其他应用冲突
    }

    /**
     * 保存数据到 localStorage
     * @param {string} key - 数据键名
     * @param {any} data - 要保存的数据，可以是对象、数组等
     * @returns {boolean} - 保存是否成功
     */
    saveData(key, data) {
        try {
            const storageKey = this.prefix + key;
            const jsonData = JSON.stringify(data);
            localStorage.setItem(storageKey, jsonData);
            return true;
        } catch (error) {
            console.error('保存数据失败:', error);
            return false;
        }
    }

    /**
     * 从 localStorage 获取数据
     * @param {string} key - 数据键名
     * @param {any} defaultValue - 数据不存在时返回的默认值
     * @returns {any} - 获取的数据，如果不存在则返回默认值
     */
    getData(key, defaultValue = null) {
        try {
            const storageKey = this.prefix + key;
            const jsonData = localStorage.getItem(storageKey);
            return jsonData ? JSON.parse(jsonData) : defaultValue;
        } catch (error) {
            console.error('获取数据失败:', error);
            return defaultValue;
        }
    }

    /**
     * 从 localStorage 删除数据
     * @param {string} key - 要删除的数据键名
     * @returns {boolean} - 删除是否成功
     */
    removeData(key) {
        try {
            const storageKey = this.prefix + key;
            localStorage.removeItem(storageKey);
            return true;
        } catch (error) {
            console.error('删除数据失败:', error);
            return false;
        }
    }

    /**
     * 清除所有前缀匹配的数据
     * @returns {boolean} - 清除是否成功
     */
    clearAllData() {
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    localStorage.removeItem(key);
                }
            }
            return true;
        } catch (error) {
            console.error('清除数据失败:', error);
            return false;
        }
    }

    /**
     * 获取所有已存储的数据列表
     * @returns {Array} - 包含所有数据键名和值的数组
     */
    getAllData() {
        const allData = [];
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    const shortKey = key.replace(this.prefix, '');
                    const data = this.getData(shortKey);
                    allData.push({
                        key: shortKey,
                        data: data
                    });
                }
            }
        } catch (error) {
            console.error('获取所有数据失败:', error);
        }
        return allData;
    }

    /**
     * 导出所有数据为 JSON 文件
     * @returns {boolean} - 导出是否成功
     */
    exportData() {
        try {
            const allData = this.getAllData();
            const exportData = {
                version: '1.0',
                exportTime: new Date().toISOString(),
                data: allData
            };
            
            const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `personal_space_backup_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            return true;
        } catch (error) {
            console.error('导出数据失败:', error);
            return false;
        }
    }

    /**
     * 导入数据从 JSON 文件
     * @param {File} file - 要导入的 JSON 文件
     * @returns {Promise} - 返回导入结果的 Promise
     */
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                try {
                    const importData = JSON.parse(event.target.result);
                    
                    // 验证导入数据格式
                    if (!importData.data || !Array.isArray(importData.data)) {
                        throw new Error('无效的导入文件格式');
                    }
                    
                    // 保存导入的数据
                    importData.data.forEach(item => {
                        this.saveData(item.key, item.data);
                    });
                    
                    resolve({ success: true, message: '数据导入成功' });
                } catch (error) {
                    reject({ success: false, message: '数据导入失败: ' + error.message });
                }
            };
            
            reader.onerror = () => {
                reject({ success: false, message: '文件读取失败' });
            };
            
            reader.readAsText(file);
        });
    }

    /**
     * 检查 localStorage 是否可用
     * @returns {boolean} - localStorage 是否可用
     */
    isStorageAvailable() {
        try {
            const testKey = this.prefix + 'test';
            localStorage.setItem(testKey, 'test');
            localStorage.removeItem(testKey);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * 获取 localStorage 当前使用量
     * @returns {Object} - 包含使用量和总容量的信息
     */
    getStorageInfo() {
        try {
            let used = 0;
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    used += localStorage[key].length * 2; // 每个字符占用2字节
                }
            }
            
            // 估算 localStorage 总容量（通常为5MB）
            const total = 5 * 1024 * 1024; // 5MB
            const usedMB = (used / (1024 * 1024)).toFixed(2);
            const totalMB = (total / (1024 * 1024)).toFixed(2);
            const percentUsed = ((used / total) * 100).toFixed(2);
            
            return {
                used: used,
                total: total,
                usedMB: usedMB,
                totalMB: totalMB,
                percentUsed: percentUsed
            };
        } catch (error) {
            console.error('获取存储信息失败:', error);
            return null;
        }
    }
}

// 创建全局实例
const dataManager = new DataManager();

// 添加到全局对象，方便在其他页面使用
window.dataManager = dataManager;

// 导出模块，支持模块化引入
try {
    module.exports = dataManager;
} catch (e) {
    // 非模块化环境忽略
}