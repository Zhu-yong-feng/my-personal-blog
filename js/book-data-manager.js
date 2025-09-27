/**
 * 书籍和笔记数据管理器
 * 负责处理书籍和笔记的数据存储、读取、添加、编辑和删除操作
 */

class BookDataManager {
    constructor() {
        // 存储键名
        this.BOOKS_STORAGE_KEY = 'personal_books';
        this.NOTES_STORAGE_KEY = 'personal_book_notes';
        this.VIEW_KEY = 'book_view_mode';
        this.CATEGORY_KEY = 'book_category_filter';
        this.PAGE_KEY = 'book_current_page';
        this.ITEMS_PER_PAGE = 12;
        
        // 分类映射
        this.categoryMap = {
            'fiction': '小说',
            'non-fiction': '非虚构',
            'self-help': '励志',
            'science': '科学',
            'history': '历史',
            'biography': '传记',
            'philosophy': '哲学',
            'art': '艺术'
        };
    }
    
    /**
     * 加载所有书籍数据
     * @returns {Array} 书籍数组
     */
    loadBooks() {
        try {
            const storedData = localStorage.getItem(this.BOOKS_STORAGE_KEY);
            if (storedData) {
                return JSON.parse(storedData);
            } else {
                // 如果没有数据，初始化示例数据
                return this.initializeSampleBooks();
            }
        } catch (error) {
            console.error('加载书籍数据失败:', error);
            // 返回示例数据作为备用
            return this.getSampleBooks();
        }
    }
    
    /**
     * 保存书籍数据
     * @param {Array} books - 书籍数组
     */
    saveBooks(books) {
        try {
            localStorage.setItem(this.BOOKS_STORAGE_KEY, JSON.stringify(books));
        } catch (error) {
            console.error('保存书籍数据失败:', error);
            alert('保存书籍数据失败，请稍后再试');
        }
    }
    
    /**
     * 加载指定书籍的所有笔记
     * @param {number} bookId - 书籍ID
     * @returns {Array} 笔记数组
     */
    loadNotes(bookId) {
        try {
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            if (storedData) {
                const allNotes = JSON.parse(storedData);
                return allNotes.filter(note => note.bookId === bookId);
            } else {
                // 如果没有数据，初始化示例笔记
                const sampleBooks = this.getSampleBooks();
                const sampleBook = sampleBooks.find(book => book.id === bookId);
                if (sampleBook) {
                    const allSampleNotes = this.generateSampleNotesForBooks(sampleBooks);
                    return allSampleNotes.filter(note => note.bookId === bookId);
                }
                return [];
            }
        } catch (error) {
            console.error('加载笔记数据失败:', error);
            return [];
        }
    }
    
    /**
     * 保存所有笔记数据
     * @param {Array} notes - 笔记数组
     */
    saveAllNotes(notes) {
        try {
            localStorage.setItem(this.NOTES_STORAGE_KEY, JSON.stringify(notes));
        } catch (error) {
            console.error('保存笔记数据失败:', error);
            alert('保存笔记数据失败，请稍后再试');
        }
    }
    
    /**
     * 添加新笔记
     * @param {Object} note - 笔记对象
     */
    addNote(note) {
        try {
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            let allNotes = storedData ? JSON.parse(storedData) : [];
            
            // 为笔记添加ID和时间戳
            const newNote = {
                ...note,
                id: Date.now(),
                createdAt: new Date().toISOString()
            };
            
            allNotes.push(newNote);
            this.saveAllNotes(allNotes);
            return newNote;
        } catch (error) {
            console.error('添加笔记失败:', error);
            alert('添加笔记失败，请稍后再试');
            return null;
        }
    }
    
    /**
     * 更新笔记
     * @param {Object} updatedNote - 更新后的笔记对象
     */
    updateNote(updatedNote) {
        try {
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            if (!storedData) return false;
            
            let allNotes = JSON.parse(storedData);
            const index = allNotes.findIndex(note => note.id === updatedNote.id);
            
            if (index !== -1) {
                allNotes[index] = { ...allNotes[index], ...updatedNote, updatedAt: new Date().toISOString() };
                this.saveAllNotes(allNotes);
                return true;
            }
            return false;
        } catch (error) {
            console.error('更新笔记失败:', error);
            alert('更新笔记失败，请稍后再试');
            return false;
        }
    }
    
    /**
     * 删除笔记
     * @param {number} noteId - 笔记ID
     */
    deleteNote(noteId) {
        try {
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            if (!storedData) return false;
            
            let allNotes = JSON.parse(storedData);
            const filteredNotes = allNotes.filter(note => note.id !== noteId);
            
            if (filteredNotes.length !== allNotes.length) {
                this.saveAllNotes(filteredNotes);
                return true;
            }
            return false;
        } catch (error) {
            console.error('删除笔记失败:', error);
            alert('删除笔记失败，请稍后再试');
            return false;
        }
    }
    
    /**
     * 获取指定ID的书籍
     * @param {number} bookId - 书籍ID
     * @returns {Object|null} 书籍对象或null
     */
    getBookById(bookId) {
        const books = this.loadBooks();
        return books.find(book => book.id === bookId) || null;
    }
    
    /**
     * 获取指定ID的笔记
     * @param {number} noteId - 笔记ID
     * @returns {Object|null} 笔记对象或null
     */
    getNoteById(noteId) {
        try {
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            if (!storedData) return null;
            
            const allNotes = JSON.parse(storedData);
            return allNotes.find(note => note.id === noteId) || null;
        } catch (error) {
            console.error('获取笔记失败:', error);
            return null;
        }
    }
    
    /**
     * 添加新书籍
     * @param {Object} book - 书籍对象
     * @returns {Object} 添加后的书籍对象
     */
    addBook(book) {
        try {
            const books = this.loadBooks();
            const newBook = {
                ...book,
                id: Date.now(),
                createdAt: new Date().toISOString()
            };
            
            books.unshift(newBook);
            this.saveBooks(books);
            return newBook;
        } catch (error) {
            console.error('添加书籍失败:', error);
            alert('添加书籍失败，请稍后再试');
            return null;
        }
    }
    
    /**
     * 更新书籍信息
     * @param {Object} updatedBook - 更新后的书籍对象
     * @returns {boolean} 是否更新成功
     */
    updateBook(updatedBook) {
        try {
            const books = this.loadBooks();
            const index = books.findIndex(book => book.id === updatedBook.id);
            
            if (index !== -1) {
                books[index] = { ...books[index], ...updatedBook, updatedAt: new Date().toISOString() };
                this.saveBooks(books);
                return true;
            }
            return false;
        } catch (error) {
            console.error('更新书籍失败:', error);
            alert('更新书籍失败，请稍后再试');
            return false;
        }
    }
    
    /**
     * 删除书籍及其所有笔记
     * @param {number} bookId - 书籍ID
     * @returns {boolean} 是否删除成功
     */
    deleteBook(bookId) {
        try {
            // 删除书籍
            let books = this.loadBooks();
            const filteredBooks = books.filter(book => book.id !== bookId);
            
            if (filteredBooks.length === books.length) {
                return false;
            }
            
            this.saveBooks(filteredBooks);
            
            // 删除该书籍的所有笔记
            const storedData = localStorage.getItem(this.NOTES_STORAGE_KEY);
            if (storedData) {
                let allNotes = JSON.parse(storedData);
                const filteredNotes = allNotes.filter(note => note.bookId !== bookId);
                this.saveAllNotes(filteredNotes);
            }
            
            return true;
        } catch (error) {
            console.error('删除书籍失败:', error);
            alert('删除书籍失败，请稍后再试');
            return false;
        }
    }
    
    /**
     * 获取过滤后的书籍列表
     * @param {string} category - 分类，'all'表示所有分类
     * @returns {Array} 过滤后的书籍数组
     */
    getFilteredBooks(category = 'all') {
        const books = this.loadBooks();
        if (category === 'all') {
            return books;
        } else {
            return books.filter(book => book.category === category);
        }
    }
    
    /**
     * 获取分页后的书籍列表
     * @param {Array} books - 书籍数组
     * @param {number} page - 页码
     * @returns {Array} 分页后的书籍数组
     */
    getPagedBooks(books, page = 1) {
        const startIndex = (page - 1) * this.ITEMS_PER_PAGE;
        const endIndex = startIndex + this.ITEMS_PER_PAGE;
        return books.slice(startIndex, endIndex);
    }
    
    /**
     * 计算总页数
     * @param {Array} items - 项目数组
     * @returns {number} 总页数
     */
    getTotalPages(items) {
        return Math.ceil(items.length / this.ITEMS_PER_PAGE);
    }
    
    /**
     * 加载用户偏好设置
     * @returns {Object} 用户偏好设置对象
     */
    loadUserPreferences() {
        try {
            return {
                viewMode: localStorage.getItem(this.VIEW_KEY) || 'card',
                categoryFilter: localStorage.getItem(this.CATEGORY_KEY) || 'all',
                currentPage: parseInt(localStorage.getItem(this.PAGE_KEY)) || 1
            };
        } catch (error) {
            console.error('加载用户偏好设置失败:', error);
            return {
                viewMode: 'card',
                categoryFilter: 'all',
                currentPage: 1
            };
        }
    }
    
    /**
     * 保存用户偏好设置
     * @param {Object} preferences - 用户偏好设置对象
     */
    saveUserPreferences(preferences) {
        try {
            if (preferences.viewMode !== undefined) {
                localStorage.setItem(this.VIEW_KEY, preferences.viewMode);
            }
            if (preferences.categoryFilter !== undefined) {
                localStorage.setItem(this.CATEGORY_KEY, preferences.categoryFilter);
            }
            if (preferences.currentPage !== undefined) {
                localStorage.setItem(this.PAGE_KEY, preferences.currentPage.toString());
            }
        } catch (error) {
            console.error('保存用户偏好设置失败:', error);
        }
    }
    
    /**
     * 初始化示例书籍数据
     * @returns {Array} 示例书籍数组
     */
    initializeSampleBooks() {
        const sampleBooks = this.getSampleBooks();
        this.saveBooks(sampleBooks);
        
        // 生成并保存示例笔记
        const sampleNotes = this.generateSampleNotesForBooks(sampleBooks);
        this.saveAllNotes(sampleNotes);
        
        return sampleBooks;
    }
    
    /**
     * 获取示例书籍数据
     * @returns {Array} 示例书籍数组
     */
    getSampleBooks() {
        return [
            {
                id: 1001,
                title: '百年孤独',
                author: '加西亚·马尔克斯',
                publisher: '南海出版公司',
                category: 'fiction',
                categoryName: '小说',
                rating: 5,
                progress: 100,
                coverId: 11,
                summary: '《百年孤独》是哥伦比亚作家加西亚·马尔克斯创作的长篇小说，该作品描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰，反映了拉丁美洲一个世纪以来风云变幻的历史。',
                readDate: '2023-05-15'
            },
            {
                id: 1002,
                title: '原则',
                author: '雷·达里奥',
                publisher: '中信出版社',
                category: 'self-help',
                categoryName: '励志',
                rating: 4,
                progress: 100,
                coverId: 12,
                summary: '《原则》是桥水基金创始人雷·达里奥的人生经验之作，分享了他的生活和工作原则，帮助读者应对生活中的各种挑战。',
                readDate: '2023-07-22'
            },
            {
                id: 1003,
                title: '时间简史',
                author: '史蒂芬·霍金',
                publisher: '湖南科学技术出版社',
                category: 'science',
                categoryName: '科学',
                rating: 5,
                progress: 75,
                coverId: 13,
                summary: '《时间简史》是英国物理学家史蒂芬·霍金创作的科普著作，讲述了关于宇宙本性的最前沿知识，包括宇宙图像、空间和时间、膨胀的宇宙等内容。',
                readDate: '2023-10-08'
            },
            {
                id: 1004,
                title: '人类简史',
                author: '尤瓦尔·赫拉利',
                publisher: '中信出版社',
                category: 'history',
                categoryName: '历史',
                rating: 4,
                progress: 100,
                coverId: 14,
                summary: '《人类简史》从十万年前有生命迹象开始，讲述了人类如何跃居地球生物链顶端，成为地球的主宰。',
                readDate: '2023-01-15'
            },
            {
                id: 1005,
                title: '乡土中国',
                author: '费孝通',
                publisher: '上海人民出版社',
                category: 'non-fiction',
                categoryName: '非虚构',
                rating: 5,
                progress: 85,
                coverId: 15,
                summary: '《乡土中国》是费孝通著述的一部研究中国农村的作品，对中国传统社会结构进行了深入分析。',
                readDate: '2023-09-30'
            },
            {
                id: 1006,
                title: '被讨厌的勇气',
                author: '岸见一郎',
                publisher: '机械工业出版社',
                category: 'self-help',
                categoryName: '励志',
                rating: 4,
                progress: 100,
                coverId: 16,
                summary: '《被讨厌的勇气》是一本关于自我启发的心理学著作，以对话形式阐述了阿德勒心理学的核心思想。',
                readDate: '2023-06-18'
            },
            {
                id: 1007,
                title: '活着',
                author: '余华',
                publisher: '作家出版社',
                category: 'fiction',
                categoryName: '小说',
                rating: 5,
                progress: 100,
                coverId: 17,
                summary: '《活着》讲述了农村人福贵悲惨的人生遭遇。福贵本是个阔少爷，可他嗜赌如命，终于赌光了家业，一贫如洗。他的父亲被他活活气死，母亲则在穷困中患了重病，福贵前去求药，却在途中被国民党抓去当壮丁。',
                readDate: '2023-04-10'
            },
            {
                id: 1008,
                title: '围城',
                author: '钱钟书',
                publisher: '人民文学出版社',
                category: 'fiction',
                categoryName: '小说',
                rating: 4,
                progress: 90,
                coverId: 18,
                summary: '《围城》是钱钟书所著的长篇小说，是中国现代文学史上一部风格独特的讽刺小说。被誉为"新儒林外史"。小说的主人公方鸿渐是个从中国南方乡绅家庭走出的青年人，迫于家庭压力与同乡周家女子订亲。但在其上大学期间，周氏患病早亡。准岳父周先生被方所写的唁电感动，资助他出国求学。',
                readDate: '2023-08-25'
            },
            {
                id: 1009,
                title: '解忧杂货店',
                author: '东野圭吾',
                publisher: '南海出版公司',
                category: 'fiction',
                categoryName: '小说',
                rating: 4,
                progress: 100,
                coverId: 19,
                summary: '《解忧杂货店》是日本作家东野圭吾写作的长篇小说。该书讲述了在僻静的街道旁有一家杂货店，收到烦恼咨询的信后，第二天就会在店后的牛奶箱里得到回答：因男友身患绝症，年轻女孩月兔在爱情与梦想间徘徊；松冈克郎为了音乐梦想离家漂泊，却在现实中寸步难行；少年浩介面临家庭巨变，挣扎在亲情与未来的迷茫中……他们将困惑写成信投进杂货店，奇妙的事情随即不断发生。',
                readDate: '2023-03-12'
            },
            {
                id: 1010,
                title: '三体',
                author: '刘慈欣',
                publisher: '重庆出版社',
                category: 'science',
                categoryName: '科学',
                rating: 5,
                progress: 100,
                coverId: 20,
                summary: '《三体》是刘慈欣创作的长篇科幻小说系列，由《三体》、《三体Ⅱ·黑暗森林》、《三体Ⅲ·死神永生》组成，第一部于2006年5月起在《科幻世界》杂志上连载，第二部于2008年5月首次出版，第三部则于2010年11月出版。作品讲述了地球人类文明和三体文明的信息交流、生死搏杀及两个文明在宇宙中的兴衰历程。',
                readDate: '2023-11-05'
            },
            {
                id: 1011,
                title: '明朝那些事儿',
                author: '当年明月',
                publisher: '浙江人民出版社',
                category: 'history',
                categoryName: '历史',
                rating: 4,
                progress: 60,
                coverId: 21,
                summary: '《明朝那些事儿》是当年明月创作的一部历史小说，主要讲述的是从1344年到1644年这三百年间关于明朝的一些事情，以史料为基础，以年代和具体人物为主线，并加入了小说的笔法，语言幽默风趣。对明朝十七帝和其他王公权贵和小人物的命运进行全景展示，尤其对官场政治、战争、帝王心术着墨最多，并加入对当时政治经济制度、人伦道德的演义。',
                readDate: '2023-02-18'
            },
            {
                id: 1012,
                title: '中国哲学简史',
                author: '冯友兰',
                publisher: '北京大学出版社',
                category: 'philosophy',
                categoryName: '哲学',
                rating: 5,
                progress: 95,
                coverId: 22,
                summary: '《中国哲学简史》是冯友兰先生于1947年在美国宾夕法尼亚大学讲授中国哲学史的英文讲稿，后经整理，于1948年由麦克米伦公司出版。此书一出，立即成为西方人了解和学习中国哲学的首选入门书。其后又有法文、意大利文、西班牙文、南斯拉夫文、日文等译本出版。多年来，这部专著一直是世界各大学中国哲学的通用教材，在西方影响很大。',
                readDate: '2023-07-08'
            },
            {
                id: 1013,
                title: '艺术的故事',
                author: '贡布里希',
                publisher: '广西美术出版社',
                category: 'art',
                categoryName: '艺术',
                rating: 5,
                progress: 40,
                coverId: 23,
                summary: '《艺术的故事》是英国艺术史家贡布里希爵士的著作，被认为是艺术史领域的经典之作。该书从史前艺术讲起，直到现代艺术，系统地介绍了西方艺术的发展历程。贡布里希以其独特的叙述方式，将艺术史与历史、文化、社会背景相结合，使读者能够深入理解艺术作品的意义和价值。',
                readDate: '2023-10-20'
            },
            {
                id: 1014,
                title: '乔布斯传',
                author: '沃尔特·艾萨克森',
                publisher: '中信出版社',
                category: 'biography',
                categoryName: '传记',
                rating: 4,
                progress: 100,
                coverId: 24,
                summary: '《史蒂夫·乔布斯传》是美国作家沃尔特·艾萨克森为史蒂夫·乔布斯所著的传记，于2011年10月24日出版。该传记由乔布斯本人授权，艾萨克森在两年多的时间里与乔布斯进行了40多次面对面访谈，对乔布斯的家人、朋友、竞争对手、同事进行了100多次采访，获得了大量的第一手资料。',
                readDate: '2023-01-05'
            },
            {
                id: 1015,
                title: '追风筝的人',
                author: '卡勒德·胡赛尼',
                publisher: '上海人民出版社',
                category: 'fiction',
                categoryName: '小说',
                rating: 4,
                progress: 100,
                coverId: 25,
                summary: '《追风筝的人》是美籍阿富汗作家卡勒德·胡赛尼的第一部长篇小说，于2003年出版。讲述了12岁的阿富汗富家少爷阿米尔与他父亲仆人儿子哈桑之间的友情故事，作者以温暖细腻的笔法勾勒人性的本质与救赎，读来令人荡气回肠。',
                readDate: '2023-05-28'
            },
            {
                id: 1016,
                title: '论语译注',
                author: '杨伯峻',
                publisher: '中华书局',
                category: 'philosophy',
                categoryName: '哲学',
                rating: 5,
                progress: 70,
                coverId: 26,
                summary: '《论语》是儒家学派的经典著作之一，由孔子的弟子及其再传弟子编撰而成。它以语录体和对话文体为主，记录了孔子及其弟子言行，集中体现了孔子的政治主张、伦理思想、道德观念及教育原则等。杨伯峻的《论语译注》是目前公认的较好的《论语》注本之一。',
                readDate: '2023-09-15'
            },
            {
                id: 1017,
                title: '思考，快与慢',
                author: '丹尼尔·卡尼曼',
                publisher: '中信出版社',
                category: 'non-fiction',
                categoryName: '非虚构',
                rating: 4,
                progress: 85,
                coverId: 27,
                summary: '《思考，快与慢》是诺贝尔经济学奖得主丹尼尔·卡尼曼的代表作。作者将人类的思考模式分为快思考和慢思考两种系统，系统1是依赖直觉的、无意识的思考系统，系统2是需要主动控制的、有意识的思考系统。书中介绍了很多经典有趣的行为实验，指出我们在什么情况下可以相信自己的直觉，什么时候不能相信；指导我们如何在商场、职场和个人生活中做出更好的选择，以及如何运用不同技巧来避免那些常常使我们陷入麻烦的思维失误。',
                readDate: '2023-06-10'
            },
            {
                id: 1018,
                title: '梦的解析',
                author: '西格蒙德·弗洛伊德',
                publisher: '国际文化出版公司',
                category: 'non-fiction',
                categoryName: '非虚构',
                rating: 4,
                progress: 65,
                coverId: 28,
                summary: '《梦的解析》是弗洛伊德的经典著作，出版于1899年。该书开创了弗洛伊德的"梦的解析"理论，被作者本人描述为"理解潜意识心理过程的捷径"。该书引入了本我概念，描述了弗洛伊德的潜意识理论，用于解释梦。弗洛伊德认为，梦是潜意识欲望的满足，人在清醒的状态中可以有效地压抑潜意识，使那些违背道德习俗的欲望不能为所欲为。但当人进入睡眠状态或放松状态时，有些欲望就会避开潜意识的检查作用，偷偷地浮出意识层面，以各种各样的形象表现自己，这就是梦的形成。',
                readDate: '2023-08-05'
            },
            {
                id: 1019,
                title: '毛泽东选集',
                author: '毛泽东',
                publisher: '人民出版社',
                category: 'non-fiction',
                categoryName: '非虚构',
                rating: 5,
                progress: 50,
                coverId: 29,
                summary: '《毛泽东选集》是毛泽东思想的重要载体，是毛泽东思想的集中展现，亦是对20世纪的中国影响最大的书籍之一。建国后出版的《毛泽东选集》一至四卷，收录了毛泽东同志在中国革命各个时期的重要著作。这些著作，集中体现了马克思列宁主义普遍真理同中国革命具体实践相结合的产物——毛泽东思想。',
                readDate: '2023-03-25'
            },
            {
                id: 1020,
                title: '哈利·波特与魔法石',
                author: 'J.K.罗琳',
                publisher: '人民文学出版社',
                category: 'fiction',
                categoryName: '小说',
                rating: 5,
                progress: 100,
                coverId: 30,
                summary: '《哈利·波特与魔法石》是英国女作家J.K.罗琳创作的长篇小说，是哈利·波特系列小说的第一部。该书讲述了自幼父母双亡的孤儿哈利·波特收到魔法学校霍格沃茨的邀请，前去学习魔法，之后遭遇的一系列历险。',
                readDate: '2023-12-01'
            }
        ];
    }
    
    /**
     * 为书籍生成示例笔记
     * @param {Array} books - 书籍数组
     * @returns {Array} 笔记数组
     */
    generateSampleNotesForBooks(books) {
        const allNotes = [];
        let noteId = 2000;
        
        // 为每本书生成10-15条笔记
        books.forEach(book => {
            const noteCount = 10 + Math.floor(Math.random() * 6); // 10-15条笔记
            
            for (let i = 0; i < noteCount; i++) {
                let content = '';
                let createdDate = this.generateRandomDate(book.readDate);
                
                // 根据书籍类型和内容生成不同的笔记内容
                switch (book.id) {
                    case 1001: // 百年孤独
                        const solitudeTopics = [
                            '"生命中真正重要的不是你遭遇了什么，而是你记住了什么，以及你是如何铭记的。" 这句话真的很有深意，让我思考了很久关于记忆和人生的关系。',
                            '布恩迪亚家族的孤独似乎是一种宿命，每个人都在孤独中挣扎，却又无法摆脱。这种循环让人感到无奈但又真实。',
                            '马尔克斯的魔幻现实主义写作手法太独特了，把现实和奇幻完美融合，让人分不清哪些是真实哪些是幻想。',
                            '马孔多的兴衰史其实也是整个拉丁美洲历史的缩影，充满了荒诞和悲剧色彩。',
                            '奥雷里亚诺上校不断制作小金鱼又熔化的过程，象征着他内心的空虚和对重复生活的厌倦。',
                            '乌尔苏拉是整个家族的支柱，她的坚韧和智慧让人敬佩，但她最终也无法阻止家族的衰落。',
                            '"时间是个圆圈"的概念在书中多次出现，这种循环时间观与西方线性时间观形成了鲜明对比。',
                            '书中的人物命名非常有特点，很多重复的名字暗示着家族命运的循环。',
                            '梅尔基亚德斯的手稿象征着知识和命运，只有当家族最后一个人理解它时，整个家族才得以解脱。',
                            '孤独是人类永恒的主题，这本书让我更深刻地理解了孤独的本质和意义。',
                            '马尔克斯对细节的描写非常细腻，每一个场景都栩栩如生，仿佛身临其境。',
                            '爱情在这本书中总是以悲剧收场，似乎爱情也无法治愈人内心的孤独。',
                            '这本书的叙事节奏很慢，但正是这种缓慢让读者能够沉浸在那个独特的世界中。',
                            '魔幻现实主义不仅仅是一种写作手法，更是一种看待世界的方式。'
                        ];
                        content = solitudeTopics[i % solitudeTopics.length];
                        break;
                        
                    case 1002: // 原则
                        const principleTopics = [
                            '"痛苦+反思=进步" 这句话太有道理了！只有经历痛苦并从中反思，我们才能真正成长。',
                            '达里奥提出的"头脑开放"原则对我很有启发，我们应该学会接受不同的观点和意见。',
                            '书中提到的"极度求真"和"极度透明"的企业文化虽然严格，但确实能提高效率。',
                            '生活原则和工作原则其实是相通的，很多原则可以应用到生活的各个方面。',
                            '达里奥把生活看作是一场游戏，我们需要了解游戏规则并不断提高自己的能力。',
                            '决策树的概念很实用，可以帮助我们在面对复杂问题时做出更明智的选择。',
                            '接受现实并应对现实是成功的关键，抱怨和逃避解决不了任何问题。',
                            '书中提到的"可信度加权决策"方法很有创意，可以综合不同人的观点做出更好的决策。',
                            '达里奥的经历告诉我们，失败并不可怕，重要的是从失败中学习并重新站起来。',
                            '原则不是一成不变的，我们需要根据实际情况不断调整和完善自己的原则。',
                            '这本书让我意识到，成功是有方法的，通过不断学习和实践，我们可以提高自己成功的概率。',
                            '达里奥强调的"进化"概念非常重要，个人和组织都需要不断进化才能适应变化的环境。',
                            '清晰的目标和明确的原则是成功的基础，没有这些，我们很容易迷失方向。',
                            '这本书中的很多原则看起来简单，但真正实践起来并不容易，需要不断的努力和坚持。'
                        ];
                        content = principleTopics[i % principleTopics.length];
                        break;
                        
                    case 1003: // 时间简史
                        const timeTopics = [
                            '黑洞的概念太神奇了！连光都无法逃脱它的引力，时间在黑洞附近也会变慢。',
                            '霍金用简单易懂的语言解释了复杂的宇宙学概念，让普通人也能了解宇宙的奥秘。',
                            '宇宙大爆炸理论认为宇宙起源于一个奇点，这种想法既疯狂又令人着迷。',
                            '时间箭头的概念很有趣，为什么时间总是从过去流向未来？',
                            '量子力学和相对论之间的矛盾是现代物理学的一大难题，霍金试图在书中找到解决方法。',
                            '多维空间的概念超出了我们的日常经验，但在理论物理学中却是必要的。',
                            '宇宙的命运是什么？会一直膨胀下去还是最终会收缩？这个问题目前还没有确定的答案。',
                            '人存原理认为，我们之所以看到宇宙是现在这个样子，是因为如果它不是这样，我们就不会存在来观察它。',
                            '霍金的勇气和毅力令人敬佩，尽管身体残疾，但他的思维却自由地探索着宇宙的最深处。',
                            '这本书让我意识到，我们对宇宙的了解还非常有限，还有很多未知的领域等待我们去探索。',
                            '时间旅行是否可能？霍金在书中讨论了这个有趣的问题，虽然目前看来可能性很小。',
                            '为什么宇宙会存在？这是一个哲学和科学都试图回答的终极问题。',
                            '量子纠缠现象挑战了我们对空间和时间的传统理解，爱因斯坦称之为"幽灵般的超距作用"。',
                            '弦理论试图统一自然界的四种基本力，虽然还没有被实验证实，但却是很有希望的理论。'
                        ];
                        content = timeTopics[i % timeTopics.length];
                        break;
                        
                    default: // 为其他书籍生成通用笔记
                        const commonTopics = [
                            `今天读了《${book.title}》的第${Math.floor(Math.random() * 100) + 1}页，对${Math.random() > 0.5 ? '其中的一个观点' : '书中的一个人物'}有了新的理解。`,
                            `《${book.title}》这本书的写作风格很有特点，${Math.random() > 0.5 ? '语言优美' : '情节紧凑'}，让人不忍释卷。`,
                            `书中提到的${Math.random() > 0.5 ? '一个案例' : '一个故事'}让我联想到了自己的生活经历，很有共鸣。`,
                            `${book.author}在书中提出的观点很有启发性，改变了我对${Math.random() > 0.5 ? '这个问题' : '这种现象'}的看法。`,
                            `今天读到的内容让我思考了很多，关于${Math.random() > 0.5 ? '人生的意义' : '成功的定义'}，我似乎有了一些新的感悟。`,
                            `这本书中的${Math.random() > 0.5 ? '这句名言' : '这段描述'}真的很经典："${this.generateRandomQuote()}"`,
                            `读《${book.title}》让我意识到，${Math.random() > 0.5 ? '知识的重要性' : '思考的价值'}是无法用金钱衡量的。`,
                            `${book.title}是一本值得反复阅读的书，每次重读都会有新的收获和体会。`,
                            `书中的${Math.random() > 0.5 ? '主人公' : '某个角色'}的经历让我深受感动，他的${Math.random() > 0.5 ? '坚持' : '勇气'}值得我学习。`,
                            `读完今天的内容，我决定要${Math.random() > 0.5 ? '改变自己的一些习惯' : '尝试新的方法'}，希望能有所进步。`,
                            `《${book.title}》这本书的结构很巧妙，${Math.random() > 0.5 ? '情节跌宕起伏' : '论证层层深入'}，非常吸引人。`,
                            `${book.author}的知识面很广，在书中引用了很多${Math.random() > 0.5 ? '经典著作' : '科学研究'}的内容，让我受益匪浅。`,
                            `今天读到的内容让我感到很震撼，原来${Math.random() > 0.5 ? '这个世界' : '人性'}还有这样的一面。`,
                            `读完《${book.title}》的前${Math.floor(Math.random() * 5) + 1}章，我已经被深深地吸引了，迫不及待地想知道后面的内容。`
                        ];
                        content = commonTopics[i % commonTopics.length];
                }
                
                allNotes.push({
                    id: noteId++,
                    bookId: book.id,
                    content: content,
                    createdAt: createdDate
                });
            }
        });
        
        return allNotes;
    }
    
    /**
     * 生成随机日期
     * @param {string} baseDate - 基准日期
     * @returns {string} ISO格式的日期字符串
     */
    generateRandomDate(baseDate) {
        const base = new Date(baseDate);
        // 在基准日期前后30天内生成随机日期
        const randomDays = Math.floor(Math.random() * 61) - 30;
        const randomDate = new Date(base);
        randomDate.setDate(base.getDate() + randomDays);
        
        // 生成随机时间
        const hours = Math.floor(Math.random() * 24);
        const minutes = Math.floor(Math.random() * 60);
        const seconds = Math.floor(Math.random() * 60);
        
        randomDate.setHours(hours, minutes, seconds);
        return randomDate.toISOString();
    }
    
    /**
     * 生成随机引用
     * @returns {string} 随机引用内容
     */
    generateRandomQuote() {
        const quotes = [
            '书是人类进步的阶梯。',
            '读万卷书，行万里路。',
            '知识就是力量。',
            '学而不思则罔，思而不学则殆。',
            '温故而知新，可以为师矣。',
            '纸上得来终觉浅，绝知此事要躬行。',
            '书犹药也，善读之可以医愚。',
            '读书破万卷，下笔如有神。',
            '腹有诗书气自华。',
            '书籍是屹立在时间的汪洋大海中的灯塔。',
            '生活里没有书籍，就好像没有阳光；智慧里没有书籍，就好像鸟儿没有翅膀。',
            '书籍是人类思想的宝库。',
            '读书是在别人思想的帮助下，建立起自己的思想。',
            '读书越多，越感到腹中空虚。',
            '书籍是朋友，虽然没有热情，但是非常忠实。'
        ];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
}

// 创建全局实例
window.bookDataManager = new BookDataManager();