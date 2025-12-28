
// حالة التطبيق
const state = {
    currentPage: 'home',
    currentCompany: null,
    currentPhone: null,
    favorites: [],
    compare: [],
    user: null,
    users: JSON.parse(localStorage.getItem('users')) || [],
    searchQuery: ''
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// تهيئة التطبيق
function initializeApp() {
    // تحميل المستخدم من التخزين المحلي
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        state.user = JSON.parse(savedUser);
        loadUserData();
    }
    
    // تحديث واجهة المستخدم
    updateUserUI();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
    
    // عرض الصفحة الرئيسية مباشرة
    showPage('home');
}

// تحميل بيانات المستخدم
function loadUserData() {
    if (state.user) {
        const userData = state.users.find(u => u.email === state.user.email);
        if (userData) {
            state.favorites = userData.favorites || [];
            state.compare = userData.compare || [];
        }
    } else {
        state.favorites = [];
        state.compare = [];
    }
    saveUserData();
}

// حفظ بيانات المستخدم
function saveUserData() {
    if (state.user) {
        const userIndex = state.users.findIndex(u => u.email === state.user.email);
        if (userIndex > -1) {
            state.users[userIndex].favorites = state.favorites;
            state.users[userIndex].compare = state.compare;
        }
        localStorage.setItem('users', JSON.stringify(state.users));
        localStorage.setItem('currentUser', JSON.stringify(state.user));
    }
}

// تحديث واجهة المستخدم
function updateUserUI() {
    const userInfo = document.getElementById('user-info');
    const authBtn = document.getElementById('auth-btn');
    const userName = document.getElementById('user-name');
    
    if (state.user && userName) {
        userName.textContent = state.user.name;
        if (userInfo) userInfo.classList.remove('hidden');
        if (authBtn) authBtn.classList.add('hidden');
        updateBadges();
    } else {
        if (userInfo) userInfo.classList.add('hidden');
        if (authBtn) authBtn.classList.remove('hidden');
    }
}

// تحديث العلامات
function updateBadges() {
    const favBadge = document.getElementById('favorites-badge');
    const compareBadge = document.getElementById('compare-badge');
    
    if (favBadge) {
        if (state.favorites.length > 0) {
            favBadge.textContent = state.favorites.length;
            favBadge.style.display = 'flex';
        } else {
            favBadge.style.display = 'none';
        }
    }
    
    if (compareBadge) {
        if (state.compare.length > 0) {
            compareBadge.textContent = state.compare.length;
            compareBadge.style.display = 'flex';
        } else {
            compareBadge.style.display = 'none';
        }
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // التنقل بين الصفحات
    document.querySelectorAll('.nav-link, .footer-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.closest('a').dataset.page;
            if (page) showPage(page);
        });
    });

    // زر استعراض الشركات
    document.querySelector('.cta-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('companies');
    });

    // البحث
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && searchInput.value.trim()) {
                performSearch(searchInput.value);
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput && searchInput.value.trim()) {
                performSearch(searchInput.value);
            }
        });
    }

    // البحث في المقارنة
    const compareSearch = document.getElementById('compare-search');
    if (compareSearch) {
        compareSearch.addEventListener('input', handleCompareSearch);
    }

    // الأزرار العامة
    document.getElementById('back-to-companies')?.addEventListener('click', () => {
        showPage('companies');
    });

    document.getElementById('back-to-company')?.addEventListener('click', () => {
        if (state.currentCompany) {
            showCompanyDetails(state.currentCompany.id);
        } else {
            showPage('companies');
        }
    });

    // مسح المفضلة
    document.getElementById('clear-favorites')?.addEventListener('click', clearFavorites);

    // إدارة المقارنة
    document.getElementById('clear-comparison')?.addEventListener('click', clearComparison);
    document.getElementById('download-comparison')?.addEventListener('click', downloadComparison);

    // المستخدم
    document.getElementById('auth-btn')?.addEventListener('click', showAuthModal);
    document.getElementById('logout-btn')?.addEventListener('click', logout);
    document.getElementById('close-auth-modal')?.addEventListener('click', hideAuthModal);

    // علامات التبويب في المودال
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', switchTab);
    });

    // أزرار تسجيل الدخول والتسجيل
    document.querySelector('.login-btn')?.addEventListener('click', handleLogin);
    document.querySelector('.register-btn')?.addEventListener('click', handleRegister);

    // إغلاق المودال بالنقر خارجها
    document.getElementById('auth-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'auth-modal') {
            hideAuthModal();
        }
    });

    // إغلاق اقتراحات البحث بالنقر خارجها
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            hideSuggestions();
        }
        if (!e.target.closest('.search-to-compare')) {
            hideCompareSuggestions();
        }
    });
    
    // مستمع مركزي للأحداث الديناميكية
    document.addEventListener('click', handleClickEvents);
}

// معالج النقرات المركزية
function handleClickEvents(e) {
    const target = e.target;
    
    // المفضلة
    const favoriteBtn = target.closest('.favorite-btn');
    if (favoriteBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = favoriteBtn.dataset.phoneId;
        if (phoneId) toggleFavorite(phoneId);
        return;
    }
    
    // المقارنة
    const compareBtn = target.closest('.compare-btn');
    if (compareBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = compareBtn.dataset.phoneId;
        if (phoneId) addToCompare(phoneId);
        return;
    }
    
    // عرض تفاصيل الهاتف
    const detailsBtn = target.closest('.view-details-btn');
    if (detailsBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = detailsBtn.dataset.phoneId;
        if (phoneId) showPhoneDetails(phoneId);
        return;
    }
    
    // عرض تفاصيل الشركة
    const companyCard = target.closest('.company-card');
    const companyBtn = target.closest('.view-company-btn');
    if (companyCard || companyBtn) {
        e.preventDefault();
        e.stopPropagation();
        const element = companyCard || companyBtn;
        const companyId = element.dataset.companyId;
        if (companyId) showCompanyDetails(companyId);
        return;
    }
    
    // إزالة من المفضلة في صفحة المفضلة
    const removeBtn = target.closest('.remove-btn');
    if (removeBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = removeBtn.dataset.phoneId;
        if (phoneId) toggleFavorite(phoneId);
        return;
    }
    
    // إزالة من المقارنة في صفحة المقارنة
    const removeCompareBtn = target.closest('.remove-compare');
    if (removeCompareBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = removeCompareBtn.dataset.phoneId;
        if (phoneId) addToCompare(phoneId);
        return;
    }
    
    // إضافة للمقارنة من البحث
    const addToCompareBtn = target.closest('.add-to-compare-btn');
    if (addToCompareBtn) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = addToCompareBtn.dataset.phoneId;
        if (phoneId) {
            addToCompare(phoneId);
            hideCompareSuggestions();
            const compareSearch = document.getElementById('compare-search');
            if (compareSearch) compareSearch.value = '';
        }
        return;
    }
    
    // عرض التفاصيل من الاقتراحات
    const suggestionItem = target.closest('.suggestion-item');
    if (suggestionItem && !target.closest('.add-to-compare-btn')) {
        e.preventDefault();
        e.stopPropagation();
        const phoneId = suggestionItem.dataset.phoneId;
        if (phoneId) {
            showPhoneDetails(phoneId);
            hideSuggestions();
            hideCompareSuggestions();
            const searchInput = document.getElementById('search-input');
            const compareSearch = document.getElementById('compare-search');
            if (searchInput) searchInput.value = '';
            if (compareSearch) compareSearch.value = '';
        }
        return;
    }
    
    // إضافة هاتف للمقارنة من الصفحة الرئيسية
    const addPhonePlaceholder = target.closest('.add-phone-placeholder');
    if (addPhonePlaceholder) {
        const compareSearch = document.getElementById('compare-search');
        if (compareSearch) compareSearch.focus();
        return;
    }
}

// تبديل علامات التبويب
function switchTab(e) {
    const tabName = e.target.dataset.tab;
    
    // تحديث الأزرار
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // تحديث المحتوى
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// تسجيل الدخول
function handleLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showNotification('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    const user = state.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        showNotification('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
        return;
    }
    
    // تسجيل الدخول الناجح
    state.user = {
        name: user.name,
        email: user.email,
        phone: user.phone
    };
    
    loadUserData();
    updateUserUI();
    hideAuthModal();
    showNotification('تم تسجيل الدخول بنجاح!', 'success');
    
    // تحديث الصفحة الحالية
    if (state.currentPage === 'favorites' || state.currentPage === 'compare') {
        showPage(state.currentPage);
    }
}

// إنشاء حساب
function handleRegister() {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const phone = document.getElementById('register-phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // التحقق من البيانات
    if (!name || !email || !phone || !password || !confirmPassword) {
        showNotification('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('كلمتا المرور غير متطابقتين', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('البريد الإلكتروني غير صالح', 'error');
        return;
    }
    
    if (!validatePhone(phone)) {
        showNotification('رقم الهاتف غير صالح', 'error');
        return;
    }
    
    // التحقق من وجود المستخدم
    if (state.users.some(u => u.email === email)) {
        showNotification('البريد الإلكتروني مسجل بالفعل', 'error');
        return;
    }
    
    // إنشاء حساب جديد
    const newUser = {
        name,
        email,
        phone,
        password,
        favorites: [],
        compare: [],
        joined: new Date().toISOString()
    };
    
    state.users.push(newUser);
    state.user = {
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone
    };
    
    localStorage.setItem('users', JSON.stringify(state.users));
    loadUserData();
    updateUserUI();
    hideAuthModal();
    showNotification('تم إنشاء الحساب بنجاح!', 'success');
}

// التحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// التحقق من صحة رقم الهاتف المصري
function validatePhone(phone) {
    const re = /^01[0125][0-9]{8}$/;
    return re.test(phone);
}

// تسجيل الخروج
function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        state.user = null;
        localStorage.removeItem('currentUser');
        loadUserData();
        updateUserUI();
        showNotification('تم تسجيل الخروج بنجاح', 'success');
        
        // إذا كانت الصفحة الحالية تحتاج تسجيل دخول، انتقل للرئيسية
        if (state.currentPage === 'favorites' || state.currentPage === 'compare') {
            showPage('home');
        }
    }
}

// عرض المودال
function showAuthModal() {
    document.getElementById('auth-modal').classList.remove('hidden');
    // إعادة تعيين النماذج
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-phone').value = '';
    document.getElementById('register-password').value = '';
    document.getElementById('confirm-password').value = '';
}

// إخفاء المودال
function hideAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
}

// عرض الصفحات
function showPage(pageName) {
    // التحقق من تسجيل الدخول للصفحات المحمية
    if ((pageName === 'favorites' || pageName === 'compare') && !state.user) {
        showNotification('يجب تسجيل الدخول للوصول إلى هذه الصفحة', 'warning');
        showAuthModal();
        return;
    }
    
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // إزالة النشط من جميع روابط التنقل
    document.querySelectorAll('.nav-link, .footer-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // إظهار الصفحة المطلوبة
    const pageElement = document.getElementById(`${pageName}-page`);
    if (pageElement) {
        pageElement.classList.add('active');
        
        // تحديث رابط التنقل النشط
        const navLink = document.querySelector(`[data-page="${pageName}"]`);
        if (navLink) {
            navLink.classList.add('active');
        }
        
        // تحديث حالة التطبيق
        state.currentPage = pageName;
        
        // تحميل محتوى الصفحة مباشرة
        switch(pageName) {
            case 'favorites':
                renderFavorites();
                break;
            case 'compare':
                renderComparison();
                break;
            case 'companies':
                renderCompanies();
                break;
            case 'home':
                loadFeaturedCompanies();
                break;
            case 'company-details':
                if (state.currentCompany) {
                    showCompanyDetails(state.currentCompany.id);
                }
                break;
            case 'phone-details':
                if (state.currentPhone) {
                    showPhoneDetails(state.currentPhone.id);
                }
                break;
        }
    }
}

// تحميل الشركات المميزة للصفحة الرئيسية
function loadFeaturedCompanies() {
    const container = document.getElementById('featured-companies');
    if (!container) return;
    
    const featured = companies.slice(0, 4);
    
    let html = '';
    featured.forEach(company => {
        html += `
            <div class="company-card" data-company-id="${company.id}">
                <div class="company-logo">
                    <img src="${company.logo}" 
                         alt="${company.name}" 
                         class="company-logo-image"
                         onerror="this.src='./images/default-company.png'">
                </div>
                <div class="company-info">
                    <h3>${company.name}</h3>
                    <div class="company-count">${company.phones.length} هاتف</div>
                    <button class="view-company-btn" data-company-id="${company.id}">
                        <i class="fas fa-eye"></i> استعرض
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// إدارة المفضلة
function toggleFavorite(phoneId) {
    if (!state.user) {
        showNotification('يجب تسجيل الدخول لإضافة الهواتف إلى المفضلة', 'warning');
        showAuthModal();
        return false;
    }
    
    const phone = getPhoneById(phoneId);
    if (!phone) return false;
    
    const isFavorite = state.favorites.includes(phoneId.toString());
    
    if (isFavorite) {
        // إزالة من المفضلة
        const index = state.favorites.indexOf(phoneId.toString());
        state.favorites.splice(index, 1);
        showNotification(`تمت إزالة ${phone.name} من المفضلة`, 'success');
    } else {
        // إضافة إلى المفضلة
        state.favorites.push(phoneId.toString());
        showNotification(`تمت إضافة ${phone.name} إلى المفضلة`, 'success');
    }
    
    saveUserData();
    updateBadges();
    
    // تحديث جميع أزرار المفضلة
    updateFavoriteButtons();
    
    // إذا كانت الصفحة الحالية هي المفضلة، قم بتحديثها
    if (state.currentPage === 'favorites') {
        renderFavorites();
    }
    
    return true;
}

// تحديث أزرار المفضلة
function updateFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const phoneId = btn.dataset.phoneId;
        if (!phoneId) return;
        
        const isFavorite = state.favorites.includes(phoneId.toString());
        
        btn.classList.toggle('active', isFavorite);
        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = isFavorite ? 'fas fa-heart' : 'far fa-heart';
        }
        
        // تحديث نص الزر في صفحة التفاصيل
        if (btn.id === 'phone-fav-btn') {
            btn.innerHTML = `<i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i> ${isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}`;
        }
    });
}

// إدارة المقارنة
function addToCompare(phoneId) {
    if (!state.user) {
        showNotification('يجب تسجيل الدخول لإضافة الهواتف إلى المقارنة', 'warning');
        showAuthModal();
        return false;
    }
    
    const phone = getPhoneById(phoneId);
    if (!phone) {
        showNotification('الهاتف غير موجود', 'error');
        return false;
    }
    
    const isInCompare = state.compare.includes(phoneId.toString());
    
    if (isInCompare) {
        // إزالة من المقارنة
        const index = state.compare.indexOf(phoneId.toString());
        state.compare.splice(index, 1);
        showNotification(`تمت إزالة ${phone.name} من المقارنة`, 'success');
    } else {
        // إضافة إلى المقارنة
        if (state.compare.length >= 4) {
            showNotification('يمكنك مقارنة 4 هواتف كحد أقصى', 'warning');
            return false;
        }
        state.compare.push(phoneId.toString());
        showNotification(`تمت إضافة ${phone.name} إلى المقارنة`, 'success');
    }
    
    saveUserData();
    updateBadges();
    
    // تحديث جميع أزرار المقارنة
    updateCompareButtons();
    
    // إذا كانت الصفحة الحالية هي المقارنة، قم بتحديثها
    if (state.currentPage === 'compare') {
        renderComparison();
    }
    
    return true;
}

// تحديث أزرار المقارنة
function updateCompareButtons() {
    document.querySelectorAll('.compare-btn').forEach(btn => {
        const phoneId = btn.dataset.phoneId;
        if (!phoneId) return;
        
        const isInCompare = state.compare.includes(phoneId.toString());
        
        btn.classList.toggle('active', isInCompare);
        
        // تحديث نص الزر في صفحة التفاصيل
        if (btn.id === 'phone-compare-btn') {
            btn.innerHTML = `<i class="fas fa-balance-scale"></i> ${isInCompare ? 'إزالة من المقارنة' : 'إضافة إلى المقارنة'}`;
        }
    });
}

// مسح المفضلة
function clearFavorites() {
    if (!state.user) {
        showNotification('يجب تسجيل الدخول', 'warning');
        return;
    }
    
    if (state.favorites.length === 0) {
        showNotification('لا توجد هواتف في المفضلة', 'warning');
        return;
    }
    
    if (confirm('هل تريد مسح جميع الهواتف من المفضلة؟')) {
        state.favorites = [];
        saveUserData();
        updateBadges();
        renderFavorites();
        showNotification('تم مسح جميع الهواتف من المفضلة', 'success');
    }
}

// مسح المقارنة
function clearComparison() {
    if (!state.user) {
        showNotification('يجب تسجيل الدخول', 'warning');
        return;
    }
    
    if (state.compare.length === 0) {
        showNotification('لا توجد هواتف في المقارنة', 'warning');
        return;
    }
    
    if (confirm('هل تريد مسح جميع الهواتف من المقارنة؟')) {
        state.compare = [];
        saveUserData();
        updateBadges();
        renderComparison();
        showNotification('تم مسح جميع الهواتف من المقارنة', 'success');
    }
}

// إنشاء بطاقة هاتف
function createPhoneCard(phone) {
    if (!phone || !phone.id) return '';
    
    const isFavorite = state.favorites.includes(phone.id.toString());
    const isInCompare = state.compare.includes(phone.id.toString());
    
    // الحصول على المواصفات
    const specs = phone.specs || {};
    const screenSize = specs.الشاشة ? specs.الشاشة.split(' ')[0] : '6.1';
    const memory = specs.الذاكرة || '8GB';
    const storage = specs.التخزين ? specs.التخزين.split('/')[0].trim() : '128GB';
    
    // الحصول على معلومات الشركة
    const company = getCompanyById(phone.companyId) || { name: phone.company || 'غير معروف', color: '#4361ee' };
    
    return `
        <div class="phone-card" data-phone-id="${phone.id}">
            <div class="phone-image">
                <img src="${phone.image || './images/default-phone.png'}" 
                     alt="${phone.name || 'هاتف'}" 
                     class="phone-main-image"
                     onerror="this.src='./images/default-phone.png'">
                <div class="phone-actions">
                    <button class="action-icon favorite-btn ${isFavorite ? 'active' : ''}" 
                         data-phone-id="${phone.id}" 
                         title="${isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">
                        <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="action-icon compare-btn ${isInCompare ? 'active' : ''}" 
                         data-phone-id="${phone.id}"
                         title="${isInCompare ? 'إزالة من المقارنة' : 'إضافة إلى المقارنة'}">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
            <div class="phone-info">
                <h3>${phone.name || 'هاتف غير معروف'}</h3>
                <div class="phone-company">${company.name}</div>
                <div class="phone-price">${formatPrice(phone.price || 0)} ج.م</div>
                <div class="phone-specs">
                    <span class="spec-badge">${screenSize} بوصة</span>
                    <span class="spec-badge">${memory}</span>
                    <span class="spec-badge">${storage}</span>
                </div>
                <button class="view-details-btn" data-phone-id="${phone.id}">
                    <i class="fas fa-eye"></i> عرض التفاصيل
                </button>
            </div>
        </div>
    `;
}

// عرض تفاصيل الهاتف مباشرة
function showPhoneDetails(phoneId) {
    const id = parseInt(phoneId);
    
    if (isNaN(id)) {
        showNotification('رقم الهاتف غير صالح', 'error');
        return;
    }
    
    // البحث عن الهاتف مباشرة
    const phone = getPhoneById(id);
    
    if (!phone) {
        showNotification('الهاتف غير موجود', 'error');
        return;
    }
    
    // تحديث حالة الهاتف الحالي
    state.currentPhone = phone;
    
    // الحصول على معلومات الشركة
    const company = getCompanyById(phone.companyId);
    
    // تحديث العنوان
    const phoneNameElement = document.getElementById('phone-details-name');
    if (phoneNameElement) {
        phoneNameElement.textContent = phone.name;
    }
    
    // إنشاء محتوى التفاصيل مباشرة
    const detailsContent = document.getElementById('phone-details-content');
    if (detailsContent) {
        const isFavorite = state.favorites.includes(id.toString());
        const isInCompare = state.compare.includes(id.toString());
        
        detailsContent.innerHTML = `
            <div class="details-top">
                <div class="details-image">
                    <img src="${phone.image || './images/default-phone.png'}" 
                         alt="${phone.name}" 
                         class="phone-detail-image"
                         onerror="this.src='./images/default-phone.png'">
                </div>
                <div class="details-info">
                    <div class="details-price">${formatPrice(phone.price || 0)} ج.م</div>
                    <div class="details-actions">
                        <button class="details-btn compare-btn" id="phone-compare-btn" 
                                data-phone-id="${phone.id}">
                            <i class="fas fa-balance-scale"></i>
                            ${isInCompare ? 'إزالة من المقارنة' : 'إضافة إلى المقارنة'}
                        </button>
                        <button class="details-btn fav-btn" id="phone-fav-btn" 
                                data-phone-id="${phone.id}">
                            <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                            ${isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                        </button>
                    </div>
                    ${company ? `
                        <div class="company-badge">
                            ${company.logo ? 
                                `<img src="${company.logo}" alt="${company.name}" style="height: 1.5rem; width: auto; vertical-align: middle;">` :
                                `<i class="fas fa-building" style="color: ${company.color}"></i>`
                            }
                            ${company.name}
                        </div>
                    ` : ''}
                </div>
            </div>
            
            ${phone.specs && Object.keys(phone.specs).length > 0 ? `
                <div class="details-specs">
                    <h3><i class="fas fa-cogs"></i> المواصفات الفنية</h3>
                    <div class="specs-grid">
                        ${Object.entries(phone.specs).map(([key, value]) => `
                            <div class="spec-item">
                                <div class="spec-label">${key}</div>
                                <div class="spec-value">${value}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : '<p class="empty-state">لا توجد مواصفات متاحة</p>'}
            
            ${phone.features && phone.features.length > 0 ? `
                <div class="features-list">
                    <h4><i class="fas fa-check-circle"></i> المميزات</h4>
                    <ul>
                        ${phone.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${phone.cons && phone.cons.length > 0 ? `
                <div class="cons-list">
                    <h4><i class="fas fa-times-circle"></i> العيوب</h4>
                    <ul>
                        ${phone.cons.map(con => `<li>${con}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
        `;
    }
    
    // إظهار الصفحة مباشرة
    showPage('phone-details');
}

// عرض المفضلة
function renderFavorites() {
    const container = document.getElementById('favorites-container');
    if (!container) return;
    
    if (!state.user) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-lock"></i>
                <h3>يجب تسجيل الدخول</h3>
                <p>يجب تسجيل الدخول لعرض الهواتف المفضلة</p>
                <button class="cta-btn" onclick="showAuthModal()">
                    <i class="fas fa-sign-in-alt"></i> تسجيل الدخول
                </button>
            </div>
        `;
        return;
    }
    
    if (state.favorites.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart-broken"></i>
                <h3>لا توجد هواتف مفضلة</h3>
                <p>قم بإضافة هواتف إلى المفضلة لعرضها هنا</p>
                <button class="cta-btn" onclick="showPage('companies')">
                    <i class="fas fa-building"></i> استعرض الهواتف
                </button>
            </div>
        `;
        return;
    }
    
    // الحصول على الهواتف المفضلة مباشرة
    let html = '';
    state.favorites.forEach(id => {
        const phone = getPhoneById(id);
        if (!phone) return;
        
        const company = getCompanyById(phone.companyId) || { name: phone.company || 'غير معروف' };
        const screenSize = phone.specs?.الشاشة ? phone.specs.الشاشة.split(' ')[0] : '6.1';
        
        html += `
            <div class="favorite-item" data-phone-id="${phone.id}">
                <div class="favorite-info">
                    <div class="favorite-image">
                        <img src="${phone.image || './images/default-phone.png'}" 
                             alt="${phone.name}"
                             onerror="this.src='./images/default-phone.png'">
                    </div>
                    <div class="favorite-details">
                        <h4>${phone.name}</h4>
                        <div class="favorite-price">${formatPrice(phone.price || 0)} ج.م</div>
                        <div class="favorite-specs">
                            <small>${company.name} • ${screenSize} بوصة</small>
                        </div>
                    </div>
                </div>
                <div class="favorite-actions">
                    <button class="action-btn compare-btn" data-phone-id="${phone.id}" title="إضافة إلى المقارنة">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                    <button class="action-btn remove-btn" data-phone-id="${phone.id}" title="إزالة من المفضلة">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button class="action-btn details-btn" data-phone-id="${phone.id}" title="عرض التفاصيل">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// البحث
function handleSearch(e) {
    const query = e.target.value.trim();
    state.searchQuery = query;
    
    if (query.length < 1) {
        hideSuggestions();
        return;
    }
    
    // البحث مباشرة في جميع الهواتف
    const results = searchPhones(query);
    showSearchSuggestions(results);
}

// البحث في جميع الهواتف
function searchPhones(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    
    companies.forEach(company => {
        company.phones.forEach(phone => {
            if (phone.name.toLowerCase().includes(searchTerm) || 
                company.name.toLowerCase().includes(searchTerm)) {
                results.push({
                    ...phone,
                    company: company.name,
                    companyId: company.id
                });
            }
        });
    });
    
    return results;
}

// عرض اقتراحات البحث
function showSearchSuggestions(phones) {
    const container = document.getElementById('search-suggestions');
    if (!container) return;
    
    if (phones.length === 0) {
        container.innerHTML = '<div class="suggestion-item">لا توجد نتائج</div>';
    } else {
        let html = '';
        phones.slice(0, 5).forEach(phone => {
            html += `
                <div class="suggestion-item" data-phone-id="${phone.id}">
                    <img src="${phone.image || './images/default-phone.png'}" 
                         alt="${phone.name}" 
                         onerror="this.src='./images/default-phone.png'">
                    <div>
                        <div class="suggestion-name">${phone.name}</div>
                        <div class="suggestion-company">${phone.company}</div>
                    </div>
                    <div class="suggestion-price">${formatPrice(phone.price || 0)} ج.م</div>
                </div>
            `;
        });
        container.innerHTML = html;
    }
    
    container.classList.add('active');
}

// البحث عن هاتف مباشرة
function performSearch(query) {
    if (!query.trim()) return;
    
    const results = searchPhones(query);
    if (results.length === 0) {
        showNotification('لا توجد نتائج للبحث', 'warning');
        return;
    }
    
    // عرض أول هاتف مباشرة
    showPhoneDetails(results[0].id);
    
    hideSuggestions();
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
}

function hideSuggestions() {
    const container = document.getElementById('search-suggestions');
    if (container) container.classList.remove('active');
}

// البحث في المقارنة
function handleCompareSearch(e) {
    const query = e.target.value.trim();
    
    if (query.length < 1) {
        hideCompareSuggestions();
        return;
    }
    
    const results = searchPhones(query).filter(phone => 
        !state.compare.includes(phone.id.toString())
    );
    showCompareSuggestions(results);
}

function showCompareSuggestions(phones) {
    const container = document.getElementById('compare-suggestions');
    if (!container) return;
    
    if (phones.length === 0) {
        container.innerHTML = '<div class="suggestion-item">لا توجد نتائج</div>';
    } else {
        let html = '';
        phones.slice(0, 5).forEach(phone => {
            html += `
                <div class="suggestion-item" data-phone-id="${phone.id}">
                    <img src="${phone.image || './images/default-phone.png'}" 
                         alt="${phone.name}" 
                         onerror="this.src='./images/default-phone.png'">
                    <div>
                        <div class="suggestion-name">${phone.name}</div>
                        <div class="suggestion-company">${phone.company}</div>
                    </div>
                    <button class="add-to-compare-btn" data-phone-id="${phone.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            `;
        });
        container.innerHTML = html;
    }
    
    container.classList.add('active');
}

function hideCompareSuggestions() {
    const container = document.getElementById('compare-suggestions');
    if (container) container.classList.remove('active');
}

// تحميل المقارنة
function downloadComparison() {
    if (state.compare.length === 0) {
        showNotification('لا توجد هواتف في المقارنة', 'warning');
        return;
    }
    
    let content = 'مقارنة الهواتف\n\n';
    
    state.compare.forEach((id, index) => {
        const phone = getPhoneById(id);
        if (!phone) return;
        
        const company = getCompanyById(phone.companyId) || { name: phone.company || 'غير معروف' };
        
        content += `الهاتف ${index + 1}: ${phone.name}\n`;
        content += `الشركة: ${company.name}\n`;
        content += `السعر: ${formatPrice(phone.price || 0)} ج.م\n\n`;
        
        if (phone.specs && Object.keys(phone.specs).length > 0) {
            content += 'المواصفات:\n';
            Object.entries(phone.specs).forEach(([key, value]) => {
                content += `  ${key}: ${value}\n`;
            });
        }
        
        if (phone.features && phone.features.length > 0) {
            content += '\nالمميزات:\n';
            phone.features.forEach(feature => {
                content += `  • ${feature}\n`;
            });
        }
        
        if (phone.cons && phone.cons.length > 0) {
            content += '\nالعيوب:\n';
            phone.cons.forEach(con => {
                content += `  • ${con}\n`;
            });
        }
        
        content += '\n' + '='.repeat(50) + '\n\n';
    });
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `مقارنة-هواتف.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('تم تحميل المقارنة بنجاح', 'success');
}

// تنسيق السعر
function formatPrice(price) {
    if (!price) return '0';
    return price.toLocaleString('ar-EG');
}

// عرض الإشعارات
function showNotification(message, type = 'info') {
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification hidden';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.remove('hidden');
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// عرض الشركات مباشرة
function renderCompanies() {
    const container = document.getElementById('companies-container');
    if (!container) return;
    
    let html = '';
    companies.forEach(company => {
        html += `
            <div class="company-card" data-company-id="${company.id}">
                <div class="company-logo">
                    <img src="${company.logo}" 
                         alt="${company.name}" 
                         class="company-logo-image"
                         onerror="this.src='./images/default-company.png'">
                </div>
                <div class="company-info">
                    <h3>${company.name}</h3>
                    <div class="company-count">${company.phones.length} هاتف</div>
                    <button class="view-company-btn" data-company-id="${company.id}">
                        <i class="fas fa-eye"></i> استعرض
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// عرض تفاصيل الشركة مباشرة
function showCompanyDetails(companyId) {
    const company = getCompanyById(companyId);
    if (!company) {
        showNotification('الشركة غير موجودة', 'error');
        return;
    }
    
    // تحديث حالة الشركة الحالية
    state.currentCompany = company;
    
    // تحديث العنوان
    const companyNameElement = document.getElementById('company-name');
    if (companyNameElement) {
        companyNameElement.innerHTML = `
            ${company.logo ? 
                `<img src="${company.logo}" alt="${company.name}" class="company-logo-img" style="height: 2rem; width: auto; vertical-align: middle;" onerror="this.src='./images/default-company.png';">` :
                `<i class="fas fa-building" style="color: ${company.color}"></i>`
            }
            <span>${company.name}</span>
        `;
    }
    
    // عرض الهواتف مباشرة
    const container = document.getElementById('company-phones');
    if (!container) return;
    
    if (company.phones.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-mobile-alt"></i>
                <h3>لا توجد هواتف لهذه الشركة</h3>
                <p>سيتم إضافة هواتف قريباً</p>
            </div>
        `;
    } else {
        let html = '';
        company.phones.forEach(phone => {
            // إضافة معلومات الشركة للهاتف
            phone.company = company.name;
            phone.companyId = company.id;
            phone.companyColor = company.color;
            
            html += createPhoneCard(phone);
        });
        
        container.innerHTML = html;
    }
    
    // إظهار الصفحة مباشرة
    showPage('company-details');
}

// عرض المقارنة مباشرة
function renderComparison() {
    const container = document.getElementById('compare-container');
    if (!container) return;
    
    if (!state.user) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-lock"></i>
                <h3>يجب تسجيل الدخول</h3>
                <p>يجب تسجيل الدخول لعرض المقارنة</p>
                <button class="cta-btn" onclick="showAuthModal()">
                    <i class="fas fa-sign-in-alt"></i> تسجيل الدخول
                </button>
            </div>
        `;
        return;
    }
    
    const phones = state.compare.map(id => getPhoneById(id)).filter(Boolean);
    
    if (phones.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="add-phone-placeholder" onclick="document.getElementById('compare-search').focus()">
                    <i class="fas fa-plus-circle"></i>
                    <h3>إضافة هواتف للمقارنة</h3>
                    <p>ابحث عن هاتف وأضفه للمقارنة</p>
                </div>
            </div>
        `;
        return;
    }
    
    // إنشاء جدول المقارنة مباشرة
    let comparisonHTML = `
        <div class="comparison-table">
            <div class="comparison-row comparison-header">
                <div class="comparison-label">المواصفة</div>
                <div class="comparison-values">
    `;
    
    // إضافة هواتف للمقارنة
    phones.forEach((phone) => {
        const company = getCompanyById(phone.companyId) || { name: phone.company || 'غير معروف' };
        
        comparisonHTML += `
            <div class="comparison-value">
                <div class="phone-to-compare">
                    <button class="remove-compare" data-phone-id="${phone.id}">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="compare-phone-image">
                        <img src="${phone.image || './images/default-phone.png'}" 
                             alt="${phone.name}" 
                             onerror="this.src='./images/default-phone.png'">
                    </div>
                    <h4>${phone.name}</h4>
                    <div class="phone-price">${formatPrice(phone.price || 0)} ج.م</div>
                    <div class="phone-company">${company.name}</div>
                </div>
            </div>
        `;
    });
    
    // إضافة مكان لإضافة هاتف جديد إذا كان هناك أقل من 4
    if (phones.length < 4) {
        comparisonHTML += `
            <div class="comparison-value">
                <div class="add-phone-placeholder" onclick="document.getElementById('compare-search').focus()">
                    <i class="fas fa-plus"></i>
                    <p>إضافة هاتف</p>
                </div>
            </div>
        `;
    }
    
    comparisonHTML += `
                </div>
            </div>
    `;
    
    // إضافة الأسعار
    comparisonHTML += `
        <div class="comparison-row">
            <div class="comparison-label">السعر</div>
            <div class="comparison-values">
    `;
    
    phones.forEach((phone) => {
        comparisonHTML += `
            <div class="comparison-value">
                ${formatPrice(phone.price || 0)} ج.م
            </div>
        `;
    });
    
    if (phones.length < 4) {
        comparisonHTML += `<div class="comparison-value"></div>`;
    }
    
    comparisonHTML += `
            </div>
        </div>
    `;
    
    // إضافة المواصفات
    const allSpecs = new Set();
    phones.forEach(phone => {
        if (phone.specs) {
            Object.keys(phone.specs).forEach(spec => allSpecs.add(spec));
        }
    });
    
    Array.from(allSpecs).forEach(spec => {
        comparisonHTML += `
            <div class="comparison-row">
                <div class="comparison-label">${spec}</div>
                <div class="comparison-values">
        `;
        
        phones.forEach(phone => {
            const value = phone.specs && phone.specs[spec] ? phone.specs[spec] : '-';
            comparisonHTML += `
                <div class="comparison-value">
                    ${value}
                </div>
            `;
        });
        
        if (phones.length < 4) {
            comparisonHTML += `<div class="comparison-value"></div>`;
        }
        
        comparisonHTML += `
                </div>
            </div>
        `;
    });
    
    comparisonHTML += `
            </div>
        </div>
    </div>
    `;
    
    container.innerHTML = comparisonHTML;
}