
(function() {
  const DATA = window.DF_DATA;
  const MODE = window.DF_MODE || 'multipage'; // 'multipage' | 'spa'
  const ROOT_PREFIX = window.DF_ROOT || '';
  const state = {
    lang: 'ar',
    theme: 'dark',
    page: window.DF_PAGE || 'home',
    projectCat: 'all',
    projectQuery: '',
    researchType: 'all',
    newsFilter: 'all',
    activityYear: 'all',
    activityCat: 'all',
    teamUnit: 'all'
  };

  function loadPrefs() {
    try {
      const t = localStorage.getItem('dfteam_theme');
      const l = localStorage.getItem('dfteam_lang');
      if (t === 'light' || t === 'dark') state.theme = t;
      if (l === 'en' || l === 'ar') state.lang = l;
    } catch (e) {}
  }
  function savePrefs() {
    try {
      localStorage.setItem('dfteam_theme', state.theme);
      localStorage.setItem('dfteam_lang', state.lang);
    } catch (e) {}
  }
  function pageHref(id) {
    if (MODE === 'spa') return '#/' + (id === 'home' ? '' : id);
    const isFile = location.protocol === 'file:'; if (id === 'home') return isFile ? (ROOT_PREFIX + 'index.html') : (ROOT_PREFIX || './'); return ROOT_PREFIX + id + (isFile ? '/index.html' : '/');
  }
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2800);
  }
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else { fallbackCopy(text, msg); }
  }
  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  function renderHeaderFooter() {
    const ar = state.lang === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', state.theme);

    const navItems = [
      { id: 'home', ar: 'الرئيسية', en: 'Home' },
      { id: 'projects', ar: 'المشاريع', en: 'Projects' },
      { id: 'research', ar: 'الأبحاث', en: 'Research' },
      { id: 'news', ar: 'الأخبار والإعلام', en: 'News' },
      { id: 'activities', ar: 'الأنشطة', en: 'Activities' },
      { id: 'team', ar: 'الفريق', en: 'Team' },
      { id: 'competition', ar: 'المسابقة', en: 'Competition' },
      { id: 'certificates', ar: 'الشهادات', en: 'Certificates' },
      { id: 'about', ar: 'عن الفريق', en: 'About' },
      { id: 'contact', ar: 'تواصل', en: 'Contact' }
    ];

    const ribbon = document.getElementById('newsRibbon');
    if (ribbon) {
      ribbon.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div class="flex items-center gap-2 min-w-0">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold badge-gold shrink-0">${ar ? 'جديد · 22 ديسمبر 2026' : 'NEW · 22 Dec 2026'}</span>
            <p class="truncate" style="color: var(--text-secondary);">${ar ? 'إطلاق «مسابقة الأنامل الرقمية» على مستوى محافظة القليوبية بالشراكة المقترحة مع مديرية الشباب والرياضة وكيان شباب الدلتا' : 'Launch of the Qalyubia-wide Digital Fingers Competition with Qalyubia Youth & Sports Directorate and Delta Youth Entity'}</p>
          </div>
          <a href="${pageHref('competition')}" data-go="competition" class="shrink-0 font-bold hover:underline" style="color: var(--gold-bright);">${ar ? 'بوابة المسابقة ←' : 'Competition Portal →'}</a>
        </div>`;
    }

    const header = document.getElementById('siteHeader');
    if (header) {
      header.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <a href="${pageHref('home')}" data-go="home" class="flex items-center gap-2.5 shrink-0">
            <div class="w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-md" style="background: linear-gradient(145deg, #f8fafc, #cbd5e1); border-color: var(--cyan); box-shadow: 0 0 14px -4px rgba(0,212,255,0.55);">
              <svg viewBox="0 0 44 44" class="w-8 h-8" aria-hidden="true">
                <circle cx="22" cy="22" r="20" fill="none" stroke="#0a1632" stroke-width="1.8"></circle>
                <circle cx="22" cy="22" r="16.5" fill="none" stroke="#0284c7" stroke-width="0.9" stroke-dasharray="2.5 2"></circle>
                <path d="M8 15 H14 L17 18 M36 29 H30 L27 26" stroke="#0a1632" stroke-width="0.9" fill="none" opacity="0.65"></path>
                <text x="22" y="27" text-anchor="middle" fill="#060d1f" font-family="Inter, sans-serif" font-weight="900" font-size="15">DF</text>
              </svg>
            </div>
            <div class="leading-tight">
              <div class="font-extrabold text-sm tracking-tight">${ar ? 'فريق الأنامل الرقمية' : 'DF Team'}</div>
              <div class="text-[10px]" style="color: var(--text-muted);">${ar ? 'إدارة بنها التعليمية' : 'Benha Education'}</div>
            </div>
          </a>
          <nav class="hidden xl:flex items-center gap-0.5 text-xs font-bold" aria-label="Main Navigation">
            ${navItems.map(n => `<a href="${pageHref(n.id)}" data-go="${n.id}" class="px-2.5 py-1.5 rounded-lg transition ${state.page === n.id ? 'nav-link-active' : 'hover:bg-cyan-400/10'}">${ar ? n.ar : n.en}</a>`).join('')}
          </nav>
          <div class="flex items-center gap-1.5 shrink-0">
            <button id="openSearchBtn" type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold outline-btn">
              <i data-lucide="search" class="w-3.5 h-3.5"></i>
              <span class="hidden sm:inline">${ar ? 'بحث' : 'Search'}</span>
            </button>
            <button id="langToggleBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold outline-btn">${ar ? 'EN' : 'عربي'}</button>
            <button id="themeToggleBtn" type="button" class="p-2 rounded-lg outline-btn" aria-label="Theme">
              <i data-lucide="${state.theme === 'dark' ? 'sun' : 'moon'}" class="w-4 h-4"></i>
            </button>
            <button id="mobileMenuBtn" type="button" class="xl:hidden p-2 rounded-lg outline-btn" aria-label="Menu">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <div id="mobileMenu" class="hidden xl:hidden border-t px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5" style="background: var(--bg-secondary); border-color: var(--border-subtle);">
          ${navItems.map(n => `<a href="${pageHref(n.id)}" data-go="${n.id}" class="px-3 py-2 rounded-lg text-xs font-bold ${state.page === n.id ? 'nav-link-active' : 'hover:bg-cyan-400/10'}">${ar ? n.ar : n.en}</a>`).join('')}
        </div>`;
    }

    const footer = document.getElementById('siteFooter');
    if (footer) {
      footer.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div class="md:col-span-5">
              <div class="font-extrabold text-base">${ar ? 'فريق الأنامل الرقمية · DF Team' : 'Digital Fingers Team · DF Team'}</div>
              <p class="text-xs mt-2 leading-relaxed max-w-md" style="color: var(--text-muted);">
                ${ar ? 'فريق تقني طلابي يعمل تحت مظلة إدارة بنها التعليمية بمحافظة القليوبية، ومقره مركز التطوير التكنولوجي. جميع أكواد المشاريع التنافسية محمية بحقوق الملكية الفكرية وتُتاح فقط للجان التحكيم الرسمية.' : 'Student technology & research team under Benha Educational Administration, Qalyubia. Competition project source code is IP-protected and available to official judges upon request.'}
              </p>
            </div>
            <div class="md:col-span-4 flex flex-wrap gap-2 text-xs font-bold">
              ${navItems.map(n => `<a href="${pageHref(n.id)}" data-go="${n.id}" class="px-2.5 py-1 rounded-lg outline-btn">${ar ? n.ar : n.en}</a>`).join('')}
            </div>
            <div class="md:col-span-3 space-y-2 text-xs">
              <div class="font-bold" style="color: var(--gold-bright);">${ar ? 'القنوات الرسمية' : 'Official Channels'}</div>
              <div class="flex flex-wrap gap-2">
                <a href="https://facebook.com/dfteam" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg outline-btn font-bold">Facebook</a>
                <a href="https://huggingface.co/DF-Team" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg outline-btn font-bold">Hugging Face</a>
                <a href="mailto:info@dfteam-eg.com" class="px-3 py-1.5 rounded-lg outline-btn font-bold">Email</a>
              </div>
            </div>
          </div>
          <div class="section-divider my-6"></div>
          <div class="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
            <span>${ar ? '© 2025–2026 فريق الأنامل الرقمية، إدارة بنها التعليمية — جميع حقوق الملكية الفكرية محفوظة' : '© 2025–2026 DF Team, Benha Educational Administration — All Intellectual Property Rights Reserved'}</span>
            <span class="inline-flex items-center gap-1 font-semibold" style="color: var(--cyan);"><i data-lucide="shield-check" class="w-3.5 h-3.5"></i> ${ar ? 'حماية أكواد المسابقات مفعّلة' : 'Competition IP Protection Active'}</span>
          </div>
        </div>`;
    }
  }

  function renderPage() {
    const ar = state.lang === 'ar';
    const main = document.getElementById('pageContent');
    if (!main) return;
    const p = state.page;
    const imgHero = window.DF_ASSETS.hero;
    const imgProj = window.DF_ASSETS.proj;
    const imgRes = window.DF_ASSETS.res;

    if (p === 'home') {
      main.innerHTML = `
        <section class="relative overflow-hidden hero-mesh circuit-accent">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-18 lg:pb-20">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-7 space-y-6">
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold badge-gold">
                  <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                  <span>${ar ? 'إدارة بنها التعليمية · مركز التطوير التكنولوجي · القليوبية' : 'Benha Educational Administration · Tech Development Center'}</span>
                </div>
                <h1 class="text-3xl sm:text-5xl font-black leading-relaxed">
                  ${ar ? 'نبني <span class="gold-text">تقنيات ذكية وموثّقة</span> لاحتياجات حقيقية في التعليم والمجتمع' : 'Building <span class="gold-text">Verified Smart Technology</span> for Education &amp; Community'}
                </h1>
                <p class="text-base sm:text-lg leading-relaxed max-w-2xl" style="color: var(--text-secondary);">
                  ${ar ? 'فريق الأنامل الرقمية (DF Team) فريق طلابي تقني من مدارس بنها. نطوّر أنظمة ذكية وتطبيقات مدمجة، ونجري أبحاثًا علمية موثّقة، مع حماية كاملة للملكية الفكرية لأكواد المشاريع التنافسية قبل مسابقات ISEF والقليوبية.' : 'Digital Fingers Team (DF Team) is a student tech & research team from Benha schools building smart applications and documented research with full competition IP protection.'}
                </p>
                <div class="flex flex-wrap items-center gap-3">
                  <a href="${pageHref('projects')}" data-go="projects" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm gold-btn"><i data-lucide="layers" class="w-4 h-4"></i><span>${ar ? 'استكشف المشاريع (9)' : 'Explore Projects (9)'}</span></a>
                  <a href="${pageHref('competition')}" data-go="competition" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold outline-btn"><i data-lucide="trophy" class="w-4 h-4"></i><span>${ar ? 'مسابقة القليوبية' : 'Qalyubia Competition'}</span></a>
                  <a href="${pageHref('news')}" data-go="news" class="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-bold hover:underline" style="color: var(--gold-bright);"><span>${ar ? 'الأخبار والفيديوهات ←' : 'News & TV →'}</span></a>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <a href="${pageHref('projects')}" data-go="projects" class="surface-card rounded-2xl p-4 block"><div class="text-2xl sm:text-3xl font-black gold-text">9</div><div class="text-xs font-semibold mt-1" style="color: var(--text-muted);">${ar ? 'مشروع تقني' : 'Tech Projects'}</div></a>
                  <a href="${pageHref('research')}" data-go="research" class="surface-card rounded-2xl p-4 block"><div class="text-2xl sm:text-3xl font-black gold-text">5</div><div class="text-xs font-semibold mt-1" style="color: var(--text-muted);">${ar ? 'أوراق بحثية' : 'Research Papers'}</div></a>
                  <a href="${pageHref('team')}" data-go="team" class="surface-card rounded-2xl p-4 block"><div class="text-2xl sm:text-3xl font-black gold-text">21</div><div class="text-xs font-semibold mt-1" style="color: var(--text-muted);">${ar ? 'عضوًا طلابيًا' : 'Student Members'}</div></a>
                  <a href="${pageHref('activities')}" data-go="activities" class="surface-card rounded-2xl p-4 block"><div class="text-2xl sm:text-3xl font-black gold-text">22</div><div class="text-xs font-semibold mt-1" style="color: var(--text-muted);">${ar ? 'محطة موثّقة' : 'Milestones'}</div></a>
                </div>
              </div>
              <div class="lg:col-span-5">
                <div class="surface-static rounded-3xl overflow-hidden p-2">
                  <div class="relative rounded-2xl overflow-hidden">
                    <img src="${imgHero}" alt="DF Team Lab" class="w-full h-64 sm:h-80 object-cover max-w-full" />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
                    <div class="absolute bottom-4 inset-x-4 flex items-end justify-between gap-2">
                      <div>
                        <div class="text-[11px] font-bold tracking-widest uppercase text-cyan-300">IDEAS · CODE · IMPACT</div>
                        <div class="text-white font-extrabold text-base mt-0.5">${ar ? 'من مدارس بنها إلى المنافسات العلمية' : 'From Benha Schools to Science Fairs'}</div>
                      </div>
                      <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 backdrop-blur">${ar ? 'ملكية فكرية محمية' : 'IP Protected'}</span>
                    </div>
                  </div>
                  <div class="grid grid-cols-3 gap-2 p-3 text-center">
                    <div class="rounded-xl p-2" style="background: var(--bg-secondary);"><div class="text-xs font-bold" style="color: var(--cyan);">${ar ? 'حماية الأكواد' : 'IP Protected'}</div><div class="text-[11px]" style="color: var(--text-muted);">${ar ? 'قبل التحكيم' : 'Pre-Judging'}</div></div>
                    <div class="rounded-xl p-2" style="background: var(--bg-secondary);"><div class="text-xs font-bold" style="color: var(--gold-bright);">${ar ? 'نقيس قبل أن ندّعي' : 'Measure First'}</div><div class="text-[11px]" style="color: var(--text-muted);">${ar ? 'نتائج موثّقة' : 'Verified Data'}</div></div>
                    <div class="rounded-xl p-2" style="background: var(--bg-secondary);"><div class="text-xs font-bold" style="color: var(--cyan);">${ar ? 'للسياق المحلي' : 'Local Context'}</div><div class="text-[11px]" style="color: var(--text-muted);">${ar ? 'عربي أولًا' : 'Arabic-First'}</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div class="section-divider"></div>
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div class="mb-8">
            <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">${ar ? 'بوابات الموقع السريعة' : 'EXPLORE ALL PAGES'}</span>
            <h2 class="text-2xl sm:text-3xl font-black mt-1">${ar ? 'تصفّح صفحات فريق الأنامل الرقمية' : 'Explore DF Team Pages'}</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${[
              {id:'projects', icon:'cpu', tAr:'المشاريع والتجارب الحية (9)', tEn:'Projects & Live Demos (9)', dAr:'استعرض المشاريع الـ 9 مع محاكي DT Edu وتجربة IDOS مع حماية كاملة للأكواد.', dEn:'Explore 9 student projects with DT Edu & IDOS live demos (IP protected).'},
              {id:'research', icon:'flask-conical', tAr:'الأبحاث العلمية (5 أوراق)', tEn:'Scientific Research (5 Papers)', dAr:'الحوسبة الكمية، الروبوتات اللينة، الصيانة التنبؤية، وشبكات LoRa مع نسخ الاستشهاد.', dEn:'Quantum computing, soft robotics, predictive maintenance & LoRa papers.'},
              {id:'news', icon:'tv', tAr:'الأخبار والمركز الإعلامي', tEn:'Newsroom & TV Clips', dAr:'تغطية بوابة الجمهورية ومقاطع قناة الحدث اليوم بمشغّل مدمج ومنشورات فيسبوك.', dEn:'Gomhuria Online press, Al-Hadath Al-Youm TV clips, and Facebook updates.'},
              {id:'competition', icon:'trophy', tAr:'مسابقة الأنامل الرقمية بالقليوبية', tEn:'Qalyubia Competition Portal', dAr:'محاور المسابقة والتسجيل المبدئي للفرق بالشراكة مع مديرية الشباب والرياضة.', dEn:'Competition tracks and team pre-registration across Qalyubia.'},
              {id:'certificates', icon:'award', tAr:'الشهادات واستضافة ورش Upgrade', tEn:'Certificates & School Workshops', dAr:'التحقق الفوري من الشهادات الرقمية وطلب استضافة ورش تقنية في المدارس.', dEn:'Verify digital certificates and request free school workshops.'},
              {id:'team', icon:'users', tAr:'قيادة وأعضاء الفريق (21 عضوًا)', tEn:'Team & Supervision (21 Members)', dAr:'الإشراف المؤسسي بمركز التطوير التكنولوجي وفرق البرمجة والروبوتكس والإعلام والعمليات.', dEn:'Supervisors, leadership, and all 4 student engineering & media units.'}
            ].map(c => `
              <a href="${pageHref(c.id)}" data-go="${c.id}" class="surface-card rounded-2xl p-6 flex flex-col justify-between gap-4 block">
                <div>
                  <div class="w-11 h-11 rounded-xl flex items-center justify-center mb-4 badge-cyan"><i data-lucide="${c.icon}" class="w-5 h-5"></i></div>
                  <h3 class="text-lg font-extrabold">${ar ? c.tAr : c.tEn}</h3>
                  <p class="text-xs sm:text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? c.dAr : c.dEn}</p>
                </div>
                <span class="text-xs font-bold" style="color: var(--gold-bright);">${ar ? 'افتح الصفحة ←' : 'Open Page →'}</span>
              </a>
            `).join('')}
          </div>
        </section>`;
    } else if (p === 'projects') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">PROJECTS · IP PROTECTED</span>
              <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'المشاريع التقنية لفريق الأنامل الرقمية' : 'DF Team Technology Projects'}</h1>
              <p class="text-sm sm:text-base mt-2 max-w-2xl" style="color: var(--text-secondary);">${ar ? 'تسعة مشاريع طلابية مبتكرة في الإتاحة والصحة والتعليم والبيئة والفضاء. حفاظًا على الملكية الفكرية قبل المسابقات، تُعرض الفكرة والتجربة التفاعلية هنا بينما تظل الأكواد البرمجية محمية للجان التحكيم الرسمية فقط.' : 'Nine student innovations across AI, health, education, and IoT. Source code is protected before competitions and available to official judges upon request.'}</p>
            </div>
            <input id="projectSearchInput" type="text" value="${state.projectQuery}" class="w-full lg:w-72 rounded-xl px-4 py-2.5 text-sm input-field" placeholder="${ar ? 'ابحث في المشاريع...' : 'Search projects...'}" />
          </div>

          <div class="surface-static rounded-3xl overflow-hidden mb-8 grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-5 relative min-h-[210px]">
              <img src="${imgProj}" alt="ESP32 DT Edu" class="w-full h-full object-cover max-w-full" />
              <span class="absolute top-3 start-3 px-3 py-1 rounded-full text-xs font-bold badge-gold">${ar ? 'مشروع محوري · ISEF' : 'Flagship · ISEF'}</span>
            </div>
            <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <h2 class="text-xl sm:text-2xl font-black">${ar ? 'DT Edu — توأم رقمي للفصل الدراسي بحساسات ESP32' : 'DT Edu — Classroom Digital Twin with ESP32'}</h2>
              <p class="text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? 'منصة تعليمية تربط حساسات حقيقية (الحرارة، الرطوبة، الإضاءة، والضوضاء) بلوحات تحكم لحظية للمدير والمعلم والطالب وولي الأمر.' : 'Connects real classroom ESP32 sensors to live dashboards for admin, teacher, student, and parent roles.'}</p>
              <div class="flex flex-wrap gap-3 mt-5">
                <button type="button" data-open-project="dtes" class="px-4 py-2 rounded-xl text-xs sm:text-sm gold-btn">${ar ? 'تفاصيل المشروع' : 'Project Details'}</button>
                <a href="mailto:info@dfteam-eg.com?subject=${encodeURIComponent('طلب مراجعة تحكيمية — مشروع DT Edu')}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold outline-btn"><i data-lucide="lock" class="w-4 h-4"></i><span>${ar ? 'طلب وصول للجان التحكيم' : 'Judge Review Request'}</span></a>
              </div>
            </div>
          </div>

          <!-- Interactive Dual Sandbox -->
          <div class="surface-static rounded-3xl p-5 sm:p-7 mb-8 border" style="border-color: var(--border-strong);">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
              <div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold badge-gold mb-1.5"><i data-lucide="cpu" class="w-3.5 h-3.5"></i> ${ar ? 'مختبر التجربة الحية' : 'Live Interactive Sandbox'}</span>
                <h2 class="text-lg sm:text-xl font-black">${ar ? 'محاكي التوأم الرقمي (DT Edu) + تجربة العامية المصرية (IDOS)' : 'DT Edu Sensor Simulator + IDOS Arabic Demo'}</h2>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <div class="rounded-2xl px-4 py-2 text-center border" style="background: var(--bg-secondary); border-color: var(--border-subtle);">
                  <div class="text-[11px]" style="color: var(--text-muted);">${ar ? 'مؤشر جودة الفصل' : 'Comfort Score'}</div>
                  <div id="simScoreVal" class="text-2xl font-black gold-text">94%</div>
                </div>
                <button type="button" id="simResetBtn" class="px-3.5 py-2 rounded-xl text-xs font-bold outline-btn">${ar ? 'إعادة ضبط' : 'Reset'}</button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="rounded-2xl p-3.5" style="background: var(--bg-secondary);"><div class="flex justify-between text-xs font-bold mb-2"><span>${ar ? 'الحرارة (DHT11)' : 'Temp (DHT11)'}</span><span id="simTempRead" style="color: var(--cyan);" dir="ltr">23 °C</span></div><input id="simTemp" type="range" min="14" max="42" value="23" class="w-full accent-cyan-400 cursor-pointer" /></div>
              <div class="rounded-2xl p-3.5" style="background: var(--bg-secondary);"><div class="flex justify-between text-xs font-bold mb-2"><span>${ar ? 'الرطوبة' : 'Humidity'}</span><span id="simHumRead" style="color: var(--cyan);" dir="ltr">48 %</span></div><input id="simHum" type="range" min="20" max="90" value="48" class="w-full accent-cyan-400 cursor-pointer" /></div>
              <div class="rounded-2xl p-3.5" style="background: var(--bg-secondary);"><div class="flex justify-between text-xs font-bold mb-2"><span>${ar ? 'الإضاءة (LDR)' : 'Light (LDR)'}</span><span id="simLightRead" style="color: var(--cyan);" dir="ltr">450 Lux</span></div><input id="simLight" type="range" min="50" max="900" step="10" value="450" class="w-full accent-cyan-400 cursor-pointer" /></div>
              <div class="rounded-2xl p-3.5" style="background: var(--bg-secondary);"><div class="flex justify-between text-xs font-bold mb-2"><span>${ar ? 'الضوضاء' : 'Noise'}</span><span id="simNoiseRead" style="color: var(--cyan);" dir="ltr">42 dB</span></div><input id="simNoise" type="range" min="25" max="95" value="42" class="w-full accent-cyan-400 cursor-pointer" /></div>
            </div>
            <div id="simAlertBox" class="mt-4 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border" style="background: var(--bg-secondary);"></div>
            <div class="mt-6 pt-5 border-t" style="border-color: var(--border-subtle);">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span class="font-extrabold text-sm">${ar ? 'تجربة فهم العامية المصرية في نظام IDOS' : 'IDOS Egyptian Arabic Triage Demo'}</span>
                <span class="text-[11px]" style="color: var(--text-muted);">${ar ? 'عرض تقني تجريبي — لا يغني عن الطبيب' : 'Technical demo — not medical advice'}</span>
              </div>
              <div class="flex flex-wrap gap-2 mb-3">
                <button type="button" data-idos-sample="صداع وزغللة وإرهاق من امبارح" class="px-3 py-1 rounded-full text-xs pill-btn">«صداع وزغللة وإرهاق»</button>
                <button type="button" data-idos-sample="سخونية عالية وكحة ناشفة وضيق نفس" class="px-3 py-1 rounded-full text-xs pill-btn">«سخونية وكحة ناشفة»</button>
                <button type="button" data-idos-sample="وجع في بطني ومغص بعد الأكل" class="px-3 py-1 rounded-full text-xs pill-btn">«وجع في البطن ومغص»</button>
              </div>
              <div class="flex flex-col sm:flex-row gap-2">
                <input id="idosInput" type="text" class="flex-1 rounded-xl px-3.5 py-2 text-xs sm:text-sm input-field" placeholder="${ar ? 'اكتب وصفًا بالعامية المصرية...' : 'Enter symptoms in Egyptian Arabic...'}" />
                <button type="button" id="idosAnalyzeBtn" class="px-5 py-2 rounded-xl text-xs font-bold gold-btn shrink-0">${ar ? 'تحليل تجريبي' : 'Analyze Demo'}</button>
              </div>
              <div id="idosResultBox" class="hidden mt-3 rounded-xl p-3.5 text-xs sm:text-sm border" style="background: var(--bg-secondary); border-color: var(--border-strong);"></div>
            </div>
          </div>

          <div id="projectFilters" class="flex flex-wrap gap-2 mb-6"></div>
          <div id="projectsGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
        </section>`;
      renderProjectsGrid();
      updateSimulator();
    } else if (p === 'research') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-4 space-y-5">
              <div>
                <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">SCIENTIFIC RESEARCH</span>
                <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'الأبحاث العلمية الموثّقة' : 'Documented Research Papers'}</h1>
                <p class="text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? 'خمس أوراق بحثية أعدّها طلاب الفريق مع توثيق نوع النتائج ونسخ الاستشهاد الأكاديمي (APA)، مع حفظ حقوق الملكية الفكرية للأكواد البحثية.' : 'Five student research papers with transparent methodology and one-click APA citation copy.'}</p>
              </div>
              <div class="surface-static rounded-3xl overflow-hidden">
                <img src="${imgRes}" alt="Quantum & Robotics Research" class="w-full h-52 object-cover max-w-full" />
                <div class="p-4 text-xs" style="color: var(--text-muted);">${ar ? 'الحوسبة الكمية، الروبوتات اللينة، الصيانة التنبؤية، شبكات LoRa، والروبوتات المتنقلة.' : 'Quantum computing, soft robotics, predictive maintenance, LoRa, and mobile robotics.'}</div>
              </div>
              <div id="researchFilters" class="flex flex-wrap gap-2"></div>
            </div>
            <div class="lg:col-span-8 space-y-4" id="researchList"></div>
          </div>
        </section>`;
      renderResearchList();
    } else if (p === 'news') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">NEWSROOM &amp; MEDIA</span>
              <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'أخبار الفريق والمركز الإعلامي' : 'Newsroom & Media Hub'}</h1>
              <p class="text-sm sm:text-base mt-2 max-w-2xl" style="color: var(--text-secondary);">${ar ? 'تغطيات الصحافة المصرية، ومقاطع استضافة الفريق على قناة «الحدث اليوم» بمشغّل مدمج، ومنشورات الصفحة الرسمية على فيسبوك.' : 'Egyptian press coverage, embedded Al-Hadath Al-Youm TV clips, and official Facebook updates.'}</p>
            </div>
            <button type="button" id="copyPressKitBtn" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold outline-btn shrink-0">
              <i data-lucide="file-text" class="w-4 h-4" style="color: var(--gold);"></i>
              <span>${ar ? 'نسخ النبذة الصحفية (Press Kit)' : 'Copy Press Kit'}</span>
            </button>
          </div>
          <div id="newsFilters" class="flex flex-wrap gap-2 mb-6"></div>
          <div id="newsGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
        </section>`;
      renderNewsGrid();
    } else if (p === 'activities') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">ACTIVITIES TIMELINE</span>
              <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'سجل الأنشطة والمحطات الموثّقة (22)' : 'Documented Milestones (22)'}</h1>
              <p class="text-sm mt-2 max-w-2xl" style="color: var(--text-secondary);">${ar ? 'من أغسطس 2025 حتى ديسمبر 2026: حملات Upgrade، معرض ISEF، مكتبة مصر العامة، الحدث اليوم، ومسابقات القليوبية.' : 'From Aug 2025 through Dec 2026: Upgrade campaigns, ISEF, Misr Public Library, TV appearances, and Qalyubia Competition.'}</p>
            </div>
            <div id="activityYearFilters" class="flex gap-1.5"></div>
          </div>
          <div id="activityCatFilters" class="flex flex-wrap gap-2 mb-6"></div>
          <div id="activitiesList" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
        </section>`;
      renderActivitiesGrid();
    } else if (p === 'team') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">PEOPLE</span>
              <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'الإشراف وقيادة وأعضاء الفريق' : 'Supervision, Leadership & Members'}</h1>
              <p class="text-sm mt-2 max-w-2xl" style="color: var(--text-secondary);">${ar ? 'مشرفان من مركز التطوير التكنولوجي بإدارة بنها التعليمية و21 عضوًا طلابيًا في 4 أقسام متكاملة.' : '2 institutional supervisors from Benha Tech Development Center and 21 student members across 4 units.'}</p>
            </div>
            <div id="teamFilters" class="flex flex-wrap gap-2"></div>
          </div>
          <div id="teamGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"></div>
        </section>`;
      renderTeamGrid();
    } else if (p === 'competition') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="surface-static rounded-3xl p-6 sm:p-10 circuit-accent border" style="border-color: var(--border-strong);">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-6 space-y-5">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold badge-gold"><i data-lucide="trophy" class="w-3.5 h-3.5"></i> ${ar ? 'محافظة القليوبية · ديسمبر 2026' : 'Qalyubia · Dec 2026'}</div>
                <h1 class="text-3xl sm:text-4xl font-black">${ar ? 'بوابة «مسابقة الأنامل الرقمية» بالقليوبية' : 'Qalyubia Digital Fingers Competition'}</h1>
                <p class="text-sm sm:text-base leading-relaxed" style="color: var(--text-secondary);">${ar ? 'مبادرة لاكتشاف ورعاية المبتكرين الشباب في البرمجة والروبوتات والذكاء الاصطناعي على مستوى القليوبية بالتعاون المقترح مع مديرية الشباب والرياضة وكيان شباب الدلتا.' : 'Governorate-wide initiative for young innovators in AI, coding, and robotics in proposed partnership with Qalyubia Youth & Sports Directorate and Delta Youth Entity.'}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${DATA.compTracks.map(t => `<div class="rounded-2xl p-3.5 border" style="background: var(--bg-secondary); border-color: var(--border-subtle);"><div class="flex items-center gap-2 font-extrabold text-xs sm:text-sm" style="color: var(--cyan);"><i data-lucide="${t.icon}" class="w-4 h-4"></i><span>${ar ? t.ar : t.en}</span></div><div class="text-[11px] mt-1" style="color: var(--text-muted);">${ar ? t.subAr : t.subEn}</div></div>`).join('')}
                </div>
              </div>
              <div class="lg:col-span-6 rounded-2xl p-6 border" style="background: var(--bg-secondary); border-color: var(--border-subtle);">
                <h2 class="text-lg font-extrabold mb-1">${ar ? 'التسجيل المبدئي للفرق والمبتكرين' : 'Team Pre-Registration'}</h2>
                <p class="text-xs mb-4" style="color: var(--text-muted);">${ar ? 'أكمل البيانات لتجهيز استمارة تسجيل منظّمة جاهزة للإرسال للجنة التنسيق.' : 'Complete details to generate a structured registration email.'}</p>
                <form id="compForm" class="space-y-3">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input id="compTeamName" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'اسم الفريق أو المتسابق *' : 'Team / Applicant Name *'}" />
                    <input id="compCity" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'المدينة / المركز *' : 'City / District *'}" />
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input id="compSchool" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'المدرسة أو مركز الشباب *' : 'School / Youth Centre *'}" />
                    <select id="compTrackSelect" class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field">
                      <option value="الذكاء الاصطناعي والبرمجة">الذكاء الاصطناعي والبرمجة</option>
                      <option value="الروبوتات والأنظمة المدمجة (IoT)">الروبوتات والأنظمة المدمجة (IoT)</option>
                      <option value="التطبيقات التعليمية والمجتمعية">التطبيقات التعليمية والمجتمعية</option>
                      <option value="البحث العلمي والابتكار">البحث العلمي والابتكار</option>
                    </select>
                  </div>
                  <textarea id="compIdea" rows="3" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'ملخص مختصر لفكرة المشروع *' : 'Brief project summary *'}"></textarea>
                  <div class="flex flex-wrap gap-2">
                    <button type="submit" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm gold-btn">${ar ? 'تجهيز استمارة المسابقة' : 'Prepare Registration'}</button>
                    <button type="button" id="compCopyBtn" class="hidden px-4 py-2.5 rounded-xl text-xs font-bold outline-btn">${ar ? 'نسخ' : 'Copy'}</button>
                    <a id="compMailto" href="mailto:info@dfteam-eg.com" class="hidden px-4 py-2.5 rounded-xl text-xs font-bold outline-btn">${ar ? 'إرسال بالبريد' : 'Open Email'}</a>
                  </div>
                </form>
                <div id="compPreview" class="hidden mt-3 rounded-xl p-3 text-xs whitespace-pre-line border" style="background: var(--bg-card); border-color: var(--border-strong); color: var(--text-secondary);"></div>
              </div>
            </div>
          </div>
        </section>`;
    } else if (p === 'certificates') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
          <div>
            <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">SERVICES &amp; VERIFICATION</span>
            <h1 class="text-3xl sm:text-4xl font-black mt-1">${ar ? 'التحقق من الشهادات واستضافة ورش المدارس' : 'Certificate Verification & School Workshops'}</h1>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-6 surface-static rounded-3xl p-6 sm:p-8">
              <h2 class="text-xl font-black">${ar ? 'التحقق من الشهادات الرقمية' : 'Verify Digital Certificates'}</h2>
              <p class="text-xs sm:text-sm mt-2" style="color: var(--text-secondary);">${ar ? 'أدخل الكود المطبوع على شهادات حملة Upgrade أو TOT للتحقق الفوري.' : 'Enter the printed certificate ID for instant verification.'}</p>
              <div class="flex flex-wrap gap-1.5 mt-3 mb-4 text-[11px]">
                <span style="color: var(--text-muted);">${ar ? 'أكواد تجريبية:' : 'Demo IDs:'}</span>
                <button type="button" data-cert-sample="DF-2026-UPG-001" class="px-2 py-0.5 rounded-md font-mono pill-btn">DF-2026-UPG-001</button>
                <button type="button" data-cert-sample="DF-2026-TOT-002" class="px-2 py-0.5 rounded-md font-mono pill-btn">DF-2026-TOT-002</button>
                <button type="button" data-cert-sample="DF-2025-ISEF-003" class="px-2 py-0.5 rounded-md font-mono pill-btn">DF-2025-ISEF-003</button>
              </div>
              <form id="certForm" class="flex flex-col sm:flex-row gap-2">
                <input id="certInput" type="text" dir="ltr" class="flex-1 rounded-xl px-3.5 py-2.5 text-sm font-mono input-field" placeholder="DF-2026-UPG-001" />
                <button type="submit" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm gold-btn shrink-0">${ar ? 'تحقق الآن' : 'Verify'}</button>
              </form>
              <div id="certResult" class="hidden mt-4 rounded-2xl p-4 border text-xs sm:text-sm"></div>
            </div>
            <div class="lg:col-span-6 surface-static rounded-3xl p-6 sm:p-8">
              <h2 class="text-xl font-black">${ar ? 'استضف ورشة Upgrade في مدرستك' : 'Host an Upgrade Workshop'}</h2>
              <p class="text-xs sm:text-sm mt-2 mb-4" style="color: var(--text-secondary);">${ar ? 'لمديري المدارس ومراكز الشباب لطلب استضافة ورشة مجانية أو عرض عملي لمشاريع الفريق.' : 'For school principals and youth centres to request a free workshop.'}</p>
              <form id="hostForm" class="space-y-3">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input id="hostOrg" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'اسم المدرسة أو مركز الشباب *' : 'School / Centre Name *'}" />
                  <input id="hostPerson" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'اسم المسؤول *' : 'Contact Person *'}" />
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input id="hostPhone" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'رقم الهاتف *' : 'Phone *'}" />
                  <select id="hostProgram" class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field">
                    <option value="حملة Upgrade (توعية ومهارات رقمية)">حملة Upgrade (توعية ومهارات رقمية)</option>
                    <option value="عرض عملي للتوأم الرقمي DT Edu">عرض عملي للتوأم الرقمي DT Edu</option>
                    <option value="ورشة البرمجة والذكاء الاصطناعي">ورشة البرمجة والذكاء الاصطناعي</option>
                  </select>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="submit" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm gold-btn">${ar ? 'تجهيز طلب الاستضافة' : 'Prepare Request'}</button>
                  <a id="hostMailto" href="mailto:info@dfteam-eg.com" class="hidden px-4 py-2.5 rounded-xl text-xs font-bold outline-btn">${ar ? 'إرسال بالبريد' : 'Open Email'}</a>
                </div>
              </form>
              <div id="hostPreview" class="hidden mt-3 rounded-xl p-3 text-xs whitespace-pre-line border" style="background: var(--bg-secondary); border-color: var(--border-strong); color: var(--text-secondary);"></div>
            </div>
          </div>
          <div class="surface-static rounded-3xl p-6 sm:p-8">
            <h2 class="text-xl font-black mb-4">${ar ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</h2>
            <div class="space-y-2.5">
              ${DATA.faqs.map((f, idx) => `<div class="rounded-2xl border overflow-hidden" style="background: var(--bg-secondary); border-color: var(--border-subtle);"><button type="button" data-faq-toggle="${idx}" class="w-full px-4 py-3.5 text-start flex items-center justify-between gap-3 font-bold text-xs sm:text-sm"><span>${ar ? f.qAr : f.qEn}</span><i data-lucide="chevron-down" class="w-4 h-4 shrink-0" style="color: var(--cyan);"></i></button><div id="faqAns_${idx}" class="hidden px-4 pb-4 text-xs sm:text-sm leading-relaxed" style="color: var(--text-secondary);">${ar ? f.aAr : f.aEn}</div></div>`).join('')}
            </div>
          </div>
        </section>`;
    } else if (p === 'about') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-5 space-y-5">
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">ABOUT DF TEAM</span>
              <h1 class="text-3xl sm:text-4xl font-black">${ar ? 'عن فريق الأنامل الرقمية بإدارة بنها' : 'About Digital Fingers Team'}</h1>
              <p class="text-sm sm:text-base leading-relaxed" style="color: var(--text-secondary);">${ar ? 'بدأ الفريق في صيف 2025 داخل مدرسة الشهيد مدحت طلعت الرسمية للغات، ثم اعتُمد رسميًا على مستوى إدارة بنها التعليمية ليضم طلابًا من مختلف المدارس. ومنذ يناير 2026 أصبح مقره الدائم مركز التطوير التكنولوجي بالإدارة التابعة لمديرية التربية والتعليم بالقليوبية.' : 'Founded in summer 2025 at Shahid Medhat Talaat Language School, officially accredited across Benha Educational Administration, and headquartered at the Technology Development Center since January 2026.'}</p>
              <div class="surface-static rounded-2xl p-5 space-y-3">
                <div><div class="text-xs font-bold" style="color: var(--gold-bright);">${ar ? 'الرؤية' : 'Vision'}</div><p class="text-sm mt-1" style="color: var(--text-secondary);">${ar ? 'جيل من الطلاب قادر على بناء التقنيات التي يحتاجها مجتمعه، بدءًا من بنها والقليوبية.' : 'A generation of students building the technology their community needs.'}</p></div>
                <div class="section-divider"></div>
                <div><div class="text-xs font-bold" style="color: var(--gold-bright);">${ar ? 'الرسالة' : 'Mission'}</div><p class="text-sm mt-1" style="color: var(--text-secondary);">${ar ? 'تمكين الطلاب تقنيًا وقياديًا وتنفيذ مشاريع تعليمية وتنموية موثّقة والمشاركة في المسابقات العلمية.' : 'Empowering students technically and in leadership through documented projects and science competitions.'}</p></div>
              </div>
            </div>
            <div class="lg:col-span-7 space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${DATA.units.map(u => `<div class="surface-card rounded-2xl p-5"><div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3 badge-cyan"><i data-lucide="${u.icon}" class="w-5 h-5"></i></div><h3 class="font-extrabold text-base">${ar ? u.titleAr : u.titleEn}</h3><p class="text-xs sm:text-sm mt-1.5" style="color: var(--text-secondary);">${ar ? u.descAr : u.descEn}</p></div>`).join('')}
              </div>
              <div class="surface-static rounded-2xl p-6 border" style="border-color: var(--border-strong);">
                <div class="flex items-center gap-2 font-extrabold text-base mb-2" style="color: var(--gold-bright);"><i data-lucide="shield-alert" class="w-5 h-5"></i><span>${ar ? 'سياسة حماية الملكية الفكرية وبوابة التحكيم' : 'Intellectual Property & Judges Access Policy'}</span></div>
                <p class="text-xs sm:text-sm leading-relaxed" style="color: var(--text-secondary);">${ar ? 'حفاظًا على حقوق طلاب الفريق ومنعًا لنسخ أو تسريب الأكواد البرمجية قبل تحكيم مسابقات ISEF ومسابقات المحافظة، لا تُنشر روابط الدخول المباشر إلى الأكواد المصدرية علنًا على الموقع. يمكن لأعضاء لجان التحكيم والمشرفين الرسميين طلب نسخة مراجعة موثّقة عبر البريد الرسمي.' : 'To safeguard student innovations before ISEF and regional competitions, direct source-code access is restricted publicly. Official judges and supervisors may request verified review access via email.'}</p>
                <a href="mailto:info@dfteam-eg.com?subject=${encodeURIComponent('طلب وصول رسمي للجان التحكيم — DF Team')}" class="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl text-xs font-bold gold-btn"><i data-lucide="mail" class="w-4 h-4"></i><span>${ar ? 'طلب وصول تحكيمي رسمي' : 'Request Judge Access'}</span></a>
              </div>
            </div>
          </div>
        </section>`;
    } else if (p === 'contact') {
      main.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-5 space-y-5">
              <span class="text-xs font-black tracking-widest uppercase" style="color: var(--cyan);">CONTACT &amp; JOIN</span>
              <h1 class="text-3xl sm:text-4xl font-black">${ar ? 'تواصل معنا أو انضم للفريق' : 'Contact & Join DF Team'}</h1>
              <div class="surface-static rounded-2xl p-5 space-y-4 text-sm">
                <div class="flex items-start gap-3"><i data-lucide="mail" class="w-5 h-5 mt-0.5" style="color: var(--cyan);"></i><div><div class="text-xs" style="color: var(--text-muted);">${ar ? 'البريد الإلكتروني' : 'Email'}</div><a href="mailto:info@dfteam-eg.com" class="font-bold hover:underline">info@dfteam-eg.com</a></div></div>
                <div class="flex items-start gap-3"><i data-lucide="phone" class="w-5 h-5 mt-0.5" style="color: var(--cyan);"></i><div><div class="text-xs" style="color: var(--text-muted);">${ar ? 'الهاتف' : 'Phone'}</div><a href="tel:+201557732629" dir="ltr" class="font-bold hover:underline inline-block">0155 773 2629</a></div></div>
                <div class="flex items-start gap-3"><i data-lucide="map-pin" class="w-5 h-5 mt-0.5" style="color: var(--cyan);"></i><div><div class="text-xs" style="color: var(--text-muted);">${ar ? 'المقر' : 'Headquarters'}</div><div class="font-semibold">${ar ? 'مركز التطوير التكنولوجي، إدارة بنها التعليمية، القليوبية، مصر' : 'Technology Development Center, Benha Educational Administration, Qalyubia, Egypt'}</div></div></div>
              </div>
            </div>
            <div class="lg:col-span-7 surface-static rounded-3xl p-6 sm:p-8">
              <h2 class="text-xl font-extrabold mb-1">${ar ? 'استمارة التقديم للانضمام لفريق الأنامل الرقمية' : 'DF Team Membership Application'}</h2>
              <p class="text-xs sm:text-sm mb-5" style="color: var(--text-muted);">${ar ? 'التدريبات مجانية بالكامل ولا يُشترط خبرة مسبقة — الالتزام الأسبوعي 5–10 ساعات.' : '100% free trainings, no prior experience required (5–10 hrs/week).'}</p>
              <form id="joinForm" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input id="applicantName" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'الاسم الكامل *' : 'Full Name *'}" />
                  <input id="applicantSchool" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'المدرسة *' : 'School *'}" />
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input id="applicantGrade" type="text" required class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'الصف الدراسي *' : 'Grade *'}" />
                  <select id="applicantTrack" class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field">
                    <option value="البرمجة">البرمجة (Programming)</option>
                    <option value="الروبوتكس">الروبوتكس (Robotics)</option>
                    <option value="الإعلام">الإعلام والتصميم (Media)</option>
                    <option value="العمليات">العمليات وتنظيم الفعاليات (Operations)</option>
                  </select>
                </div>
                <textarea id="applicantNote" rows="3" class="w-full rounded-xl px-3.5 py-2.5 text-sm input-field" placeholder="${ar ? 'اهتماماتك التقنية (اختياري)...' : 'Tech interests (optional)...'}"></textarea>
                <div class="flex flex-wrap gap-3">
                  <button type="submit" class="px-6 py-3 rounded-xl text-sm gold-btn">${ar ? 'تجهيز طلب الانضمام' : 'Generate Application'}</button>
                  <button type="button" id="copyAppBtn" class="hidden px-4 py-3 rounded-xl text-sm font-bold outline-btn">${ar ? 'نسخ الطلب' : 'Copy'}</button>
                  <a id="mailtoAppLink" href="mailto:info@dfteam-eg.com" class="hidden px-4 py-3 rounded-xl text-sm font-bold outline-btn">${ar ? 'فتح البريد' : 'Open Email'}</a>
                </div>
              </form>
              <div id="applicationPreview" class="hidden mt-4 rounded-2xl p-4 border text-xs sm:text-sm whitespace-pre-line" style="background: var(--bg-secondary); border-color: var(--border-strong); color: var(--text-secondary);"></div>
            </div>
          </div>
        </section>`;
    }

    wirePageEvents();
    if (window.lucide) lucide.createIcons();
  }

  function renderProjectsGrid() {
    const ar = state.lang === 'ar';
    const filterEl = document.getElementById('projectFilters');
    const grid = document.getElementById('projectsGrid');
    if (!filterEl || !grid) return;
    const cats = ['all', ...new Set(DATA.projects.map(p => p.catAr))];
    filterEl.innerHTML = cats.map(c => {
      const label = c === 'all' ? (ar ? `الكل (${DATA.projects.length})` : `All (${DATA.projects.length})`) : (() => {
        const f = DATA.projects.find(x => x.catAr === c);
        return `${ar ? f.catAr : f.catEn} (${DATA.projects.filter(x => x.catAr === c).length})`;
      })();
      return `<button type="button" data-project-cat="${c}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold pill-btn ${state.projectCat === c ? 'active' : ''}">${label}</button>`;
    }).join('');
    const q = state.projectQuery.trim().toLowerCase();
    const list = DATA.projects.filter(p => (state.projectCat === 'all' || p.catAr === state.projectCat) && (!q || `${p.name} ${p.titleAr} ${p.titleEn} ${p.descAr}`.toLowerCase().includes(q)));
    grid.innerHTML = list.map(p => `
      <article class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold badge-gold">${ar ? p.catAr : p.catEn}</span>
            <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full badge-cyan">${ar ? p.statusAr : p.statusEn}</span>
          </div>
          <h3 class="text-lg font-extrabold">${p.name}</h3>
          <div class="text-xs font-bold mt-0.5" style="color: var(--gold-bright);">${ar ? p.titleAr : p.titleEn}</div>
          <p class="text-xs sm:text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? p.descAr : p.descEn}</p>
        </div>
        <div class="pt-3 border-t flex items-center justify-between gap-2" style="border-color: var(--border-subtle);">
          <button type="button" data-open-project="${p.id}" class="text-xs font-bold hover:underline" style="color: var(--cyan);">${ar ? 'تفاصيل المشروع ←' : 'Details →'}</button>
          <span class="inline-flex items-center gap-1 text-[11px] font-semibold" style="color: var(--text-muted);"><i data-lucide="lock" class="w-3 h-3"></i> ${ar ? 'الكود محمي' : 'Code Protected'}</span>
        </div>
      </article>`).join('');
  }

  function renderResearchList() {
    const ar = state.lang === 'ar';
    const filterEl = document.getElementById('researchFilters');
    const listEl = document.getElementById('researchList');
    if (!filterEl || !listEl) return;
    const types = ['all', ...new Set(DATA.research.map(r => r.typeAr))];
    filterEl.innerHTML = types.map(t => {
      const label = t === 'all' ? (ar ? `الكل (${DATA.research.length})` : `All (${DATA.research.length})`) : (() => {
        const f = DATA.research.find(x => x.typeAr === t);
        return ar ? f.typeAr : f.typeEn;
      })();
      return `<button type="button" data-research-type="${t}" class="px-3 py-1.5 rounded-full text-xs font-semibold pill-btn ${state.researchType === t ? 'active' : ''}">${label}</button>`;
    }).join('');
    const list = DATA.research.filter(r => state.researchType === 'all' || r.typeAr === state.researchType);
    listEl.innerHTML = list.map(r => `
      <article class="surface-card rounded-2xl p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold badge-gold">${r.code}</span>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold badge-muted">${ar ? r.typeAr : r.typeEn}</span>
            <span class="text-xs" style="color: var(--text-muted);">${ar ? r.domainAr : r.domainEn}</span>
          </div>
          <span class="text-xs" style="color: var(--text-muted);">${ar ? r.dateAr : r.dateEn}</span>
        </div>
        <h3 class="text-sm sm:text-base font-bold leading-snug mt-1" dir="ltr">${r.title}</h3>
        <p class="text-xs sm:text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? r.summaryAr : r.summaryEn}</p>
        <div class="mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-subtle);">
          <div class="text-xs" style="color: var(--text-muted);"><strong style="color: var(--text-primary);">${ar ? 'إعداد:' : 'Authors:'}</strong> ${ar ? r.authorsAr : r.authorsEn}</div>
          <button type="button" data-open-research="${r.id}" class="px-3.5 py-1.5 rounded-lg text-xs font-bold outline-btn">${ar ? 'التفاصيل ونسخ الاستشهاد (APA)' : 'Details & APA Citation'}</button>
        </div>
      </article>`).join('');
  }

  function renderNewsGrid() {
    const ar = state.lang === 'ar';
    const filterEl = document.getElementById('newsFilters');
    const grid = document.getElementById('newsGrid');
    if (!filterEl || !grid) return;
    const filters = [
      { id: 'all', ar: `الكل (${DATA.news.length})`, en: `All (${DATA.news.length})` },
      { id: 'video', ar: 'تلفزيون ويوتيوب (3)', en: 'TV & YouTube (3)' },
      { id: 'press', ar: 'صحافة (1)', en: 'Press (1)' },
      { id: 'social', ar: 'فيسبوك (2)', en: 'Facebook (2)' }
    ];
    filterEl.innerHTML = filters.map(f => `<button type="button" data-news-filter="${f.id}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold pill-btn ${state.newsFilter === f.id ? 'active' : ''}">${ar ? f.ar : f.en}</button>`).join('');
    const items = DATA.news.filter(n => state.newsFilter === 'all' || n.type === state.newsFilter);
    grid.innerHTML = items.map(n => `
      <article class="surface-card rounded-2xl overflow-hidden flex flex-col justify-between">
        ${n.youtubeId ? `<button type="button" data-play-video="${n.youtubeId}" data-video-title="${(ar ? n.titleAr : n.titleEn).replace(/"/g,'&quot;')}" class="relative w-full h-44 overflow-hidden group text-start block"><img src="https://i.ytimg.com/vi/${n.youtubeId}/hqdefault.jpg" alt="${ar ? n.titleAr : n.titleEn}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" /><div class="absolute inset-0 bg-black/45 flex items-center justify-center"><span class="w-12 h-12 rounded-full flex items-center justify-center gold-btn"><i data-lucide="play" class="w-5 h-5"></i></span></div><span class="absolute bottom-2 end-2 px-2 py-0.5 rounded bg-black/75 text-white text-[11px] font-bold">${n.duration || ''}</span></button>` : ''}
        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${n.type === 'press' ? 'badge-gold' : 'badge-muted'}">${ar ? n.sourceAr : n.sourceEn}</span><span class="text-[11px]" style="color: var(--text-muted);">${ar ? n.dateAr : n.dateEn}</span></div>
            <h3 class="font-extrabold text-sm sm:text-base">${ar ? n.titleAr : n.titleEn}</h3>
            <p class="text-xs sm:text-sm mt-2 leading-relaxed" style="color: var(--text-secondary);">${ar ? n.descAr : n.descEn}</p>
          </div>
          <div class="pt-3 border-t flex items-center justify-between" style="border-color: var(--border-subtle);">
            ${n.youtubeId ? `<button type="button" data-play-video="${n.youtubeId}" data-video-title="${(ar ? n.titleAr : n.titleEn).replace(/"/g,'&quot;')}" class="text-xs font-bold hover:underline" style="color: var(--cyan);">${ar ? 'مشاهدة هنا' : 'Watch Here'}</button>` : `<span class="text-[11px] font-semibold" style="color: var(--gold-bright);">${ar ? 'تغطية موثّقة' : 'Verified'}</span>`}
            <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold hover:underline" style="color: var(--text-muted);">${ar ? 'فتح المصدر ↗' : 'Open ↗'}</a>
          </div>
        </div>
      </article>`).join('');
  }

  function renderActivitiesGrid() {
    const ar = state.lang === 'ar';
    const yEl = document.getElementById('activityYearFilters');
    const cEl = document.getElementById('activityCatFilters');
    const listEl = document.getElementById('activitiesList');
    if (!yEl || !cEl || !listEl) return;
    yEl.innerHTML = ['all','2026','2025'].map(y => `<button type="button" data-act-year="${y}" class="px-3 py-1.5 rounded-full text-xs font-bold pill-btn ${state.activityYear === y ? 'active' : ''}">${y === 'all' ? (ar ? 'كل السنوات' : 'All') : y}</button>`).join('');
    const cats = ['all', ...new Set(DATA.activities.map(a => a.catAr))];
    cEl.innerHTML = cats.map(c => {
      const label = c === 'all' ? (ar ? `الكل (${DATA.activities.length})` : `All (${DATA.activities.length})`) : (() => {
        const f = DATA.activities.find(x => x.catAr === c);
        return ar ? f.catAr : f.catEn;
      })();
      return `<button type="button" data-act-cat="${c}" class="px-3 py-1.5 rounded-full text-xs font-semibold pill-btn ${state.activityCat === c ? 'active' : ''}">${label}</button>`;
    }).join('');
    const items = DATA.activities.filter(a => (state.activityYear === 'all' || a.year === state.activityYear) && (state.activityCat === 'all' || a.catAr === state.activityCat));
    listEl.innerHTML = items.map(a => `
      <article class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold badge-gold">${ar ? a.catAr : a.catEn}</span><span class="text-xs" style="color: var(--text-muted);">${ar ? a.dateAr : a.dateEn}</span></div>
          <h3 class="font-extrabold text-sm sm:text-base">${ar ? a.titleAr : a.titleEn}</h3>
          <p class="text-xs sm:text-sm mt-1.5 leading-relaxed" style="color: var(--text-secondary);">${ar ? a.descAr : a.descEn}</p>
        </div>
        <div class="text-xs pt-2 border-t" style="border-color: var(--border-subtle); color: var(--text-muted);">${ar ? a.locAr : a.locEn}</div>
      </article>`).join('');
  }

  function renderTeamGrid() {
    const ar = state.lang === 'ar';
    const fEl = document.getElementById('teamFilters');
    const gEl = document.getElementById('teamGrid');
    if (!fEl || !gEl) return;
    const units = [
      {id:'all', ar:'الكل (23)', en:'All (23)'}, {id:'supervision', ar:'الإشراف (2)', en:'Supervision (2)'},
      {id:'leadership', ar:'القيادة (8)', en:'Leadership (8)'}, {id:'programming', ar:'البرمجة (7)', en:'Programming (7)'},
      {id:'robotics', ar:'الروبوتكس (1)', en:'Robotics (1)'}, {id:'media', ar:'الإعلام (2)', en:'Media (2)'},
      {id:'operations', ar:'العمليات (3)', en:'Operations (3)'}
    ];
    fEl.innerHTML = units.map(u => `<button type="button" data-team-unit="${u.id}" class="px-3 py-1.5 rounded-full text-xs font-semibold pill-btn ${state.teamUnit === u.id ? 'active' : ''}">${ar ? u.ar : u.en}</button>`).join('');
    const list = DATA.team.filter(m => state.teamUnit === 'all' || m.unit === state.teamUnit);
    gEl.innerHTML = list.map(m => {
      const name = ar ? m.nameAr : m.nameEn;
      const init = name.replace(/^أ\.\s*|^Mr\.\s*|^Ms\.\s*/i, '').slice(0, 2);
      return `<div class="surface-card rounded-2xl p-4 flex flex-col justify-between gap-3"><div class="flex items-center gap-3"><div class="w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 badge-cyan">${init}</div><div class="min-w-0"><div class="font-bold text-sm truncate">${name}</div><div class="text-xs truncate" style="color: var(--text-muted);">${ar ? m.roleAr : m.roleEn}</div></div></div>${m.works.length ? `<div class="flex flex-wrap gap-1.5 pt-2 border-t" style="border-color: var(--border-subtle);">${m.works.map(w => `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold badge-muted">${w}</span>`).join('')}</div>` : ''}</div>`;
    }).join('');
  }

  function updateSimulator() {
    const tEl = document.getElementById('simTemp');
    if (!tEl) return;
    const ar = state.lang === 'ar';
    const temp = Number(tEl.value), hum = Number(document.getElementById('simHum').value), light = Number(document.getElementById('simLight').value), noise = Number(document.getElementById('simNoise').value);
    document.getElementById('simTempRead').textContent = `${temp} °C`;
    document.getElementById('simHumRead').textContent = `${hum} %`;
    document.getElementById('simLightRead').textContent = `${light} Lux`;
    document.getElementById('simNoiseRead').textContent = `${noise} dB`;
    let score = 100; const alerts = [];
    if (temp < 19 || temp > 27) { score -= Math.min(30, Math.abs(temp - 23) * 2.5); alerts.push(ar ? 'درجة الحرارة خارج النطاق المثالي' : 'Temperature outside optimal range'); }
    if (hum < 35 || hum > 65) { score -= Math.min(20, Math.abs(hum - 50) * 0.7); alerts.push(ar ? 'الرطوبة خارج النطاق المثالي' : 'Humidity outside optimal range'); }
    if (light < 300 || light > 650) { score -= Math.min(20, Math.abs(light - 450) * 0.06); alerts.push(ar ? 'مستوى الإضاءة غير متوازن' : 'Lighting level suboptimal'); }
    if (noise > 58) { score -= Math.min(30, (noise - 55) * 1.1); alerts.push(ar ? 'تنبيه ضوضاء (Buzzer)' : 'High noise buzzer alert'); }
    score = Math.max(0, Math.round(score));
    document.getElementById('simScoreVal').textContent = `${score}%`;
    const box = document.getElementById('simAlertBox');
    box.style.borderColor = !alerts.length ? 'rgba(16,185,129,0.45)' : 'rgba(245,185,53,0.55)';
    box.style.color = !alerts.length ? '#34d399' : '#ffd369';
    box.textContent = !alerts.length ? (ar ? 'بيئة الفصل مثالية — جميع حساسات ESP32 ضمن النطاق الآمن.' : 'Optimal classroom environment — all ESP32 sensors nominal.') : ((ar ? 'تنبيهات التوأم الرقمي: ' : 'Alerts: ') + alerts.join(' · '));
  }

  function runIdosDemo(raw) {
    const box = document.getElementById('idosResultBox');
    if (!box) return;
    const ar = state.lang === 'ar', txt = (raw || '').trim();
    if (!txt) { box.classList.add('hidden'); return; }
    let dept = ar ? 'عيادة الباطنة العامة (تقييم مبدئي)' : 'General Internal Medicine';
    if (/صداع|زغلل|دوخ/.test(txt)) dept = ar ? 'الباطنة / الأعصاب أو الرمد' : 'Internal Medicine / Neurology / Ophthalmology';
    else if (/سخون|كح|نفس|صدر/.test(txt)) dept = ar ? 'الصدرية / الجهاز التنفسي' : 'Pulmonology / Respiratory';
    else if (/بطن|مغص|معد/.test(txt)) dept = ar ? 'الجهاز الهضمي والباطنة' : 'Gastroenterology';
    box.innerHTML = `<strong style="color: var(--cyan);">${ar ? 'التخصص المقترح (تجريبي): ' : 'Suggested Specialty (Demo): '}</strong>${dept}`;
    box.classList.remove('hidden');
  }

  function openProjectModal(id) {
    const p = DATA.projects.find(x => x.id === id);
    if (!p) return;
    const ar = state.lang === 'ar';
    document.getElementById('detailModalBody').innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2"><span class="px-3 py-1 rounded-full text-xs font-bold badge-gold">${ar ? p.catAr : p.catEn}</span><span class="px-3 py-1 rounded-full text-xs font-semibold badge-cyan">${ar ? p.statusAr : p.statusEn}</span></div>
        <h3 class="text-2xl font-black">${p.name}</h3>
        <p class="text-sm font-bold" style="color: var(--gold-bright);">${ar ? p.titleAr : p.titleEn}</p>
        <p class="text-sm leading-relaxed" style="color: var(--text-secondary);">${ar ? p.descAr : p.descEn}</p>
        <div class="rounded-2xl p-4 text-xs sm:text-sm space-y-2" style="background: var(--bg-secondary);">
          <div><strong>${ar ? 'المساهمون:' : 'Contributors:'}</strong> ${(ar ? p.contributorsAr : p.contributorsEn).join('، ')}</div>
          <div style="color: var(--gold-bright);"><strong>${ar ? 'حماية الملكية الفكرية:' : 'IP Protection:'}</strong> ${ar ? 'الأكواد المصدرية محمية قبل المسابقات، وتُتاح للجان التحكيم الرسمية فقط.' : 'Source code is protected prior to competitions and shared with official judges upon request.'}</div>
        </div>
        <a href="mailto:info@dfteam-eg.com?subject=${encodeURIComponent('طلب مراجعة تحكيمية — ' + p.name)}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm gold-btn"><i data-lucide="lock" class="w-4 h-4"></i><span>${ar ? 'طلب وصول للجان التحكيم' : 'Request Judge Review'}</span></a>
      </div>`;
    document.getElementById('detailModal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function openResearchModal(id) {
    const r = DATA.research.find(x => x.id === id);
    if (!r) return;
    const ar = state.lang === 'ar';
    const apa = `${r.authorsEn} (${r.dateEn.split(' ')[1]}). ${r.title}. Digital Fingers Team (DF Team), Benha Educational Administration.`;
    document.getElementById('detailModalBody').innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2"><span class="px-3 py-1 rounded-full text-xs font-bold badge-gold">${r.code}</span><span class="px-3 py-1 rounded-full text-xs font-semibold badge-muted">${ar ? r.typeAr : r.typeEn}</span></div>
        <h3 class="text-lg font-black" dir="ltr">${r.title}</h3>
        <p class="text-sm leading-relaxed" style="color: var(--text-secondary);">${ar ? r.summaryAr : r.summaryEn}</p>
        <div class="rounded-2xl p-4 text-xs space-y-2" style="background: var(--bg-secondary);">
          <div><strong>${ar ? 'الباحثون:' : 'Authors:'}</strong> ${ar ? r.authorsAr : r.authorsEn}</div>
          <div class="font-mono pt-2 border-t" style="border-color: var(--border-subtle);" dir="ltr">${apa}</div>
        </div>
        <button type="button" id="copyApaBtn" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm gold-btn"><i data-lucide="copy" class="w-4 h-4"></i><span>${ar ? 'نسخ الاستشهاد (APA)' : 'Copy APA Citation'}</span></button>
      </div>`;
    document.getElementById('detailModal').classList.remove('hidden');
    document.getElementById('copyApaBtn').addEventListener('click', () => copyText(apa, ar ? 'تم نسخ الاستشهاد بنجاح' : 'APA citation copied'));
    if (window.lucide) lucide.createIcons();
  }

  function openVideoModal(ytId, title) {
    const ar = state.lang === 'ar';
    document.getElementById('detailModalBody').innerHTML = `
      <div class="space-y-4">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold badge-gold">${ar ? 'قناة الحدث اليوم · يوتيوب' : 'Al-Hadath Al-Youm TV'}</span>
        <h3 class="text-lg font-black">${title}</h3>
        <div class="relative w-full rounded-2xl overflow-hidden border" style="padding-top:56.25%; border-color: var(--border-strong); background:#000;">
          <iframe src="https://www.youtube.com/embed/${ytId}?rel=0" title="${title}" class="absolute inset-0 w-full h-full" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>`;
    document.getElementById('detailModal').classList.remove('hidden');
  }

  function renderGlobalSearch(query) {
    const ar = state.lang === 'ar', q = (query || '').trim().toLowerCase();
    const box = document.getElementById('globalSearchResults');
    const items = [];
    DATA.projects.forEach(p => { if (!q || `${p.name} ${p.titleAr} ${p.catAr}`.toLowerCase().includes(q)) items.push({ t: ar ? 'مشروع' : 'Project', label: `${p.name} — ${ar ? p.titleAr : p.titleEn}`, run: () => { closeSearch(); openProjectModal(p.id); } }); });
    DATA.research.forEach(r => { if (!q || `${r.code} ${r.title} ${r.authorsAr}`.toLowerCase().includes(q)) items.push({ t: ar ? 'بحث' : 'Paper', label: `${r.code} — ${r.title}`, run: () => { closeSearch(); openResearchModal(r.id); } }); });
    DATA.news.forEach(n => { if (!q || `${n.titleAr} ${n.sourceAr}`.toLowerCase().includes(q)) items.push({ t: ar ? 'خبر' : 'News', label: ar ? n.titleAr : n.titleEn, run: () => { closeSearch(); if (n.youtubeId) openVideoModal(n.youtubeId, ar ? n.titleAr : n.titleEn); else navigateTo('news'); } }); });
    const sliced = items.slice(0, 10);
    box.innerHTML = sliced.length ? sliced.map((x, i) => `<button type="button" data-gs="${i}" class="w-full text-start p-3 rounded-xl flex items-center justify-between gap-2 hover:bg-cyan-400/10"><span class="text-xs sm:text-sm font-semibold truncate">${x.label}</span><span class="px-2 py-0.5 rounded text-[10px] font-bold badge-gold shrink-0">${x.t}</span></button>`).join('') : `<div class="p-6 text-center text-xs" style="color: var(--text-muted);">${ar ? 'لا توجد نتائج' : 'No results'}</div>`;
    box.querySelectorAll('[data-gs]').forEach(b => b.addEventListener('click', () => sliced[Number(b.getAttribute('data-gs'))].run()));
  }

  function openSearch() {
    document.getElementById('searchModal').classList.remove('hidden');
    const inp = document.getElementById('globalSearchInput');
    inp.value = ''; renderGlobalSearch(''); setTimeout(() => inp.focus(), 40);
  }
  function closeSearch() { document.getElementById('searchModal').classList.add('hidden'); }
  function closeDetail() { document.getElementById('detailModal').classList.add('hidden'); document.getElementById('detailModalBody').innerHTML = ''; }

  function navigateTo(pageId) {
    if (MODE === 'spa') {
      state.page = pageId;
      try { history.replaceState(null, '', '#/' + (pageId === 'home' ? '' : pageId)); } catch (e) {}
      renderHeaderFooter();
      renderPage();
      wireHeaderEvents();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.href = pageHref(pageId);
    }
  }

  function wireHeaderEvents() {
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; savePrefs(); renderHeaderFooter(); renderPage(); wireHeaderEvents(); };
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; savePrefs(); renderHeaderFooter(); renderPage(); wireHeaderEvents(); };
    const searchBtn = document.getElementById('openSearchBtn');
    if (searchBtn) searchBtn.onclick = openSearch;
    const mobBtn = document.getElementById('mobileMenuBtn');
    if (mobBtn) mobBtn.onclick = () => document.getElementById('mobileMenu').classList.toggle('hidden');
  }

  function wirePageEvents() {
    const pSearch = document.getElementById('projectSearchInput');
    if (pSearch) pSearch.oninput = e => { state.projectQuery = e.target.value; renderProjectsGrid(); if (window.lucide) lucide.createIcons(); };
    ['simTemp','simHum','simLight','simNoise'].forEach(id => { const el = document.getElementById(id); if (el) el.oninput = updateSimulator; });
    const simReset = document.getElementById('simResetBtn');
    if (simReset) simReset.onclick = () => { document.getElementById('simTemp').value=23; document.getElementById('simHum').value=48; document.getElementById('simLight').value=450; document.getElementById('simNoise').value=42; updateSimulator(); };
    const idosBtn = document.getElementById('idosAnalyzeBtn');
    if (idosBtn) idosBtn.onclick = () => runIdosDemo(document.getElementById('idosInput').value);

    const pressBtn = document.getElementById('copyPressKitBtn');
    if (pressBtn) pressBtn.onclick = () => copyText('فريق الأنامل الرقمية (DF Team) — إدارة بنها التعليمية، مركز التطوير التكنولوجي بالقليوبية. 9 مشاريع تقنية محمية للمسابقات و5 أوراق بحثية و21 عضوًا طلابيًا. info@dfteam-eg.com | 0155 773 2629', state.lang === 'ar' ? 'تم نسخ النبذة الصحفية بنجاح' : 'Press Kit copied');

    const compForm = document.getElementById('compForm');
    if (compForm) {
      let lastComp = '';
      compForm.onsubmit = e => {
        e.preventDefault();
        lastComp = `تسجيل مبدئي — مسابقة الأنامل الرقمية بالقليوبية\nالفريق: ${document.getElementById('compTeamName').value}\nالمدينة: ${document.getElementById('compCity').value}\nالمدرسة/المركز: ${document.getElementById('compSchool').value}\nالمحور: ${document.getElementById('compTrackSelect').value}\nالفكرة: ${document.getElementById('compIdea').value}`;
        const prev = document.getElementById('compPreview'); prev.textContent = lastComp; prev.classList.remove('hidden');
        document.getElementById('compCopyBtn').classList.remove('hidden');
        const mail = document.getElementById('compMailto'); mail.href = `mailto:info@dfteam-eg.com?subject=${encodeURIComponent('تسجيل مسابقة الأنامل الرقمية')}&body=${encodeURIComponent(lastComp)}`; mail.classList.remove('hidden');
        showToast(state.lang === 'ar' ? 'تم تجهيز استمارة المسابقة' : 'Registration prepared');
      };
      document.getElementById('compCopyBtn').onclick = () => copyText(lastComp, state.lang === 'ar' ? 'تم النسخ' : 'Copied');
    }

    const certForm = document.getElementById('certForm');
    if (certForm) {
      certForm.onsubmit = e => {
        e.preventDefault();
        const ar = state.lang === 'ar', code = document.getElementById('certInput').value.trim().toUpperCase();
        const box = document.getElementById('certResult'), rec = DATA.sampleCertificates[code];
        box.classList.remove('hidden');
        if (rec) {
          box.style.background = 'rgba(16,185,129,0.1)'; box.style.borderColor = 'rgba(16,185,129,0.45)';
          box.innerHTML = `<div class="font-extrabold text-emerald-400 mb-1">✓ ${ar ? 'شهادة موثّقة (سجل تجريبي)' : 'Verified (Demo)'} — ${code}</div><div>${ar ? rec.holderAr : rec.holderEn}</div><div>${ar ? rec.programAr : rec.programEn} (${rec.date})</div>`;
        } else {
          box.style.background = 'rgba(244,63,94,0.1)'; box.style.borderColor = 'rgba(244,63,94,0.45)';
          box.innerHTML = `<div class="font-bold text-rose-400">${ar ? 'لم يتم العثور على شهادة بهذا الكود.' : 'Certificate ID not found.'}</div>`;
        }
      };
    }

    const hostForm = document.getElementById('hostForm');
    if (hostForm) {
      hostForm.onsubmit = e => {
        e.preventDefault();
        const msg = `طلب استضافة ورشة — فريق الأنامل الرقمية\nالجهة: ${document.getElementById('hostOrg').value}\nالمسؤول: ${document.getElementById('hostPerson').value}\nالهاتف: ${document.getElementById('hostPhone').value}\nالبرنامج: ${document.getElementById('hostProgram').value}`;
        const prev = document.getElementById('hostPreview'); prev.textContent = msg; prev.classList.remove('hidden');
        const mail = document.getElementById('hostMailto'); mail.href = `mailto:info@dfteam-eg.com?subject=${encodeURIComponent('طلب استضافة ورشة Upgrade')}&body=${encodeURIComponent(msg)}`; mail.classList.remove('hidden');
        showToast(state.lang === 'ar' ? 'تم تجهيز طلب الاستضافة' : 'Request ready');
      };
    }

    const joinForm = document.getElementById('joinForm');
    if (joinForm) {
      let lastApp = '';
      joinForm.onsubmit = e => {
        e.preventDefault();
        lastApp = `طلب انضمام لفريق الأنامل الرقمية\nالاسم: ${document.getElementById('applicantName').value}\nالمدرسة: ${document.getElementById('applicantSchool').value}\nالصف: ${document.getElementById('applicantGrade').value}\nالقسم: ${document.getElementById('applicantTrack').value}\nملاحظات: ${document.getElementById('applicantNote').value}`;
        const prev = document.getElementById('applicationPreview'); prev.textContent = lastApp; prev.classList.remove('hidden');
        document.getElementById('copyAppBtn').classList.remove('hidden');
        const mail = document.getElementById('mailtoAppLink'); mail.href = `mailto:info@dfteam-eg.com?subject=${encodeURIComponent('طلب انضمام لفريق الأنامل الرقمية')}&body=${encodeURIComponent(lastApp)}`; mail.classList.remove('hidden');
        showToast(state.lang === 'ar' ? 'تم تجهيز طلب الانضمام' : 'Application ready');
      };
      document.getElementById('copyAppBtn').onclick = () => copyText(lastApp, state.lang === 'ar' ? 'تم نسخ الطلب' : 'Copied');
    }
  }

  document.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (go && MODE === 'spa') { e.preventDefault(); navigateTo(go.getAttribute('data-go')); return; }
    const pCat = e.target.closest('[data-project-cat]');
    if (pCat) { state.projectCat = pCat.getAttribute('data-project-cat'); renderProjectsGrid(); if (window.lucide) lucide.createIcons(); return; }
    const openP = e.target.closest('[data-open-project]');
    if (openP) { openProjectModal(openP.getAttribute('data-open-project')); return; }
    const rType = e.target.closest('[data-research-type]');
    if (rType) { state.researchType = rType.getAttribute('data-research-type'); renderResearchList(); if (window.lucide) lucide.createIcons(); return; }
    const openR = e.target.closest('[data-open-research]');
    if (openR) { openResearchModal(openR.getAttribute('data-open-research')); return; }
    const nF = e.target.closest('[data-news-filter]');
    if (nF) { state.newsFilter = nF.getAttribute('data-news-filter'); renderNewsGrid(); if (window.lucide) lucide.createIcons(); return; }
    const playV = e.target.closest('[data-play-video]');
    if (playV) { openVideoModal(playV.getAttribute('data-play-video'), playV.getAttribute('data-video-title')); return; }
    const actY = e.target.closest('[data-act-year]');
    if (actY) { state.activityYear = actY.getAttribute('data-act-year'); renderActivitiesGrid(); return; }
    const actC = e.target.closest('[data-act-cat]');
    if (actC) { state.activityCat = actC.getAttribute('data-act-cat'); renderActivitiesGrid(); return; }
    const tU = e.target.closest('[data-team-unit]');
    if (tU) { state.teamUnit = tU.getAttribute('data-team-unit'); renderTeamGrid(); return; }
    const idosS = e.target.closest('[data-idos-sample]');
    if (idosS) { const v = idosS.getAttribute('data-idos-sample'); document.getElementById('idosInput').value = v; runIdosDemo(v); return; }
    const certS = e.target.closest('[data-cert-sample]');
    if (certS) { document.getElementById('certInput').value = certS.getAttribute('data-cert-sample'); document.getElementById('certForm').dispatchEvent(new Event('submit')); return; }
    const faqB = e.target.closest('[data-faq-toggle]');
    if (faqB) { const a = document.getElementById('faqAns_' + faqB.getAttribute('data-faq-toggle')); if (a) a.classList.toggle('hidden'); return; }
  });

  document.addEventListener('DOMContentLoaded', () => {
    loadPrefs();
    if (MODE === 'spa' && location.hash.startsWith('#/')) {
      const h = location.hash.slice(2);
      if (h) state.page = h;
    }
    renderHeaderFooter();
    renderPage();
    wireHeaderEvents();
    document.getElementById('closeDetailModal').onclick = closeDetail;
    document.getElementById('detailModal').onclick = e => { if (e.target.id === 'detailModal') closeDetail(); };
    document.getElementById('closeSearchModal').onclick = closeSearch;
    document.getElementById('searchModal').onclick = e => { if (e.target.id === 'searchModal') closeSearch(); };
    document.getElementById('globalSearchInput').oninput = e => renderGlobalSearch(e.target.value);
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === 'Escape') { closeSearch(); closeDetail(); }
    });
  });
})();
