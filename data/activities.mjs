// Documented activities. Source: the previous dfteam-eg.com (events.html, trainings.html, history.html).
// Wording is factual: superlatives and claims that the source does not support were removed.
// kind: training | event | outreach | competition | media | milestone
// precision: 'day' (default) or 'month' when the source gives only a month.
// photo: assets/img/activities/<id>.webp, prepared from the previous site's image (legacy map below).

export const activities = [
  {
    id: 'tv-alhadath-2026',
    date: '2026-07-31', kind: 'media', photo: true,
    title: { ar: 'استضافة الفريق في برنامج «نقطة ومن أول السطر»', en: 'Guests on the programme “Noqta w Men Awel El-Satr”' },
    summary: {
      ar: 'حلّ الفريق ضيفًا على قناة الحدث اليوم مع الإعلامية الدكتورة رحاب فارس للحديث عن مسيرة الفريق خلال عامه الأول.',
      en: 'The team appeared on Al-Hadath Al-Youm with presenter Dr. Rehab Fares to talk about its first year of work.',
    },
  },
  {
    id: 'visit-upgrade-2026',
    date: '2026-07-28', kind: 'event', photo: true,
    title: { ar: 'زيارة مدير إدارة بنها التعليمية خلال حملة Upgrade', en: 'Visit by the Director of Benha Educational Administration during the Upgrade campaign' },
    summary: {
      ar: 'زار الدكتور سعد عسل مدير إدارة بنها التعليمية والأستاذ أحمد زهران مدير الشؤون التنفيذية الفريقَ أثناء فعاليات حملة Upgrade لمتابعة سير العمل.',
      en: 'Dr. Saad Asal, Director of Benha Educational Administration, and Mr. Ahmed Zahran, Director of Executive Affairs, visited the team during an Upgrade campaign session.',
    },
    place: { ar: 'مدرسة بنها الثانوية بنات', en: 'Benha Secondary School for Girls' },
  },
  {
    id: 'library-meeting-2026',
    date: '2026-04-09', kind: 'milestone', photo: true,
    title: { ar: 'اجتماع الفريق في مكتبة مصر العامة', en: 'Team meeting at Misr Public Library' },
    summary: {
      ar: 'بعد انتقال اجتماعات الفريق إلى مكتبة مصر العامة، ناقش الأعضاء خطة العمل للفترة التالية.',
      en: 'After team meetings moved to Misr Public Library, members agreed the work plan for the following period.',
    },
    place: { ar: 'مكتبة مصر العامة، بنها', en: 'Misr Public Library, Benha' },
  },
  {
    id: 'upgrade-level2-2026',
    date: '2026-03-13', kind: 'outreach', photo: true,
    title: { ar: 'حملة Upgrade: المستوى الثاني', en: 'Upgrade campaign: level 2' },
    summary: {
      ar: 'نفّذ الفريق المستوى الثاني من الحملة في مدرسة بنها الثانوية بنات ومدرسة أم المؤمنين الثانوية بنات.',
      en: 'The team delivered the campaign’s second level at Benha Secondary School for Girls and Umm Al-Mu’minin Secondary School for Girls.',
    },
    place: { ar: 'بنها', en: 'Benha' },
  },
  {
    id: 'upgrade-shubban-2026',
    date: '2026-02-15', kind: 'outreach', photo: true,
    title: { ar: 'حملة Upgrade في مدرسة الشبان المسلمين', en: 'Upgrade campaign at Al-Shubban Al-Muslimeen School' },
    summary: {
      ar: 'جلسة من الحملة حضرها مدير مجمع مدارس الشبان المسلمين ومدير التطوير بالمديرية.',
      en: 'A campaign session attended by the director of the Al-Shubban Al-Muslimeen school complex and the directorate’s development director.',
    },
    place: { ar: 'مدرسة الشبان المسلمين، بنها', en: 'Al-Shubban Al-Muslimeen School, Benha' },
  },
  {
    id: 'upgrade-kamel-2026',
    date: '2026-02-12', kind: 'outreach', photo: true,
    title: { ar: 'انطلاق المرحلة الأولى من حملة Upgrade', en: 'Upgrade campaign begins' },
    summary: {
      ar: 'بدأت المرحلة الأولى من الحملة في مدرسة مصطفى كامل الرسمية للغات، وقدّم فيها الأعضاء المحتوى للطلاب.',
      en: 'The first stage of the campaign began at Mustafa Kamel Official Language School, with members presenting the material to students.',
    },
    place: { ar: 'مدرسة مصطفى كامل الرسمية للغات، بنها', en: 'Mustafa Kamel Official Language School, Benha' },
  },
  {
    id: 'upgrade-approval-2026',
    date: '2026-02-10', kind: 'milestone', photo: true,
    title: { ar: 'اعتماد حملة Upgrade', en: 'Upgrade campaign approved' },
    summary: {
      ar: 'حملة لتنمية مهارات الشباب، معتمدة من مديرية التربية والتعليم بالقليوبية (الدكتور ياسر محمود) ومديرية الشباب والرياضة بالقليوبية (الدكتور وليد الفرماوي).',
      en: 'A youth-skills campaign approved by the Qalyubia Directorate of Education (Dr. Yasser Mahmoud) and the Qalyubia Directorate of Youth and Sports (Dr. Walid El-Farmawy).',
    },
  },
  {
    id: 'eis-awareness-2026',
    date: '2026-01-25', kind: 'outreach', photo: true,
    title: { ar: 'فعالية توعوية في المدرسة المصرية الدولية', en: 'Awareness session at the Egyptian International School' },
    summary: {
      ar: 'نظّم الفريق فعالية توعوية للطلاب، واستقبلته الأستاذة إيمان رجب مديرة المرحلة.',
      en: 'The team ran an awareness session for students, hosted by stage director Ms. Eman Ragab.',
    },
    place: { ar: 'المدرسة المصرية الدولية (EIS)، الشيخ زايد', en: 'Egyptian International School (EIS), Sheikh Zayed' },
  },
  {
    id: 'development-center-2026',
    date: '2026-01-19', kind: 'milestone', photo: true,
    title: { ar: 'مقر دائم في مركز التطوير التكنولوجي', en: 'A permanent base at the Technology Development Center' },
    summary: {
      ar: 'انتقل الفريق إلى مركز التطوير التكنولوجي بإدارة بنها التعليمية، وزار الأستاذ أحمد ذكي مدير الإدارة المركز للاطلاع على عمل الفريق.',
      en: 'The team moved to the Technology Development Center of the Benha Educational Administration. Administration director Mr. Ahmed Zaki visited to review the team’s work.',
    },
    place: { ar: 'مركز التطوير التكنولوجي، إدارة بنها التعليمية', en: 'Technology Development Center, Benha Educational Administration' },
  },
  {
    id: 'isef-local-2025',
    date: '2025-12-10', kind: 'competition', photo: true,
    title: { ar: 'معرض ISEF، المستوى المحلي', en: 'ISEF fair, local level' },
    summary: {
      ar: 'حصل مشروع البراء سعد السيد وأحمد عبد الرؤوف سمير على المركز الأول على مستوى إدارة بنها في فئة تحت السن.',
      en: 'The project by Albaraa Saad Elsayed and Ahmed Abdelraouf Samir took first place in the Benha administration, junior category.',
    },
  },
  {
    id: 'isef-admin-2025',
    date: '2025-11-18', kind: 'competition', photo: true,
    title: { ar: 'معرض ISEF، المستوى الإداري', en: 'ISEF fair, administration level' },
    summary: {
      ar: 'شارك الفريق بأربعة مشاريع وثمانية أعضاء، وتأهل مشروعان وأربعة أعضاء إلى المستوى المحلي.',
      en: 'The team entered four projects with eight members; two projects and four members qualified for the local level.',
    },
  },
  {
    id: 'web-workshop-2025',
    date: '2025-10-02', kind: 'training',
    title: { ar: 'ورشة تطوير المواقع', en: 'Web development workshop' },
    summary: { ar: 'أساسيات بناء مواقع الويب.', en: 'The basics of building websites.' },
    lead: { ar: 'البراء سعد', en: 'Albaraa Saad' },
  },
  {
    id: 'seminar-communication-sep-2025',
    date: '2025-09-01', precision: 'month', kind: 'event', photo: true,
    title: { ar: 'الندوة الثقافية الثالثة: مهارات الاتصال والتواصل', en: 'Third cultural seminar: communication skills' },
    summary: {
      ar: 'ندوة لأولياء الأمور والطلاب عن الفرق بين الاتصال والتواصل وأثرهما في بناء علاقات فعّالة.',
      en: 'A seminar for parents and students on the difference between communication and connection, and how each shapes working relationships.',
    },
    place: { ar: 'مدرسة الشهيد مدحت طلعت الرسمية للغات', en: 'El-Shahid Medhat Talaat Official Language School' },
  },
  {
    id: 'showcase-2025',
    date: '2025-09-17', kind: 'event', photo: true,
    title: { ar: 'عرض أعمال الفريق الأول', en: 'First showcase of the team’s work' },
    summary: {
      ar: 'عرض الأعضاء ما أنجزوه خلال أول شهر ونصف من النشاط، بحضور قيادات من الإدارة التعليمية.',
      en: 'Members presented what they had built in the first six weeks, with leaders from the educational administration attending.',
    },
  },
  {
    id: 'tv-first-2025',
    date: '2025-09-13', kind: 'media', photo: true,
    title: { ar: 'أول ظهور تلفزيوني للفريق', en: 'The team’s first television appearance' },
    summary: {
      ar: 'تكريم قائد الفريق، المدرب الدولي المعتمد أحمد عبد الرؤوف سمير، على شاشة التلفاز.',
      en: 'The team leader, certified international trainer Ahmed Abdelraouf Samir, was honoured on television.',
    },
  },
  {
    id: 'seminar-communication-2025',
    date: '2025-08-30', kind: 'event',
    title: { ar: 'ندوة مهارات الاتصال والتواصل الفعّال', en: 'Seminar on effective communication' },
    summary: {
      ar: 'تدريبات عملية وتمارين تفاعلية في التواصل والعمل الجماعي للأعضاء والطلاب.',
      en: 'Practical exercises in communication and teamwork for members and students.',
    },
  },
  {
    id: 'scratch-2025',
    date: '2025-08-25', kind: 'training',
    title: { ar: 'ورشة برمجة Scratch', en: 'Scratch programming workshop' },
    summary: {
      ar: 'تعرّف المشاركون على أساسيات البرمجة في بيئة Scratch من خلال إنشاء ألعاب وقصص ورسوم متحركة.',
      en: 'Participants learned programming basics in Scratch by making games, stories and animations.',
    },
    lead: { ar: 'إياد عبد الرؤوف', en: 'Eyad Abdelraouf' },
  },
  {
    id: 'leadership-2025',
    date: '2025-08-20', kind: 'training', photo: true,
    title: { ar: 'منحة إعداد القادة', en: 'Leadership preparation programme' },
    summary: {
      ar: 'تدريب للأعضاء على مهارات القيادة وتدريب الآخرين.',
      en: 'Training for members in leadership and in teaching others.',
    },
    lead: { ar: 'أحمد عبد الرؤوف', en: 'Ahmed Abdelraouf' },
  },
  {
    id: 'communication-iti-2025',
    date: '2025-08-13', kind: 'training',
    title: { ar: 'مهارات التواصل الفعّال', en: 'Effective communication skills' },
    summary: {
      ar: 'تدريب على التواصل مع المتدربين ومهارات الإلقاء أمام الجمهور، قدّمه مدرب من معهد تكنولوجيا المعلومات (ITI).',
      en: 'Training in working with trainees and in public speaking, given by a trainer from the Information Technology Institute (ITI).',
    },
    lead: { ar: 'أسماء صابر', en: 'Asmaa Saber' },
  },
  {
    id: 'tot-2025',
    date: '2025-08-12', kind: 'training',
    title: { ar: 'برنامج تدريب المدربين (TOT)', en: 'Training of trainers (TOT)' },
    summary: {
      ar: 'أول أيام الأعضاء في الفريق: كيف تصبح مدربًا ناجحًا.',
      en: 'The members’ first day with the team: how to become an effective trainer.',
    },
    lead: { ar: 'أحمد عبد الرؤوف', en: 'Ahmed Abdelraouf' },
  },
  {
    id: 'python-2025',
    date: '2025-08-01', kind: 'training',
    title: { ar: 'مقدمة في أساسيات Python', en: 'Introduction to Python' },
    summary: { ar: 'المفاهيم الأساسية للغة Python.', en: 'Core concepts of the Python language.' },
    lead: { ar: 'أحمد عبد الرؤوف', en: 'Ahmed Abdelraouf' },
  },
];

/** Source image on the previous site for each activity with a photo. */
export const legacyPhotos = {
  'tv-alhadath-2026': 'image/الحدث.jpeg',
  'visit-upgrade-2026': 'image/زيارة.jpeg',
  'library-meeting-2026': 'image/meet.jpeg',
  'upgrade-level2-2026': 'image/المؤمنين.jpeg',
  'upgrade-shubban-2026': 'image/الشبان.jpeg',
  'upgrade-kamel-2026': 'image/kamel.s.jpeg',
  'upgrade-approval-2026': 'image/up.jpeg',
  'eis-awareness-2026': 'image/eis.jpeg',
  'development-center-2026': 'image/زيارة المدير.jpeg',
  'isef-local-2025': 'image/ISEF QAL.jpeg',
  'isef-admin-2025': 'image/isef ed.jpeg',
  'seminar-communication-sep-2025': 'image/WhatsApp Image 2025-09-09 at 1.53.42 AM.jpeg',
  'showcase-2025': 'image/our evvent.jpeg',
  'tv-first-2025': 'image/ontv.jpeg',
  'leadership-2025': 'image/IMG-20250820-WA0210.jpg',
};
