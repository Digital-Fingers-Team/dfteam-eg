// Team roster. Source: the previous dfteam-eg.com (members.html, member-details.html, index.html).
// Ages and self-reported skill lists are left out on purpose: most members are minors.
// Photo: assets/img/team/<id>.webp (+ .jpg fallback), square crops of the previous site's images.
// group: supervision | leadership | member     unit: leadership | programming | media | operations | robotics

const p = (id, ar, en, roleAr, roleEn, group, unit, photo = true) => ({
  id, name: { ar, en }, role: { ar: roleAr, en: roleEn }, group, unit, photo,
});

export const people = [
  p('emad-saleh', 'أ. عماد الدين صالح', 'Emad Eldin Saleh', 'المشرف العام والإداري، مدير مركز التطوير بالإدارة', 'General and administrative supervisor; Director of the Development Center', 'supervision'),
  p('khadra-abdelbaset', 'أ. خضرة عبد الباسط السيد', 'Khadra Abdelbaset Elsayed', 'المشرف التنفيذي', 'Executive supervisor', 'supervision'),

  p('ahmed-elegaly', 'أحمد العجيلي', 'Ahmed Elegaly', 'القائد العام', 'General leader', 'leadership', 'leadership'),
  p('eyad-abdelraouf', 'إياد عبد الرؤوف', 'Eyad Abdelraouf', 'نائب القائد العام', 'Deputy general leader', 'leadership', 'leadership'),
  p('salma-sameh', 'سلمى سامح', 'Salma Sameh', 'القائد التنفيذي', 'Executive leader', 'leadership', 'leadership'),
  p('salma-alaa', 'سلمى علاء', 'Salma Alaa', 'نائب القائد التنفيذي', 'Deputy executive leader', 'leadership', 'leadership'),
  p('baraa-saad', 'البراء سعد السيد', 'Albaraa Saad Elsayed', 'قائد البرمجة', 'Programming lead', 'leadership', 'programming'),
  p('hla-sarhan', 'حلا سرحان', 'Hla Sarhan', 'قائدة الفريق الإعلامي', 'Media lead', 'leadership', 'media'),
  p('hla-rashad', 'حلا محمد رشاد', 'Hla Mohamed Rashad', 'قائدة قسم العمليات', 'Operations lead', 'leadership', 'operations'),
  p('anas-mohamed', 'أنس محمد', 'Anas Mohamed', 'قائد الروبوتكس', 'Robotics lead', 'leadership', 'robotics'),

  p('soha-sameh', 'سهى سامح', 'Soha Sameh', 'برمجة', 'Programming', 'member', 'programming'),
  p('mohannad-ahmed', 'مهند أحمد', 'Mohannad Ahmed', 'برمجة', 'Programming', 'member', 'programming'),
  p('abdullah-qadry', 'عبد الله قدري', 'Abdullah Qadry', 'برمجة', 'Programming', 'member', 'programming'),
  p('alaa-elsayed', 'آلاء السيد', 'Alaa Elsayed', 'برمجة', 'Programming', 'member', 'programming'),
  p('abdullah-eslam', 'عبد الله إسلام', 'Abdullah Eslam', 'برمجة', 'Programming', 'member', 'programming'),
  p('maryam-elgohary', 'مريم الجوهري', 'Maryam Elgohary', 'برمجة', 'Programming', 'member', 'programming'),
  p('hla-magdi', 'حلا مجدي', 'Hla Magdi', 'برمجة', 'Programming', 'member', 'programming'),
  p('habiba-talal', 'حبيبة طلال', 'Habiba Talal', 'برمجة وروبوتكس', 'Programming and robotics', 'member', 'robotics'),
  p('sandy-adham', 'ساندي أدهم', 'Sandy Adham', 'الفريق الإعلامي', 'Media', 'member', 'media'),
  p('lamar-mahmoud', 'لمار محمود', 'Lamar Mahmoud', 'الفريق الإعلامي', 'Media', 'member', 'media'),
  p('salma-ramy', 'سلمى رامي', 'Salma Ramy', 'العمليات', 'Operations', 'member', 'operations'),
  p('asser-hatem', 'آسر حاتم', 'Asser Hatem', 'العمليات', 'Operations', 'member', 'operations'),
  p('eyad-ahmed', 'إياد أحمد', 'Eyad Ahmed', 'العمليات', 'Operations', 'member', 'operations'),
];

/** Source image on the previous site for each person (used once by tools/prepare-images). */
export const legacyPhotos = {
  'emad-saleh': 'image/mr.emad.jpeg',
  'khadra-abdelbaset': 'image/ms khadra.jpeg',
  'ahmed-elegaly': 'image/nimo.jpeg',
  'eyad-abdelraouf': 'image/alpha.jpeg',
  'salma-sameh': 'image/salma sameh.jpg',
  'salma-alaa': 'image/salma alaa.jpeg',
  'baraa-saad': 'image/Baraa.jpeg',
  'hla-sarhan': 'image/hla.jpeg',
  'hla-rashad': 'image/hlas.jpeg',
  'anas-mohamed': 'image/file_2025-08-19_11.53.40.png',
  'soha-sameh': 'image/soha sameh.jpg',
  'mohannad-ahmed': 'image/mohaned.jpeg',
  'abdullah-qadry': 'image/abdallah.jpeg',
  'alaa-elsayed': 'image/alaa.jpg',
  'abdullah-eslam': 'image/abdullah.jpg',
  'maryam-elgohary': 'image/maryam.jpeg',
  'hla-magdi': 'image/hla m.jpeg',
  'habiba-talal': 'image/habiba.png',
  'sandy-adham': 'image/sandy.jpg',
  'lamar-mahmoud': 'image/lamar.jpg',
  'salma-ramy': 'image/salma r.jfif',
  'asser-hatem': 'image/asser.jpeg',
  'eyad-ahmed': 'image/eyad.jpeg',
};
