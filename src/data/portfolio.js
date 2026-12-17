/**
 * Central bilingual portfolio data (EN / AR).
 * Preserves Qaid Mohammed Abdullah Al-Najri's personal details, CV, and all 6 real projects.
 */
export const PROFILE = {
  initials: 'QA',
  nameEn: 'Qaid Al-Najri',
  fullNameEn: 'Qaid Mohammed Abdullah Al-Najri',
  nameAr: 'قايد محمد عبدالله النجري',
  roleEn: 'Full-Stack Developer',
  roleAr: 'مطور متكامل (Full-Stack)',
  specialization: 'ASP.NET Core • Next.js • Flutter',
  email: 'qaidalnjry@gmail.com',
  phone: '+967777512656',
  phoneDisplay: '+967 777 512 656',
  whatsappNumber: '967777512656',
  whatsappUrl: 'https://wa.me/967777512656',
  githubUrl: 'https://github.com/reyadali2000',
  githubHandle: 'github.com/reyadali2000',
  year: '2026',
};

export const SKILL_ROWS = [
  [
    { id: 'csharp', name: 'C#', nameAr: 'C#', accent: '#9B4F96' },
    { id: 'dotnet', name: 'ASP.NET Core', nameAr: 'ASP.NET Core', accent: '#68217A' },
    { id: 'api', name: 'RESTful APIs', nameAr: 'واجهات REST API', accent: '#D97724' },
    { id: 'swagger', name: 'Swagger / OpenAPI', nameAr: 'Swagger / OpenAPI', accent: '#85EA2D' },
    { id: 'auth', name: 'Auth & Roles', nameAr: 'المصادقة والصلاحيات', accent: '#10B981' },
    { id: 'sqlserver', name: 'SQL Server', nameAr: 'SQL Server', accent: '#CC2927' },
  ],
  [
    { id: 'nextjs', name: 'Next.js', nameAr: 'Next.js', accent: '#94A3B8' },
    { id: 'typescript', name: 'TypeScript', nameAr: 'TypeScript', accent: '#3178C6' },
    { id: 'react', name: 'React', nameAr: 'React', accent: '#61DAFB' },
    { id: 'tailwind', name: 'Tailwind CSS', nameAr: 'Tailwind CSS', accent: '#38BDF8' },
    { id: 'flutter', name: 'Flutter', nameAr: 'Flutter', accent: '#02569B' },
    { id: 'dart', name: 'Dart', nameAr: 'Dart', accent: '#0175C2' },
  ],
  [
    { id: 'firebase', name: 'Firebase', nameAr: 'Firebase', accent: '#FFA000' },
    { id: 'saas', name: 'Multi-Tenant SaaS', nameAr: 'أنظمة SaaS', accent: '#0694DB' },
    { id: 'workflows', name: 'Enterprise Workflows', nameAr: 'أنظمة المؤسسات', accent: '#8B5CF6' },
    { id: 'git', name: 'Git', nameAr: 'Git', accent: '#F05032' },
    { id: 'github', name: 'GitHub', nameAr: 'GitHub', accent: '#94A3B8' },
    { id: 'iis', name: 'IIS & Win Server', nameAr: 'IIS و Windows Server', accent: '#0078D6' },
    { id: 'vmware', name: 'VMware', nameAr: 'VMware', accent: '#607078' },
  ],
];

export const EXPERIENCES = [
  {
    id: 'honey-world',
    period: '2025 – 2026',
    role: 'Full-Stack Developer',
    roleAr: 'مطور متكامل (Full-Stack)',
    company: 'Honey World',
    companyAr: 'عالم العسل (Honey World)',
    bullets: [
      'Architected and developed the Honey World e-commerce web platform to manage and showcase products and services.',
      'Built and launched the cross-platform Honey World mobile application using Flutter and Dart.',
      'Designed and integrated RESTful APIs and back-end services to synchronize data seamlessly between web and mobile.',
      'Engineered core system modules ensuring high reliability, security, and end-to-end integration.',
    ],
    bulletsAr: [
      'تصميم وتطوير منصة التجارة الإلكترونية على الويب لإدارة وعرض المنتجات والخدمات.',
      'بناء وإطلاق تطبيق الجوال متعدد المنصات باستخدام Flutter و Dart.',
      'تصميم ودمج واجهات RESTful APIs لمزامنة البيانات بسلاسة بين الويب والتطبيق.',
      'هندسة الوحدات الأساسية للنظام لضمان الموثوقية العالية والأمان والتكامل الشامل.',
    ],
    tags: ['Flutter', 'Dart', 'REST APIs', 'E-Commerce', 'Firebase'],
  },
  {
    id: 'bayan-tech',
    period: '2024 – 2025',
    role: 'Back-End Developer (ASP.NET API)',
    roleAr: 'مطور خلفيات (ASP.NET API)',
    company: 'Bayan Tech',
    companyAr: 'بيان تك (Bayan Tech)',
    bullets: [
      'Developed and maintained scalable ASP.NET Core REST APIs integrated with relational databases.',
      'Implemented robust input validation, error handling, and query/API optimization to reduce response latency.',
      'Documented API endpoints thoroughly using Swagger / OpenAPI to streamline front-end and mobile collaboration.',
      'Conducted comprehensive API testing and debugging to ensure production stability.',
    ],
    bulletsAr: [
      'تطوير وصيانة واجهات ASP.NET Core REST APIs قابلة للتوسع ومرتبطة بقواعد بيانات علائقية.',
      'تطبيق التحقق الصارم من المدخلات ومعالجة الأخطاء وتحسين سرعة الاستعلامات.',
      'توثيق نقاط الاتصال عبر Swagger / OpenAPI لتسريع عمل فرق الواجهة والجوال.',
      'إجراء اختبارات شاملة للواجهات البرمجية لضمان استقرار بيئة الإنتاج.',
    ],
    tags: ['ASP.NET Core', 'C#', 'SQL Server', 'Swagger / OpenAPI'],
  },
  {
    id: 'aamal-tech',
    period: '2023 – 2024',
    role: 'Technical Support Specialist',
    roleAr: 'أخصائي دعم فني للأنظمة',
    company: 'Aamal Tech',
    companyAr: 'أعمال تك (Aamal Tech)',
    bullets: [
      'Diagnosed and resolved technical and system issues for end users both remotely and on-site.',
      'Performed software bug testing, root-cause documentation, and issue escalation.',
      'Managed user roles, access permissions, and system configurations.',
    ],
    bulletsAr: [
      'تشخيص وحل المشكلات التقنية ومشاكل الأنظمة للمستخدمين عن بُعد وميدانياً.',
      'إجراء اختبارات البرمجيات وتوثيق الأسباب الجذرية وتصعيد الأعطال.',
      'إدارة أدوار المستخدمين وصلاحيات الوصول وإعدادات النظام.',
    ],
    tags: ['System Support', 'QA Testing', 'Role Permissions', 'Windows Server'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Advanced Flutter Framework Course',
    titleAr: 'دورة إطار عمل Flutter المتقدمة',
    provider: 'Udemy',
    period: '',
  },
  {
    title: 'Introduction to Flutter Framework',
    titleAr: 'مقدمة في إطار عمل Flutter',
    provider: 'Simplilearn',
    period: '',
  },
  {
    title: 'Statistics and Hypothesis Testing for Data Science',
    titleAr: 'الإحصاء واختبار الفرضيات لعلوم البيانات',
    provider: 'Udemy',
    period: '',
  },
  {
    title: 'Advanced English Language Diploma',
    titleAr: 'دبلوم اللغة الإنجليزية المتقدم',
    provider: 'New Horizons Institute',
    period: '2018 – 2020',
  },
];

export const PROJECTS = [
  {
    id: 'ess-system',
    slug: 'ess-system',
    year: '2026',
    filterKeys: ['all', 'enterprise', 'web', 'mobile'],
    hasCaseStudy: true,
    tech: ['ASP.NET Core', 'Next.js', 'TypeScript', 'Flutter', 'SQL Server'],
    title: { en: 'Mosheer ESS', ar: 'نظام مشير ESS' },
    category: { en: 'Enterprise HR & Attendance', ar: 'نظام موارد بشرية وحضور' },
    summary: {
      en: 'End-to-end enterprise HR & attendance system (Mosheer) with shift scheduling, late-arrival rules, payroll workflows, and Next.js / Flutter interfaces.',
      ar: 'نظام إدارة الموارد البشرية والحضور والانصراف (مشير) مع جدولة الورديات، احتساب التأخير، مسيرات الرواتب، ولوحة تحكم Next.js وتطبيق Flutter.',
    },
    previews: [
      { id: 'e1', label: { en: 'HR Dashboard', ar: 'لوحة القيادة' }, image: '/projects/ess/01.png' },
      { id: 'e2', label: { en: 'Attendance Logs', ar: 'سجل الحضور والانصراف' }, image: '/projects/ess/03.png' },
      { id: 'e3', label: { en: 'Payroll & Requests', ar: 'الرواتب والطلبات' }, image: '/projects/ess/05.png' },
    ],
    gallery: [
      '/projects/ess/01.png',
      '/projects/ess/02.png',
      '/projects/ess/03.png',
      '/projects/ess/04.png',
      '/projects/ess/05.png',
      '/projects/ess/06.png',
      '/projects/ess/07.png',
      '/projects/ess/08.png',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'Enterprises needed to replace manual attendance sheets and disconnected HR requests with a unified platform synchronizing mobile check-ins, complex shift policies, payroll calculations, and real-time admin reporting.',
        ar: 'احتاجت المؤسسات إلى استبدال سجلات الحضور اليدوية وطلبات الموظفين المبعثرة بمنصة موحدة تزامن تسجيل الحضور عبر الجوال مع سياسات الورديات ومسيرات الرواتب والتقارير الفورية.',
      },
      ideaSteps: [
        { num: '01', en: 'Check-In', ar: 'تسجيل الحضور' },
        { num: '02', en: 'Shift Rules', ar: 'قواعد الورديات' },
        { num: '03', en: 'Self-Service', ar: 'الخدمة الذاتية' },
        { num: '04', en: 'Payroll & Reports', ar: 'الرواتب والتقارير' },
      ],
      designPills: {
        en: ['Bilingual RTL / EN', 'Automated Late Calc', 'Cross-Platform Flutter', 'Next.js Admin'],
        ar: ['ثنائي اللغة RTL / EN', 'احتساب التأخير آلياً', 'تطبيق Flutter', 'لوحة Next.js'],
      },
      experiences: [
        {
          role: { en: 'HR Admin', ar: 'مدير النظام والموارد' },
          desc: {
            en: 'Real-time workforce monitoring, approvals inbox, attendance & leave tracking, loans, payroll, and Excel report exports.',
            ar: 'متابعة حية للقوى العاملة، صندوق الاعتمادات، الحضور والإجازات، السلف والقروض، مسير الرواتب، وتصدير تقارير Excel.',
          },
        },
        {
          role: { en: 'Employee (Flutter)', ar: 'الموظف (تطبيق الجوال)' },
          desc: {
            en: 'Cross-platform Flutter app to view assigned shifts, track daily attendance logs, and submit leave or self-service requests.',
            ar: 'تطبيق Flutter متكامل لاستعراض الورديات، متابعة سجل الحضور اليومي، وتقديم طلبات الإجازات والاستئذان.',
          },
        },
        {
          role: { en: 'Backend API', ar: 'الخادم البرمجي' },
          desc: {
            en: 'ASP.NET Core REST APIs backed by SQL Server with strict validation, role authorization, and fast query execution.',
            ar: 'واجهات برمجية بـ ASP.NET Core وقاعدة بيانات SQL Server مع تحقق صارم وصلاحيات دقيقة.',
          },
        },
      ],
      features: [
        { num: '01', title: { en: 'Attendance & Shifts', ar: 'الحضور والورديات' }, desc: { en: 'Flexible shift templates with automated late-arrival calculations.', ar: 'قوالب ورديات مرنة مع احتساب تلقائي للتأخير.' } },
        { num: '02', title: { en: 'Approvals & Requests', ar: 'صندوق الاعتمادات والطلبات' }, desc: { en: 'Unified inbox for leaves, loans, and HR requests.', ar: 'صندوق موحد لاعتماد الإجازات والسلف وطلبات الموظفين.' } },
        { num: '03', title: { en: 'Payroll & End of Service', ar: 'مسير الرواتب ونهاية الخدمة' }, desc: { en: 'Automated monthly payroll calculations linked to attendance.', ar: 'احتساب الرواتب ومكافأة نهاية الخدمة مرتبطاً بالحضور.' } },
        { num: '04', title: { en: 'Bilingual RTL / EN', ar: 'واجهة عربية وإنجليزية' }, desc: { en: 'Instant Arabic & English dashboard switching.', ar: 'دعم كامل للغتين العربية والإنجليزية في لوحة التحكم.' } },
        { num: '05', title: { en: 'Excel Export & Reports', ar: 'تصدير Excel والتقارير' }, desc: { en: 'One-click daily and monthly attendance report generation.', ar: 'توليد وتصدير تقارير الحضور اليومية والشهرية بضغطة زر.' } },
      ],
      alsoIncluded: {
        en: ['Swagger / OpenAPI Docs', 'SQL Server Schema', 'Input Validation', 'Role Permissions', 'Error Handling'],
        ar: ['توثيق Swagger / OpenAPI', 'تصميم SQL Server', 'التحقق من المدخلات', 'إدارة الصلاحيات', 'معالجة الأخطاء'],
      },
      stack: [
        { area: { en: 'Web Dashboard', ar: 'لوحة الويب' }, items: 'Next.js, TypeScript' },
        { area: { en: 'Mobile App', ar: 'تطبيق الجوال' }, items: 'Flutter, Dart' },
        { area: { en: 'Backend API', ar: 'الخدمة الخلفية' }, items: 'ASP.NET Core (C#), RESTful APIs' },
        { area: { en: 'Database', ar: 'قاعدة البيانات' }, items: 'Microsoft SQL Server' },
      ],
      outcome: {
        en: 'Unified employee self-service, shift scheduling, payroll workflows, and automated HR reporting into one reliable enterprise ecosystem.',
        ar: 'توحيد الخدمة الذاتية للموظفين وجدولة الورديات ومسيرات الرواتب وتقارير الموارد البشرية الآلية في منظومة مؤسسية واحدة.',
      },
    },
  },
  {
    id: 'honey-world-web',
    slug: 'honey-world-web',
    year: '2026',
    filterKeys: ['all', 'web'],
    hasCaseStudy: true,
    tech: ['Next.js', 'TypeScript', 'ASP.NET Core', 'REST API'],
    title: { en: 'Honey World Web', ar: 'موقع عالم العسل اليمني' },
    category: { en: 'Corporate & E-Commerce Web', ar: 'موقع تعريفي ومتجر إلكتروني' },
    summary: {
      en: 'Official web platform and e-commerce storefront for Yemeni Honey World featuring 75+ lab-tested products, cart, and branch showcase.',
      ar: 'الموقع الرسمي والمتجر الإلكتروني لشركة عالم العسل اليمني لعرض أكثر من 75 صنفاً مخبرياً مع سلة التسوق والفروع.',
    },
    previews: [
      { id: 'hw1', label: { en: 'Brand Hero', ar: 'الواجهة الرئيسية' }, image: '/projects/honey-web/01.png' },
      { id: 'hw2', label: { en: 'Product Catalog', ar: 'كتالوج المنتجات' }, image: '/projects/honey-web/02.png' },
      { id: 'hw3', label: { en: 'Storefront Flow', ar: 'تفاصيل المتجر' }, image: '/projects/honey-web/03.png' },
    ],
    gallery: [
      '/projects/honey-web/01.png',
      '/projects/honey-web/02.png',
      '/projects/honey-web/03.png',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'Yemeni Honey World needed an authoritative corporate presence combined with a high-conversion B2C/B2B catalog showcasing 75+ authentic honey varieties and 13 branches.',
        ar: 'احتاجت شركة عالم العسل اليمني إلى منصة رسمية تجمع بين الهوية المؤسسية ومتجر إلكتروني متكامل يعرض أكثر من 75 صنفاً عبر 13 فرعاً.',
      },
      ideaSteps: [
        { num: '01', en: 'Brand Showcase', ar: 'الهوية التعريفية' },
        { num: '02', en: 'Smart Catalog', ar: 'الكتالوج الذكي' },
        { num: '03', en: 'Cart & Checkout', ar: 'السلة وإتمام الطلب' },
        { num: '04', en: 'API Sync', ar: 'مزامنة الـ API' },
      ],
      designPills: {
        en: ['Dark & Gold Luxury UI', 'B2C & B2B Ready', 'Live Cart State', 'REST API Synced'],
        ar: ['هوية داكنة وذهبية', 'دعم التجزئة والجملة', 'سلة تسوق حية', 'مزامنة API فورية'],
      },
      experiences: [
        {
          role: { en: 'Shoppers', ar: 'المتسوقون' },
          desc: { en: 'Filter 75+ certified products by category, review lab specs, and checkout rapidly.', ar: 'تصفح أكثر من 75 منتجاً معتمداً ومراجعة المواصفات وإتمام الطلب بسهولة.' },
        },
        {
          role: { en: 'Wholesale Buyers', ar: 'عملاء الجملة' },
          desc: { en: 'Explore bulk export capabilities, branch coverage, and direct company contact.', ar: 'استعراض قدرات التصدير والجملة وتغطية الفروع والتواصل المباشر.' },
        },
        {
          role: { en: 'Unified Backend', ar: 'الخلفية الموحدة' },
          desc: { en: 'Synchronized product inventory and orders between web storefront and mobile app.', ar: 'مزامنة المخزون والطلبات بشكل فوري بين موقع الويب وتطبيق الجوال.' },
        },
      ],
      features: [
        { num: '01', title: { en: '75+ Product Catalog', ar: 'كتالوج +75 صنف' }, desc: { en: 'Categorized honey, dates, oils, and natural care lines.', ar: 'تصنيفات للأعسال الملكية والتمور والزيوت الطبيعية.' } },
        { num: '02', title: { en: 'Floating Cart Bar', ar: 'شريط السلة السريع' }, desc: { en: 'Persistent item count and instant checkout trigger.', ar: 'عرض مباشر لإجمالي السلة وزر إتمام الطلب.' } },
        { num: '03', title: { en: 'Cross-System Sync', ar: 'تكامل مع التطبيق' }, desc: { en: 'Shared REST endpoints driving web and mobile simultaneously.', ar: 'نقاط API موحدة تغذي الموقع وتطبيق الجوال معاً.' } },
      ],
      alsoIncluded: {
        en: ['Responsive RTL Arabic', 'Branch Locator', 'Lab Verification Badges', 'Fast Static Assets'],
        ar: ['تصميم عربي متجاوب', 'دليل الفروع', 'شارات الفحص المخبري', 'أداء تحميل سريع'],
      },
      stack: [
        { area: { en: 'Frontend', ar: 'الواجهة' }, items: 'Modern Web UI, RTL Arabic' },
        { area: { en: 'Integration', ar: 'التكامل' }, items: 'RESTful APIs, Shared Data Sync' },
      ],
      outcome: {
        en: 'Elevated the company’s digital identity and streamlined online retail & wholesale inquiries across web and mobile.',
        ar: 'رفع الحضور الرقمي للشركة وتوحيد تجربة التسوق وطلبات الجملة بين الموقع والتطبيق.',
      },
    },
  },
  {
    id: 'honey-world-app',
    slug: 'honey-world-app',
    year: '2026',
    filterKeys: ['all', 'mobile', 'enterprise'],
    hasCaseStudy: true,
    tech: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    title: { en: 'Honey World App', ar: 'تطبيق عالم العسل والإدارة' },
    category: { en: 'Flutter · Dart · Firebase', ar: 'تطبيق Flutter وإدارة داخلية' },
    summary: {
      en: 'Internal operations & e-commerce mobile app for inventory control, user roles, order tracking, and sales analytics.',
      ar: 'تطبيق إدارة وتجارة إلكترونية متكامل لمتابعة المخزون، أدوار المستخدمين، تتبع الطلبات، وإصدار تقارير المبيعات.',
    },
    previews: [
      { id: 'hi1', label: { en: 'App Overview', ar: 'نظرة شاملة للتطبيق' }, image: '/projects/honey-internal/01.jpg' },
      { id: 'hi2', label: { en: 'Dashboard & Reports', ar: 'التقارير والمخزون' }, image: '/projects/honey-internal/02.jpg' },
      { id: 'hi3', label: { en: 'Orders & Stock', ar: 'الطلبات والمخزون' }, image: '/projects/honey-internal/04.jpg' },
    ],
    gallery: [
      '/projects/honey-internal/01.jpg',
      '/projects/honey-internal/02.jpg',
      '/projects/honey-internal/03.jpg',
      '/projects/honey-internal/04.jpg',
      '/projects/honey-internal/05.jpg',
      '/projects/honey-internal/06.jpg',
      '/projects/honey-internal/07.jpg',
      '/projects/honey-internal/08.jpg',
      '/projects/honey-internal/09.jpg',
      '/projects/honey-internal/10.jpg',
      '/projects/honey-internal/11.jpg',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'Store managers and customers needed real-time mobile visibility into stock levels, pricing, user permissions, and live order status.',
        ar: 'احتاج فريق الإدارة والعملاء إلى تطبيق جوال لحظي لمتابعة المخزون، الأسعار، صلاحيات المستخدمين، وحالة الطلبات.',
      },
      ideaSteps: [
        { num: '01', en: 'Role Auth', ar: 'تسجيل الصلاحيات' },
        { num: '02', en: 'Live Stock', ar: 'المخزون اللحظي' },
        { num: '03', en: 'Order Tracking', ar: 'تتبع الطلبات' },
        { num: '04', en: 'Sales Reports', ar: 'تقارير المبيعات' },
      ],
      designPills: {
        en: ['Flutter Cross-Platform', 'Firebase Realtime Sync', 'Role Access Control', 'Arabic Native UX'],
        ar: ['تطبيق Flutter', 'مزامنة Firebase لحظية', 'إدارة أدوار المستخدمين', 'تجربة عربية متكاملة'],
      },
      experiences: [
        {
          role: { en: 'Store Admin', ar: 'مدير المتجر' },
          desc: { en: 'Manage product pricing, royal inventory levels, staff permissions, and top-selling reports.', ar: 'إدارة الأسعار والمخزون، صلاحيات الموظفين، وتقارير المنتجات الأكثر مبيعاً.' },
        },
        {
          role: { en: 'Customer', ar: 'العميل' },
          desc: { en: 'Browse catalog, add items to cart, and track delivery status in real time.', ar: 'تصفح المنتجات، إدارة السلة، وتتبع حالة الطلب لحظياً.' },
        },
        {
          role: { en: 'Cloud Sync', ar: 'المزامنة السحابية' },
          desc: { en: 'Firebase Auth, Realtime Database, and Cloud Storage powering seamless updates.', ar: 'مصادقة Firebase وقاعدة البيانات اللحظية والتخزين السحابي.' },
        },
      ],
      features: [
        { num: '01', title: { en: 'Inventory Control', ar: 'إدارة المخزون والأسعار' }, desc: { en: 'Instant stock edits and low-stock visibility.', ar: 'تحديث الأسعار والكميات ومتابعة المخزون بسهولة.' } },
        { num: '02', title: { en: 'Role Management', ar: 'أدوار المستخدمين' }, desc: { en: 'Assign branch staff and admin permissions securely.', ar: 'تحديد صلاحيات الموظفين والفروع بشكل آمن.' } },
        { num: '03', title: { en: 'Sales Analytics', ar: 'مركز التقارير' }, desc: { en: 'Track top-selling honey products and revenue metrics.', ar: 'استعراض المنتجات الأكثر مبيعاً ومؤشرات المبيعات.' } },
      ],
      alsoIncluded: {
        en: ['Firebase Auth', 'Cloud Storage', 'Realtime Order Feed', 'Push-Ready Architecture'],
        ar: ['مصادقة Firebase', 'التخزين السحابي', 'تتبع مباشر للطلبات', 'بنية قابلة للتوسع'],
      },
      stack: [
        { area: { en: 'Mobile', ar: 'الجوال' }, items: 'Flutter, Dart' },
        { area: { en: 'Cloud & Sync', ar: 'السحابة' }, items: 'Firebase (Auth, Realtime DB, Storage), REST API' },
      ],
      outcome: {
        en: 'Synchronized web and mobile retail operations into a fast cross-platform Flutter experience.',
        ar: 'توحيد العمليات الداخلية والتجارة الإلكترونية في تجربة Flutter سريعة ومستقرة.',
      },
    },
  },
  {
    id: 'thiqah-platform',
    slug: 'thiqah-platform',
    year: '2026',
    filterKeys: ['all', 'mobile'],
    hasCaseStudy: true,
    tech: ['Flutter', 'Dart', 'QR Verification', 'Multi-Portal'],
    title: { en: 'Thiqah Platform', ar: 'منصة وتطبيق ثقة' },
    category: { en: 'Flutter Marketplace & QR', ar: 'سوق إلكتروني ومزادات وماسح QR' },
    summary: {
      en: 'Multi-role B2C/B2B honey commerce & verification app featuring wholesale auctions, smart QR lab verification, and beekeeper portal.',
      ar: 'منصة وتطبيق متعدد البوابات لبيع العسل، مزادات الجملة، ماسح QR للتحقق المخبري، وبوابة النحالين والعملاء.',
    },
    previews: [
      { id: 'th1', label: { en: 'Marketplace & Deals', ar: 'المتجر والعروض' }, image: '/projects/thiqah/05.jpeg' },
      { id: 'th2', label: { en: 'Client & Beekeeper Portals', ar: 'بوابات المنصة' }, image: '/projects/thiqah/04.jpeg' },
      { id: 'th3', label: { en: 'Wholesale & QR Scan', ar: 'المزادات وماسح QR' }, image: '/projects/thiqah/07.jpeg' },
    ],
    gallery: [
      '/projects/thiqah/01.jpeg',
      '/projects/thiqah/02.jpeg',
      '/projects/thiqah/03.jpeg',
      '/projects/thiqah/04.jpeg',
      '/projects/thiqah/05.jpeg',
      '/projects/thiqah/06.jpeg',
      '/projects/thiqah/07.jpeg',
      '/projects/thiqah/08.jpeg',
      '/projects/thiqah/09.jpeg',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'Buyers needed verified authenticity for premium honey alongside transparent B2B wholesale auctions and dedicated beekeeper workflows.',
        ar: 'احتاج العملاء إلى طريقة موثوقة للتحقق من جودة العسل وفحصه مخبرياً، إلى جانب منصة مزادات جملة وبوابة مخصصة للنحالين.',
      },
      ideaSteps: [
        { num: '01', en: 'QR Scan', ar: 'مسح QR' },
        { num: '02', en: 'Lab Proof', ar: 'شهادة المختبر' },
        { num: '03', en: 'B2C Store', ar: 'متجر الأفراد' },
        { num: '04', en: 'B2B Auctions', ar: 'مزادات الجملة' },
      ],
      designPills: {
        en: ['Smart QR Scanner', 'B2C & B2B Portals', 'Wholesale Auctions', 'SAR / Currency Switch'],
        ar: ['ماسح QR ذكي', 'بوابات أفراد وجملة', 'مزادات مباشرة', 'تبديل العملات'],
      },
      experiences: [
        {
          role: { en: 'B2C Buyer', ar: 'بوابة العميل' },
          desc: { en: 'Browse lab-verified Sidr honey, compare products, and scan bottle QR certificates.', ar: 'تصفح العسل المفحوص مخبرياً، مقارنة الأصناف، ومسح رمز QR للتحقق.' },
        },
        {
          role: { en: 'Wholesale Bidder', ar: 'مزادات الجملة' },
          desc: { en: 'Participate in verified wholesale auctions with batch grading (+A).', ar: 'المشاركة في مزادات الجملة للدفعات المفحوصة بدرجة جودة (+A).' },
        },
        {
          role: { en: 'Beekeeper Portal', ar: 'بوابة النحال' },
          desc: { en: 'Dedicated workspace for apiary listings, lab verification, and honey encyclopedia.', ar: 'مساحة مخصصة للنحالين لإدارة الدفعات والوصول إلى موسوعة العسل.' },
        },
      ],
      features: [
        { num: '01', title: { en: 'Smart QR Verifier', ar: 'ماسح QR الذكي' }, desc: { en: 'Unique bottle QR verification linked to certified lab reports.', ar: 'تحقق فوري من العبوة عبر QR مرتبط بشهادة المختبر.' } },
        { num: '02', title: { en: 'Wholesale Auctions', ar: 'مزادات الجملة' }, desc: { en: 'Live bidding flow tailored for B2B buyers and beekeepers.', ar: 'نظام مزايدة مخصص لتجار الجملة والنحالين.' } },
        { num: '03', title: { en: 'Multi-Portal Drawer', ar: 'بوابات متعددة' }, desc: { en: 'Switch seamlessly between client, loyalty, and beekeeper portals.', ar: 'تنقل سلس بين بوابة العميل والولاء وبوابة النحال.' } },
      ],
      alsoIncluded: {
        en: ['Product Comparison', 'Honey Encyclopedia', 'Loyalty Rewards', 'Currency Selector'],
        ar: ['مقارنة المنتجات', 'موسوعة العسل', 'نقاط الولاء', 'تبديل العملة'],
      },
      stack: [
        { area: { en: 'Mobile App', ar: 'التطبيق' }, items: 'Flutter, Dart, QR Scanner' },
        { area: { en: 'Architecture', ar: 'البنية' }, items: 'Multi-Role Portals, Real-Time Feeds' },
      ],
      outcome: {
        en: 'Delivered a trust-first marketplace combining QR authenticity verification with B2C retail and B2B wholesale auctions.',
        ar: 'تقديم منصة موثوقة تجمع بين التحقق المخبري عبر QR ومتجر التجزئة ومزادات الجملة.',
      },
    },
  },
  {
    id: 'sara-gifts',
    slug: 'sara-gifts',
    year: '2026',
    filterKeys: ['all', 'web'],
    hasCaseStudy: true,
    tech: ['Next.js', 'TypeScript', 'E-Commerce', 'Bilingual RTL'],
    title: { en: 'Sara For Gift', ar: 'هدايا سارة' },
    category: { en: 'Luxury E-Commerce Web', ar: 'متجر إلكتروني فاخر' },
    summary: {
      en: 'Bilingual luxury floral & custom gifts e-commerce storefront in Riyadh with bespoke arrangement builder and instant delivery flow.',
      ar: 'متجر إلكتروني أنيق لدار تنسيق الورود والهدايا الفاخرة بالرياض مع طلب التصميم الخاص وحقيبة الهدايا.',
    },
    previews: [
      { id: 'sg1', label: { en: 'Storefront Hero', ar: 'واجهة المتجر' }, image: '/projects/sara-gifts/01.png' },
      { id: 'sg2', label: { en: 'Curated Categories', ar: 'أقسام المتجر' }, image: '/projects/sara-gifts/02.png' },
      { id: 'sg3', label: { en: 'Custom Gift Flow', ar: 'التفصيل الخاص' }, image: '/projects/sara-gifts/04.png' },
    ],
    gallery: [
      '/projects/sara-gifts/01.png',
      '/projects/sara-gifts/02.png',
      '/projects/sara-gifts/03.png',
      '/projects/sara-gifts/04.png',
      '/projects/sara-gifts/05.png',
      '/projects/sara-gifts/06.png',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'A luxury Riyadh floral & gift house needed an editorial digital storefront reflecting fine craftsmanship alongside custom gift requests.',
        ar: 'احتاجت دار هدايا وورود فاخرة في الرياض إلى واجهة متجر إلكتروني راقية تعكس فخامة التنسيق مع إمكانية طلب تفصيل خاص.',
      },
      ideaSteps: [
        { num: '01', en: 'Editorial Look', ar: 'هوية فاخرة' },
        { num: '02', en: 'Collections', ar: 'الأقسام المختارة' },
        { num: '03', en: 'Custom Request', ar: 'التفصيل الخاص' },
        { num: '04', en: 'Riyadh Delivery', ar: 'توصيل فوري' },
      ],
      designPills: {
        en: ['Warm Ivory & Gold Palette', 'Bilingual EN / AR', 'Gift Bag Drawer', 'WhatsApp Concierge'],
        ar: ['ألوان عاجية وذهبية', 'ثنائي اللغة EN / AR', 'حقيبة هدايا', 'طلب سريع واتساب'],
      },
      experiences: [
        {
          role: { en: 'Gift Buyers', ar: 'العملاء' },
          desc: { en: 'Explore natural roses, bridal bouquets, stands, and dowry presentations with clear SAR pricing.', ar: 'تصفح الورد الطبيعي، مسكات العرايس، استاندات الاستقبال، وتقديمات المهور.' },
        },
        {
          role: { en: 'Custom Orders', ar: 'التصميم الخاص' },
          desc: { en: 'Request bespoke color palettes, ribbon cards, and same-day Riyadh delivery.', ar: 'طلب تنسيقات مخصصة وعبارات إهداء مع توصيل فوري داخل الرياض.' },
        },
      ],
      features: [
        { num: '01', title: { en: 'Curated Collections', ar: 'مجموعات مختارة' }, desc: { en: 'Arched editorial cards showcasing natural, artificial, and bridal categories.', ar: 'عرض بصري أنيق لأقسام الورد الطبيعي والصناعي ومسكات العرايس.' } },
        { num: '02', title: { en: 'Bespoke Tailoring', ar: 'قسم التفصيل الخاص' }, desc: { en: 'Dedicated flow for custom events and personalized gift stands.', ar: 'مسار مخصص لطلبات المناسبات الخاصة والاستاندات.' } },
        { num: '03', title: { en: 'Bilingual Switching', ar: 'تبديل فوري للغة' }, desc: { en: 'Full AR/EN navigation and gift bag state.', ar: 'دعم كامل للغتين العربية والإنجليزية في المتجر.' } },
      ],
      alsoIncluded: {
        en: ['Gift Bag State', 'Search & Wishlist', 'Branch Directory', 'Direct WhatsApp Chat'],
        ar: ['حقيبة الهدايا', 'البحث والمفضلة', 'دليل الفروع', 'تواصل مباشر واتساب'],
      },
      stack: [
        { area: { en: 'Frontend', ar: 'الواجهة' }, items: 'Modern Storefront UI, Bilingual RTL/LTR' },
        { area: { en: 'Commerce', ar: 'التجارة' }, items: 'Gift Bag, Custom Order Flow' },
      ],
      outcome: {
        en: 'Crafted an elevated luxury shopping experience turning floral gifts into memorable digital interactions.',
        ar: 'صياغة تجربة تسوق فاخرة تبرز تفاصيل الهدايا وتسرّع إتمام الطلبات.',
      },
    },
  },
  {
    id: 'wadi-al-ain-qms',
    slug: 'wadi-al-ain-qms',
    year: '2025',
    filterKeys: ['all', 'mobile', 'enterprise'],
    hasCaseStudy: true,
    tech: ['Flutter', 'Dart', 'SQL Database', 'Reporting Engine'],
    title: { en: 'Wadi Al-Ain QMS', ar: 'وادي العين لإدارة الجودة' },
    category: { en: 'Factory Quality & Production', ar: 'تطبيق جودة وإنتاج · SQL' },
    summary: {
      en: 'Factory quality assurance & production tracking app for shift schedules, hygiene & water checks, lab compliance, and analytics.',
      ar: 'تطبيق متكامل لإدارة الجودة والإنتاج بالمصنع لمتابعة الورديات، الفحوصات الصحية والمخبرية، المخزون، والتقارير.',
    },
    previews: [
      { id: 'wq1', label: { en: 'System Overview', ar: 'استعراض التطبيق' }, image: '/projects/wadi-al-ain/01.png' },
      { id: 'wq2', label: { en: 'QA Dashboard', ar: 'لوحة الجودة' }, image: '/projects/wadi-al-ain/03.jpg' },
      { id: 'wq3', label: { en: 'Production & Checks', ar: 'العمليات والفحوصات' }, image: '/projects/wadi-al-ain/06.jpg' },
    ],
    gallery: [
      '/projects/wadi-al-ain/01.png',
      '/projects/wadi-al-ain/02.jpg',
      '/projects/wadi-al-ain/03.jpg',
      '/projects/wadi-al-ain/04.jpg',
      '/projects/wadi-al-ain/05.jpg',
      '/projects/wadi-al-ain/06.jpg',
      '/projects/wadi-al-ain/07.jpg',
      '/projects/wadi-al-ain/08.jpg',
      '/projects/wadi-al-ain/09.jpg',
      '/projects/wadi-al-ain/10.jpg',
    ],
    caseStudy: {
      liveUrl: 'https://github.com/reyadali2000',
      challenge: {
        en: 'Wadi Al-Ain Factory needed to digitize daily hygiene inspections, raw water & material checks, shift tracking, and compliance scorecards.',
        ar: 'احتاج مصنع وادي العين إلى رقمنة فحوصات النظافة اليومية، فحوصات المياه والمواد الخام، جداول الورديات، ومؤشرات المطابقة.',
      },
      ideaSteps: [
        { num: '01', en: 'Secure Login', ar: 'دخول آمن' },
        { num: '02', en: 'Shift & Hygiene', ar: 'الورديات والصحة' },
        { num: '03', en: 'Lab & Stock', ar: 'الجودة والمخزون' },
        { num: '04', en: 'QA Analytics', ar: 'تحليل الأداء' },
      ],
      designPills: {
        en: ['100% Compliance KPIs', 'Shift-Based Forms', 'Production Charts', 'Role Permissions'],
        ar: ['مؤشرات المطابقة', 'نماذج حسب الوردية', 'رسوم أداء الإنتاج', 'إدارة الصلاحيات'],
      },
      experiences: [
        {
          role: { en: 'QA Inspector', ar: 'مراقب الجودة' },
          desc: { en: 'Log hygiene, tools, raw water, temperature, and final product checks right from the factory floor.', ar: 'تسجيل فحوصات النظافة والأدوات والمياه الخام ودرجة الحرارة مباشرة من خط الإنتاج.' },
        },
        {
          role: { en: 'Production Manager', ar: 'مدير الإنتاج' },
          desc: { en: 'Monitor 7-day performance charts, shift schedules, raw vs finished stock, and complaints.', ar: 'مراقبة رسوم أداء آخر 7 أيام، الورديات، مخزون المواد الخام والمنتج النهائي.' },
        },
      ],
      features: [
        { num: '01', title: { en: 'Hygiene & Environmental QA', ar: 'إدارة الشؤون الصحية' }, desc: { en: 'Digital checklists for personnel, equipment, water, and temperature.', ar: 'قوائم فحص رقمية للنظافة الشخصية والأدوات والمياه والحرارة.' } },
        { num: '02', title: { en: 'Production & Inventory', ar: 'ضبط الجودة والإنتاج' }, desc: { en: 'Track raw material receipts, finished batch QC, and warehouse stock.', ar: 'متابعة المواد الخام وفحص المنتج النهائي وتقارير الإنتاج.' } },
        { num: '03', title: { en: 'Backup & Permissions', ar: 'الصلاحيات والنسخ الاحتياطي' }, desc: { en: 'Role-based access control, user management, and database backup.', ar: 'إدارة المستخدمين والصلاحيات والنسخ الاحتياطي للبيانات.' } },
      ],
      alsoIncluded: {
        en: ['Biometric Login Support', 'Weekly Shift Roster', 'Automated Compliance %', 'Complaints Log'],
        ar: ['دعم التحقق الشخصي', 'جدول العمل الأسبوعي', 'احتساب نسبة المطابقة', 'سجل الشكاوى'],
      },
      stack: [
        { area: { en: 'Mobile App', ar: 'تطبيق الجوال' }, items: 'Flutter, Dart' },
        { area: { en: 'Backend & Data', ar: 'البيانات والتقارير' }, items: 'SQL Database, Reporting Engine' },
      ],
      outcome: {
        en: 'Eliminated paper inspection forms and gave factory leadership instant 100% visibility across shifts and quality gates.',
        ar: 'استبدال النماذج الورقية بالكامل ومنح إدارة المصنع رؤية لحظية بنسبة 100% لجميع مراحل الجودة والإنتاج.',
      },
    },
  },
];

export const UI_COPY = {
  en: {
    nav: {
      home: 'Home',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      cta: "Let's Talk",
    },
    hero: {
      available: 'Available for Full-Time & Contract Projects',
      summary:
        'Results-driven Full-Stack Developer experienced in architecting and delivering end-to-end web, mobile, and enterprise applications using ASP.NET Core (C#), SQL Server, Next.js, TypeScript, Flutter, and Firebase.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'GitHub',
      contactCta: 'WhatsApp',
      codeComment: '// End-to-end software engineer',
    },
    skills: {
      heading: 'Technologies & Tools',
      subtitle:
        'The engineering stack I rely on daily to build scalable APIs, dashboards, and mobile apps.',
    },
    experience: {
      eyebrow: 'CAREER & CREDENTIALS',
      heading: 'Experience & Education',
      subtitle:
        'Real-world delivery across enterprise backends, e-commerce platforms, and cross-platform mobile apps.',
      educationTitle: 'Education',
      degree: 'Bachelor of Science in Information Technology (IT)',
      university: 'Saba University',
      eduPeriod: '2020 – 2024',
      certsTitle: 'Certifications & Courses',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Proficient' },
        { name: 'Chinese', level: 'Beginner' },
      ],
    },
    work: {
      eyebrow: 'SELECTED WORKS · 06 SYSTEMS',
      title: 'Featured Projects',
      note: 'Click any folder to fan out its real screens, inspect the gallery, or open the full case study.',
      filters: [
        { id: 'all', label: 'All Systems' },
        { id: 'enterprise', label: 'Enterprise SaaS' },
        { id: 'web', label: 'Web Platforms' },
        { id: 'mobile', label: 'Flutter Mobile' },
      ],
      caseStudyCta: 'Case Study',
      galleryCta: 'Screens',
    },
    caseStudyModal: {
      back: 'Back to Projects',
      livePreview: 'View GitHub Profile',
      prevProject: 'Previous Project',
      nextProject: 'Next Project',
      sections: {
        overview: '01 / OVERVIEW',
        challenge: '02 / CHALLENGE',
        idea: '03 / WORKFLOW',
        experience: '04 / ARCHITECTURE BY ROLE',
        features: '05 / KEY FEATURES',
        design: '06 / ENGINEERING FOCUS',
        build: '07 / TECH STACK',
        outcome: '08 / OUTCOME',
        gallery: '09 / SYSTEM SCREENSHOTS',
      },
      alsoIncluded: 'ALSO INCLUDED',
    },
    contact: {
      heading: "Let's Build Something Solid",
      subtitle:
        'Have an enterprise system, API, web dashboard, or Flutter app in mind? Send a message or reach out directly.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Qaid / Recruiter / Client',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Project or Role Details',
      messagePlaceholder: 'Tell me about what we are building...',
      submit: 'Send via Email App',
      directLinks: 'Direct Contact',
      sentTitle: 'Mail App Opened!',
      sentBody:
        'Your email client has been opened with your pre-filled message, or you can message me directly on WhatsApp.',
      whatsappAction: 'Chat on WhatsApp',
      validationError: 'Please enter a valid email address and message.',
    },
    footer: {
      credit: '© 2026 Qaid Mohammed Abdullah Al-Najri. Built with precision.',
      scrollTop: 'Scroll to top',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      skills: 'المهارات',
      experience: 'الخبرات',
      projects: 'المشاريع',
      contact: 'تواصل',
      cta: 'لنتحدث',
    },
    hero: {
      available: 'متاح للعمل بدوام كامل وعقود المشاريع',
      summary:
        'مطور ويب وتطبيقات متكامل (Full-Stack) ذو خبرة في هندسة وتنفيذ أنظمة الويب والجوال والمؤسسات باستخدام ASP.NET Core (C#) و SQL Server و Next.js و TypeScript و Flutter و Firebase.',
      primaryCta: 'استكشف المشاريع',
      secondaryCta: 'GitHub',
      contactCta: 'واتساب',
      codeComment: '// مهندس برمجيات متكامل',
    },
    skills: {
      heading: 'التقنيات والأدوات',
      subtitle:
        'المنظومة البرمجية التي أعتمد عليها يومياً لبناء واجهات برمجية قوية ولوحات تحكم وتطبيقات جوال.',
    },
    experience: {
      eyebrow: 'المسيرة المهنية والمؤهلات',
      heading: 'الخبرات والتعليم',
      subtitle:
        'إنجازات عملية في تطوير الأنظمة الخلفية، منصات التجارة الإلكترونية، وتطبيقات الجوال.',
      educationTitle: 'التعليم الأكاديمي',
      degree: 'بكالوريوس علوم في تقنية المعلومات (IT)',
      university: 'جامعة سبأ',
      eduPeriod: '2020 – 2024',
      certsTitle: 'الشهادات والدورات',
      languagesTitle: 'اللغات',
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'متقن' },
        { name: 'الصينية', level: 'مبتدئ' },
      ],
    },
    work: {
      eyebrow: 'أعمال مختارة · 06 أنظمة',
      title: 'المشاريع المنجزة',
      note: 'اضغط على أي مجلد لاستعراض الشاشات الحقيقية للمشروع، فتح المعرض، أو قراءة دراسة الحالة كاملة.',
      filters: [
        { id: 'all', label: 'جميع الأنظمة' },
        { id: 'enterprise', label: 'أنظمة المؤسسات' },
        { id: 'web', label: 'منصات الويب' },
        { id: 'mobile', label: 'تطبيقات Flutter' },
      ],
      caseStudyCta: 'دراسة الحالة',
      galleryCta: 'الصور',
    },
    caseStudyModal: {
      back: 'العودة إلى المشاريع',
      livePreview: 'زيارة حساب GitHub',
      prevProject: 'المشروع السابق',
      nextProject: 'المشروع التالي',
      sections: {
        overview: '01 / نظرة عامة',
        challenge: '02 / التحدي',
        idea: '03 / سير العمل',
        experience: '04 / البنية حسب الدور',
        features: '05 / المميزات الرئيسية',
        design: '06 / التركيز الهندسي',
        build: '07 / التقنيات المستخدمة',
        outcome: '08 / النتيجة',
        gallery: '09 / لقطات من النظام',
      },
      alsoIncluded: 'يشمل أيضاً',
    },
    contact: {
      heading: 'لنبنِ مشروعك القادم',
      subtitle:
        'هل لديك نظام مؤسسي، واجهة برمجية، لوحة تحكم، أو تطبيق Flutter؟ أرسل لي تفاصيلك أو تواصل مباشرة.',
      nameLabel: 'الاسم',
      namePlaceholder: 'اسمك الكريم',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'تفاصيل المشروع أو العرض',
      messagePlaceholder: 'حدثني عن فكرة المشروع أو الدور الوظيفي...',
      submit: 'إرسال عبر تطبيق البريد',
      directLinks: 'روابط التواصل المباشر',
      sentTitle: 'تم تجهيز الرسالة!',
      sentBody:
        'تم فتح تطبيق البريد الإلكتروني بالرسالة المنسقة، كما يمكنك التواصل معي مباشرة عبر واتساب.',
      whatsappAction: 'مراسلة عبر واتساب',
      validationError: 'يرجى إدخال بريد إلكتروني صحيح ونص الرسالة.',
    },
    footer: {
      credit: '© 2026 قايد محمد عبدالله النجري. صُمم وبُني بعناية.',
      scrollTop: 'العودة للأعلى',
    },
  },
};
