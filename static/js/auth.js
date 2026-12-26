// ============================================================
// نظام المصادقة — فريق الأنامل الرقمية (DF Team)
// متوافق مع التصميم الجديد (ثيم داكن/فاتح/بنفسجي)
// ============================================================

const DF_THEME_KEY = 'theme';
const DF_USER_KEY = 'userData';
const DF_SESSION_KEY = 'userData';

// بيانات الأعضاء
const members = {
  // القائد
  "Ahmed Abdelraouf": { name: "Ahmed Abdelraouf", password: "AhmedDF@2025!", role: "قائد الفريق" },

  // الأعضاء
  "Baraa saad": { name: "Baraa saad", password: "BaraaS@2025#", role: "عضو" },
  "Eyad abdelraouf": { name: "Eyad abdelraouf", password: "EyadA@2025$", role: "عضو" },
  "Yassen sayad": { name: "Yassen sayad", password: "YassenS@2025%", role: "عضو" },
  "Anas mohamed": { name: "Anas mohamed", password: "AnasM@2025^", role: "عضو" },
  "Ahmed elsayed": { name: "Ahmed elsayed", password: "AhmedE@2025&", role: "عضو" },
  "Hamza sherif": { name: "Hamza sherif", password: "HamzaS@2025*", role: "عضو" },
  "Hla sarhan": { name: "Hla sarhan", password: "HlaS@2025+", role: "عضو" },
  "Jana eslam": { name: "Jana eslam", password: "JanaE@2025-", role: "عضو" },
  "Salma mostafa": { name: "Salma mostafa", password: "SalmaM@2025=", role: "عضو" },
  "Soha sameh": { name: "Soha sameh", password: "SohaS@2025[", role: "عضو" },
  "Jana mohamed": { name: "Jana mohamed", password: "JanaM@2025]", role: "عضو" },
  "Jana hazem": { name: "Jana hazem", password: "JanaH@2025{", role: "عضو" },
  "Fayroz tarek": { name: "Fayroz tarek", password: "FayrozT@2025}", role: "عضو" },
  "Jomana hazem": { name: "Jomana hazem", password: "JomanaH@2025|", role: "عضو" },
  "Nada elsayed": { name: "Nada elsayed", password: "NadaE@2025;", role: "عضو" },
  "Renad mahmoud": { name: "Renad mahmoud", password: "RenadM@2025:", role: "عضو" },
  "Jana maher": { name: "Jana maher", password: "JanaMa@2025'", role: "عضو" },
  "Malak abdelfatah": { name: "Malak abdelfatah", password: "MalakA@2025\"", role: "عضو" },
  "Sama abdelfatah": { name: "Sama abdelfatah", password: "SamaA@2025<", role: "عضو" },
  "Sama eslam": { name: "Sama eslam", password: "SamaE@2025>", role: "عضو" },
  "Dina mohamed": { name: "Dina mohamed", password: "DinaM@2025?", role: "عضو" },
  "Baraa mohamed": { name: "Baraa mohamed", password: "BaraaM@2025/", role: "عضو" },
  "Hana nabil": { name: "Hana nabil", password: "HanaN@2025~", role: "عضو" },
  "Yassen mahmoud": { name: "Yassen mahmoud", password: "YassenM@2025`", role: "عضو" },
  "Farida magdy": { name: "Farida magdy", password: "FaridaM@2025!", role: "عضو" },
  "Anas saad": { name: "Anas saad", password: "AnasS@2025@", role: "عضو" }
};

// ============================================================
// تسجيل الدخول
// ============================================================
function loginUser(username, password, rememberMe) {
  if (!username || !password) {
    return { success: false, message: "الرجاء إدخال اسم المستخدم وكلمة المرور" };
  }

  const member = members[username];

  if (!member) {
    return { success: false, message: "اسم المستخدم غير مسجل" };
  }

  if (member.password !== password) {
    return { success: false, message: "كلمة المرور غير صحيحة" };
  }

  const userData = {
    username: username,
    name: member.name,
    role: member.role,
    loggedIn: true,
    loginTime: Date.now()
  };

  // حفظ الجلسة حسب اختيار "تذكرني"
  if (rememberMe) {
    localStorage.setItem(DF_USER_KEY, JSON.stringify(userData));
    sessionStorage.removeItem(DF_SESSION_KEY);
  } else {
    sessionStorage.setItem(DF_SESSION_KEY, JSON.stringify(userData));
    localStorage.removeItem(DF_USER_KEY);
  }

  // تحديث رسالة الترحيب إذا كانت الدالة متاحة
  if (typeof window.updateWelcomeMessage === 'function') {
    window.updateWelcomeMessage();
  }

  return { success: true, message: "تم تسجيل الدخول بنجاح" };
}

// ============================================================
// التحقق من حالة تسجيل الدخول
// ============================================================
function checkAuth() {
  try {
    const raw = sessionStorage.getItem(DF_SESSION_KEY) || localStorage.getItem(DF_USER_KEY);
    if (!raw) return false;
    const userData = JSON.parse(raw);
    return userData && userData.loggedIn === true;
  } catch (error) {
    console.error('خطأ في قراءة بيانات المستخدم:', error);
    return false;
  }
}

// ============================================================
// الحصول على بيانات المستخدم
// ============================================================
function getUserData() {
  try {
    const raw = sessionStorage.getItem(DF_SESSION_KEY) || localStorage.getItem(DF_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('خطأ في قراءة بيانات المستخدم:', error);
    return null;
  }
}

// ============================================================
// تسجيل الخروج
// ============================================================
function logout() {
  sessionStorage.removeItem(DF_SESSION_KEY);
  localStorage.removeItem(DF_USER_KEY);
  localStorage.removeItem('dfTeamLoggedIn');
  localStorage.removeItem('dfTeamUser');

  // تحديث رسالة الترحيب إذا كانت الدالة متاحة
  if (typeof window.updateWelcomeMessage === 'function') {
    window.updateWelcomeMessage();
  }

  // توجيه لصفحة تسجيل الدخول
  window.location.replace('login.html');
}

// ============================================================
// حماية الصفحات
// ============================================================
function protectPage() {
  const currentPath = window.location.pathname;
  const isLoginPage = currentPath.includes('login.html');
  const is404Page = currentPath.includes('404.html');

  // لا تحمي صفحة تسجيل الدخول ولا صفحة 404
  if (isLoginPage || is404Page) return;

  if (!checkAuth()) {
    window.location.replace('login.html');
  }
}

// ============================================================
// تحديث رسالة الترحيب
// ============================================================
function updateWelcomeMessage() {
  const welcomeMessage = document.querySelector('.welcome-message');
  if (!welcomeMessage) return;

  const userData = getUserData();

  if (userData && userData.loggedIn) {
    if (userData.role === 'قائد الفريق') {
      welcomeMessage.textContent = `مرحباً بك قائد فريق الأنامل الرقمية (${userData.name})`;
    } else {
      welcomeMessage.textContent = `مرحباً بك عضو فريق الأنامل الرقمية ${userData.name}`;
    }
  } else {
    welcomeMessage.textContent = 'مرحباً بكم في فريق الأنامل الرقمية';
  }
}

// جعل الدوال متاحة عالمياً
window.loginUser = loginUser;
window.checkAuth = checkAuth;
window.getUserData = getUserData;
window.logout = logout;
window.protectPage = protectPage;
window.updateWelcomeMessage = updateWelcomeMessage;

// تنفيذ حماية الصفحة عند تحميلها
protectPage();

// ============================================================
// نظام المصادقة (Class) — متوافق مع التصميم الجديد
// ============================================================
class AuthSystem {
  constructor() {
    this.members = members;
    this.init();
  }

  init() {
    console.log('تهيئة نظام المصادقة...');
    this.checkAuthState();
    this.setupEventListeners();
  }

  isLoginPage() {
    return window.location.pathname.includes('login.html');
  }

  isLoggedIn() {
    return checkAuth();
  }

  checkAuthState() {
    const isLoginPage = this.isLoginPage();
    const isLoggedIn = this.isLoggedIn();

    // إذا كان المستخدم مسجل دخول ويحاول الوصول لصفحة تسجيل الدخول
    if (isLoggedIn && isLoginPage) {
      window.location.replace('index.html');
    }
  }

  setupEventListeners() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleLogin(e);
      });
    }

    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
      togglePassword.addEventListener('click', () => {
        this.togglePasswordVisibility();
      });
    }
  }

  handleLogin(e) {
    const usernameEl = document.getElementById('username');
    const passwordEl = document.getElementById('password');
    const rememberEl = document.getElementById('rememberMe');

    if (!usernameEl || !passwordEl) return;

    const username = usernameEl.value.trim();
    const password = passwordEl.value.trim();
    const rememberMe = rememberEl ? rememberEl.checked : false;

    const result = loginUser(username, password, rememberMe);

    if (result.success) {
      this.loginSuccess(username);
    } else {
      this.loginFailed(result.message);
    }
  }

  loginSuccess(username) {
    const userData = getUserData();
    this.showWelcomeMessage(userData ? userData.name : username);

    setTimeout(() => {
      window.location.replace('index.html');
    }, 800);
  }

  loginFailed(message) {
    this.showError(message || 'فشل تسجيل الدخول');
  }

  showError(message) {
    const errorBox = document.getElementById('errorMessage');
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.style.display = 'block';
      setTimeout(() => {
        errorBox.style.display = 'none';
      }, 4000);
    } else {
      alert(message);
    }
  }

  showWelcomeMessage(name) {
    const welcome = document.getElementById('welcomeMessage');
    if (welcome) {
      welcome.textContent = `أهلاً بك ${name}، جاري التوجيه...`;
      welcome.style.display = 'block';
    }
  }

  togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('#togglePassword i');

    if (!passwordInput) return;

    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      if (toggleIcon) toggleIcon.className = 'fas fa-eye-slash';
    } else {
      passwordInput.type = 'password';
      if (toggleIcon) toggleIcon.className = 'fas fa-eye';
    }
  }
}

// تهيئة النظام عند جاهزية الصفحة
document.addEventListener('DOMContentLoaded', () => {
  try {
    if (document.getElementById('loginForm')) {
      new AuthSystem();
    }
    // تحديث رسالة الترحيب في كل الصفحات
    updateWelcomeMessage();
  } catch (error) {
    console.error('حدث خطأ في نظام المصادقة:', error);
  }
});