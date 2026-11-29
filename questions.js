// questions.js
// الشكل: questions[القسم][المستوى] = مصفوفة 10 أسئلة
// answer = رقم الإجابة الصح داخل options (بيبدأ من 0)
// المستويات: easy / medium / hard (نفس values بتاعت الـ radio في الـ HTML)

const questions = {
  HTML: {
    easy: [
      {
        q: 'أي وسم بيستخدم لأكبر عنوان في الصفحة؟',
        options: ['<h1>', '<h6>', '<head>', '<title>'],
        answer: 0,
      },
      {
        q: 'أي وسم بيستخدم لعمل رابط؟',
        options: ['<link>', '<href>', '<url>', '<a>'],
        answer: 3,
        explain:
          '<a> مع خاصية href بتعمل رابط. أما <link> فبيربط ملفات زي CSS.',
      },
      {
        q: 'أي خاصية في <img> بتعرض نص بديل لو الصورة ما اتحملتش؟',
        options: ['title', 'alt', 'src', 'name'],
        answer: 1,
      },
      {
        q: 'أي وسم بيعمل قائمة غير مرتبة (نقط)؟',
        options: ['<ul>', '<ol>', '<li>', '<list>'],
        answer: 0,
      },
      {
        q: 'أي وسم بيستخدم لإنشاء فورم؟',
        options: ['<input>', '<fieldset>', '<data>', '<form>'],
        answer: 3,
      },
      {
        q: 'أي قيمة لـ type بتخلي الـ input يخفي اللي بيتكتب (باسورد)؟',
        options: ['password', 'text', 'secret', 'hidden'],
        answer: 0,
      },
      {
        q: 'أي وسم بيستخدم لمجموعة روابط التنقل الرئيسية؟',
        options: ['<menu>', '<nav>', '<header>', '<links>'],
        answer: 1,
        explain:
          '<nav> وسم semantic معناه "منطقة تنقل"، وبيفيد الـ SEO والوصول.',
      },
      {
        q: 'أي وسم من دول لا يحتاج وسم إغلاق؟',
        options: ['<p>', '<div>', '<br>', '<span>'],
        answer: 2,
      },
      {
        q: 'أي خاصية بتخلي حقل الـ input إجباري؟',
        options: ['must', 'validate', 'required', 'mandatory'],
        answer: 2,
      },
      {
        q: 'أي وسم بيحدد عنوان التاب في المتصفح؟',
        options: ['<h1>', '<title>', '<meta>', '<head>'],
        answer: 1,
      },
    ],
    medium: [
      {
        q: 'ايه الفرق بين <div> و<span>؟',
        options: [
          '<div> عنصر inline و<span> عنصر block',
          '<div> عنصر block و<span> عنصر inline',
          'الاتنين block',
          'الاتنين inline',
        ],
        answer: 1,
      },
      {
        q: 'أي خاصية بتفتح الرابط في تاب جديد؟',
        options: [
          'open="new"',
          'rel="tab"',
          'target="_blank"',
          'href="_blank"',
        ],
        answer: 2,
        explain:
          'target="_blank" بتفتح تاب جديد، وبنضيف معاها rel="noopener" للأمان.',
      },
      {
        q: 'أي وسم بيحدد المحتوى الرئيسي الفريد في الصفحة؟',
        options: ['<main>', '<content>', '<body>', '<section>'],
        answer: 0,
      },
      {
        q: 'ايه فايدة <label for="name"> مع <input id="name">؟',
        options: [
          'بتغير لون الحقل',
          'بتمنع إرسال الفورم',
          'بتربط النص بالحقل، فالضغط عليه يركّز الحقل',
          'بتخفي الحقل',
        ],
        answer: 2,
      },
      {
        q: 'أي وسم بيمثل صف في الجدول؟',
        options: ['<td>', '<tr>', '<th>', '<row>'],
        answer: 1,
      },
      {
        q: 'ايه فايدة <meta name="viewport" content="width=device-width, initial-scale=1.0">؟',
        options: [
          'تغير لغة الصفحة',
          'تخلي الصفحة تتعرض صح على الموبايل',
          'تحمل الخطوط',
          'تحفظ الصفحة في الكاش',
        ],
        answer: 1,
      },
      {
        q: 'عشان radio buttons يتختار منهم واحد بس، لازم يشتركوا في إيه؟',
        options: [
          'نفس الـ id',
          'نفس الـ value',
          'نفس الـ class',
          'نفس الـ name',
        ],
        answer: 3,
      },
      {
        q: 'ايه وظيفة lang="ar" على وسم <html>؟',
        options: [
          'تحدد لغة الصفحة للمتصفح وقارئات الشاشة',
          'تترجم الصفحة تلقائياً',
          'تحدد اتجاه الكتابة',
          'تحمل خط عربي',
        ],
        answer: 0,
      },
      {
        q: 'ايه وظيفة dir="rtl"؟',
        options: [
          'تقلب الصور',
          'ترتب العناصر أبجدياً',
          'تشفّر النص',
          'تخلي المحتوى من اليمين لليسار',
        ],
        answer: 3,
      },
      {
        q: 'ايه الفرق بين id و class؟',
        options: [
          'id لازم يكون فريد وclass ممكن يتكرر',
          'class فريد وid ممكن يتكرر',
          'مفيش فرق بينهم',
          'id للـ CSS وclass للجافا بس',
        ],
        answer: 0,
      },
    ],
    hard: [
      {
        q: 'ايه اللي بتعمله defer في <script defer src="...">؟',
        options: [
          'بيشغل السكربت قبل الصفحة',
          'بيمنع تحميله',
          'بيحمله مرتين',
          'بيحمله بعد تحليل الـ HTML وبيحافظ على الترتيب',
        ],
        answer: 3,
      },
      {
        q: 'أي وسم بيعمل محتوى قابل للطي والفتح من غير JavaScript؟',
        options: ['<toggle>', '<details>', '<fold>', '<collapse>'],
        answer: 1,
      },
      {
        q: 'جوه <form>، ايه الفرق بين type="button" و type="submit"؟',
        options: [
          'مفيش فرق',
          'button بيبعت الفورم',
          'submit بيبعت الفورم، button لا',
          'submit للجافا بس',
        ],
        answer: 2,
      },
      {
        q: 'أي خاصية بتحدد نمط معين للقيمة المكتوبة في input (regex)؟',
        options: ['regex', 'pattern', 'match', 'format'],
        answer: 1,
      },
      {
        q: 'ايه فايدة aria-label؟',
        options: [
          'بتغير شكل العنصر',
          'بتخفي العنصر',
          'بتغير لونه',
          'بتدي العنصر اسم تقرأه قارئات الشاشة',
        ],
        answer: 3,
      },
      {
        q: 'ايه مشكلة <img> من غير alt؟',
        options: [
          'قارئات الشاشة ما تعرفش تصفها، ومخالفة لمعايير الوصول',
          'الصورة ما تظهرش',
          'الصفحة تبطأ',
          'الصورة تتحمل مرتين',
        ],
        answer: 0,
      },
      {
        q: 'أي وسم semantic لمحتوى مستقل بذاته زي مقال أو كارت تدوينة؟',
        options: ['<section>', '<article>', '<aside>', '<div>'],
        answer: 1,
      },
      {
        q: 'ايه الفرق بين <b> و<strong>؟',
        options: [
          '<strong> بيدي معنى الأهمية، و<b> مجرد شكل غامق',
          'مفيش فرق خالص',
          '<b> أقوى',
          '<strong> للعناوين',
        ],
        answer: 0,
      },
      {
        q: 'data-score="5" على عنصر، بتقراها في JS إزاي؟',
        options: [
          'el.data.score',
          'el.getData("score")',
          'el.dataset.score',
          'el.score',
        ],
        answer: 2,
      },
      {
        q: 'ايه الفرق بين async و defer؟',
        options: [
          'async بينفذ أول ما يتحمل ومن غير ضمان ترتيب، و defer بيحافظ على الترتيب',
          'async بيحافظ على الترتيب و defer لا',
          'مفيش فرق',
          'async بيمنع التحميل',
        ],
        answer: 0,
      },
    ],
  },
  CSS: {
    easy: [
      {
        q: 'أي خاصية بتغير لون الخط؟',
        options: ['font-color', 'color', 'text-color', 'foreground'],
        answer: 1,
      },
      {
        q: 'أي سلكتور بيختار عنصر عنده class اسمه name؟',
        options: ['#name', 'name', '.name', '@name'],
        answer: 2,
      },
      {
        q: 'أي خاصية بتعمل مسافة داخلية بين المحتوى وحدود العنصر؟',
        options: ['margin', 'gap', 'spacing', 'padding'],
        answer: 3,
      },
      {
        q: 'في flexbox، أي خاصية بتوزع العناصر على المحور الرئيسي؟',
        options: ['justify-content', 'align-items', 'flex-wrap', 'order'],
        answer: 0,
        explain:
          'justify-content للمحور الرئيسي، و align-items للمحور المتعامد.',
      },
      {
        q: 'ايه معنى box-sizing: border-box؟',
        options: [
          'العرض والارتفاع بيشملوا الـ padding والـ border',
          'العنصر بيخفي الحدود',
          'العنصر بيبقى inline',
          'الـ margin بيتلغي',
        ],
        answer: 0,
      },
      {
        q: 'أي قيمة لـ position بتثبت العنصر في الشاشة حتى لو عملت سكرول؟',
        options: ['relative', 'static', 'inherit', 'fixed'],
        answer: 3,
      },
      {
        q: 'أي سلكتور من دول ليه أعلى أولوية (specificity)؟',
        options: ['p', '#box', '.box', '*'],
        answer: 1,
      },
      {
        q: 'أي media query بتطبق على الشاشات اللي عرضها 768px أو أقل؟',
        options: [
          '@media (max-width: 768px)',
          '@media (min-width: 768px)',
          '@media (screen: 768px)',
          '@media (width > mobile)',
        ],
        answer: 0,
      },
      {
        q: 'أي قيمة بتخفي العنصر وبتشيله من مكانه في الصفحة؟',
        options: [
          'visibility: hidden',
          'opacity: 0',
          'display: none',
          'z-index: -1',
        ],
        answer: 2,
      },
      {
        q: 'أي خاصية بتعمل حواف مدورة؟',
        options: ['round', 'border-radius', 'corner', 'border-curve'],
        answer: 1,
      },
    ],
    medium: [
      {
        q: 'ايه وظيفة gap في flex أو grid؟',
        options: [
          'مسافة بين الحدود والمحتوى',
          'بتخفي العناصر',
          'بتكبّر العناصر',
          'مسافة بين العناصر',
        ],
        answer: 3,
      },
      {
        q: 'ايه معنى flex: 1 على عنصر؟',
        options: [
          'العنصر ياخد عرض 1px',
          'العنصر ياخد نصيبه من المساحة الفاضية',
          'العنصر يختفي',
          'العنصر يتحط أول واحد',
        ],
        answer: 1,
      },
      {
        q: 'ايه اللازم عشان ::before يظهر؟',
        options: [
          'خاصية content',
          'خاصية display',
          'خاصية position',
          'خاصية width',
        ],
        answer: 0,
      },
      {
        q: 'أي سلكتور بيختار العنصر التاني من إخواته؟',
        options: [':second', 'li:2', 'li[2]', 'li:nth-child(2)'],
        answer: 3,
      },
      {
        q: 'وحدة rem بتتحسب بالنسبة لإيه؟',
        options: [
          'حجم خط العنصر الأب',
          'عرض الشاشة',
          'حجم خط وسم <html>',
          'ارتفاع الشاشة',
        ],
        answer: 2,
      },
      {
        q: 'z-index بتشتغل على أي عناصر؟',
        options: [
          'كل العناصر',
          'العناصر اللي ليها position غير static (أو عناصر flex/grid)',
          'عناصر inline بس',
          'عناصر ليها float',
        ],
        answer: 1,
      },
      {
        q: 'ايه اللي بيعمله overflow: hidden؟',
        options: [
          'بيخفي اللي طلع برا حدود العنصر',
          'بيكبّر العنصر',
          'بيضيف سكرول دايماً',
          'بيقفل العنصر',
        ],
        answer: 0,
      },
      {
        q: 'ايه وظيفة transition؟',
        options: [
          'تحرك العنصر لوحده',
          'تعمل تغيير تدريجي بين حالتين',
          'تكرر الحركة',
          'تغير الخط',
        ],
        answer: 1,
      },
      {
        q: 'ايه نتيجة grid-template-columns: repeat(3, 1fr)؟',
        options: [
          '3 أعمدة بنفس العرض',
          '3 صفوف',
          'عمود واحد',
          '3 أعمدة بعرض 1px',
        ],
        answer: 0,
      },
      {
        q: 'فين بنعرف متغيرات CSS العامة؟',
        options: ['body', '*', 'في :root', 'html .vars'],
        answer: 2,
      },
    ],
    hard: [
      {
        q: 'أي سلكتور أقوى (specificity): "#box .item" ولا ".box .item .text"؟',
        options: [
          '".box .item .text" لأنه أطول',
          '"#box .item" لأن فيه id',
          'متساويين',
          'حسب الترتيب في الملف',
        ],
        answer: 1,
      },
      {
        q: 'عنصرين block فوق بعض: الأول margin-bottom: 30px والتاني margin-top: 20px. المسافة بينهم؟',
        options: ['50px', '20px', '30px', '10px'],
        answer: 2,
      },
      {
        q: 'position: absolute بيتحدد مكانه بالنسبة لإيه؟',
        options: [
          'الـ viewport دايماً',
          'العنصر اللي قبله',
          'الـ body دايماً',
          'أقرب أب ليه position غير static',
        ],
        answer: 3,
      },
      {
        q: 'ايه وظيفة :has() في CSS؟',
        options: [
          'تختار الأب مباشرة',
          'تختار أول ابن',
          'تتحقق من وجود ملف',
          'تختار العنصر لو جواه عنصر معين أو حالة معينة',
        ],
        answer: 3,
      },
      {
        q: 'ايه معنى height: 100vh؟',
        options: [
          '100% من الأب',
          '100% من ارتفاع الصفحة كلها',
          '100% من ارتفاع نافذة المتصفح',
          '100 بكسل',
        ],
        answer: 2,
      },
      {
        q: 'ليه بنستخدم @media (prefers-reduced-motion: reduce)؟',
        options: [
          'لتقليل الحركة لمن طلب ذلك في نظامه',
          'لتسريع الموقع',
          'لتصغير الخطوط',
          'للطباعة',
        ],
        answer: 0,
      },
      {
        q: 'جوه flex-direction: column، align-items: center بتتحاذي على أي محور؟',
        options: [
          'المحور المتعامد (الأفقي هنا)',
          'الرأسي',
          'الاتنين',
          'مفيش تأثير',
        ],
        answer: 0,
      },
      {
        q: 'ايه فايدة flex-wrap: wrap؟',
        options: [
          'تخلي العناصر تنزل لسطر جديد لما المكان يخلص',
          'تمنع العناصر من الظهور',
          'تعكس الترتيب',
          'تساوي العرض',
        ],
        answer: 0,
      },
      {
        q: 'calc(100vh - 50px) بتعمل إيه؟',
        options: [
          'خطأ، لأن الوحدات مختلفة',
          'بتحسب ارتفاع الشاشة ناقص 50px',
          'بتضرب القيمتين',
          'بتحذف 50px من العرض',
        ],
        answer: 1,
      },
      {
        q: 'ايه الفرق بين transform: translateY(-3px) و top: -3px؟',
        options: [
          'مفيش فرق',
          'transform ما بيغيرش تخطيط العناصر التانية وأخف في الأداء',
          'top أخف دايماً',
          'transform بتتحرك الصفحة كلها',
        ],
        answer: 1,
      },
    ],
  },
  JS: {
    easy: [
      {
        q: 'أي كلمة بتعرف متغير ممكن قيمته تتغير؟',
        options: ['const', 'fixed', 'static', 'let'],
        answer: 3,
      },
      {
        q: 'ايه ناتج typeof "5"؟',
        options: ['string', 'number', 'text', 'char'],
        answer: 0,
      },
      {
        q: 'أي عامل بيقارن القيمة والنوع مع بعض؟',
        options: ['==', '===', '=', '=>'],
        answer: 1,
      },
      {
        q: 'ايه ناتج "5" + 3 ؟',
        options: ['53', '8', 'NaN', 'خطأ'],
        answer: 0,
      },
      {
        q: 'أي دالة بتضيف عنصر في آخر المصفوفة؟',
        options: ['pop', 'push', 'shift', 'unshift'],
        answer: 1,
      },
      {
        q: 'أي دالة بتجيب عنصر بالـ id؟',
        options: ['querySelectorId', 'getId', 'getElementById', 'byId'],
        answer: 2,
      },
      {
        q: 'أي حدث بيحصل لما المستخدم يضغط على زر؟',
        options: ['press', 'hit', 'click', 'touch'],
        answer: 2,
      },
      {
        q: 'ايه ناتج [1, 2, 3].length ؟',
        options: ['3', '2', '4', 'undefined'],
        answer: 0,
      },
      {
        q: 'أي دالة بتحول نص زي "42" لرقم صحيح؟',
        options: ['stringify', 'toString', 'Math.int', 'parseInt'],
        answer: 3,
      },
      {
        q: 'ايه ناتج Boolean("")؟',
        options: ['true', 'false', 'undefined', 'null'],
        answer: 1,
      },
    ],
    medium: [
      {
        q: 'ايه ناتج [1, 2, 3].map(n => n * 2)؟',
        options: ['[1, 2, 3]', '[2, 4, 6]', '6', '[2, 4]'],
        answer: 1,
      },
      {
        q: 'ايه اللي بترجعه filter()؟',
        options: [
          'مصفوفة بالعناصر اللي حققت الشرط',
          'أول عنصر مطابق',
          'عدد العناصر',
          'true أو false',
        ],
        answer: 0,
      },
      {
        q: 'querySelectorAll بترجع إيه؟',
        options: [
          'NodeList بكل العناصر المطابقة',
          'أول عنصر بس',
          'نص',
          'عدد العناصر',
        ],
        answer: 0,
      },
      {
        q: 'ليه textContent أأمن من innerHTML عند عرض اسم المستخدم؟',
        options: [
          'أسرع بس',
          'بتحفظ القيمة',
          'بتعامل المدخل كنص عادي مش كود HTML',
          'مفيش فرق',
        ],
        answer: 2,
      },
      {
        q: 'localStorage بيخزن أي نوع من القيم؟',
        options: ['أي نوع', 'أرقام بس', 'objects بس', 'نصوص (strings) بس'],
        answer: 3,
      },
      {
        q: 'ايه اللي بتعمله event.preventDefault() في submit؟',
        options: [
          'بتوقف الصفحة',
          'بتمنع السلوك الافتراضي (إعادة تحميل الصفحة)',
          'بتمسح الحقول',
          'بتبعت الفورم تاني',
        ],
        answer: 1,
      },
      {
        q: 'عشان تخزن object في localStorage؟',
        options: [
          'بتحفظه مباشرة',
          'بتستخدم toNumber',
          'بتحوله بـ JSON.stringify',
          'مش ممكن',
        ],
        answer: 2,
      },
      {
        q: 'على أي عنصر بنسمع حدث submit؟',
        options: ['الزر', 'الـ input', 'الـ body', 'الفورم نفسه'],
        answer: 3,
      },
      {
        q: 'ايه الفرق بين setTimeout و setInterval؟',
        options: [
          'setTimeout بتنفذ مرة واحدة، و setInterval بتكرر',
          'مفيش فرق',
          'setInterval مرة واحدة',
          'setTimeout أسرع',
        ],
        answer: 0,
      },
      {
        q: 'ايه وظيفة clearInterval؟',
        options: [
          'تمسح localStorage',
          'توقف التكرار اللي بدأه setInterval',
          'تعيد العداد',
          'تمسح الدالة',
        ],
        answer: 1,
      },
    ],
    hard: [
      {
        q: 'ايه ناتج typeof null؟',
        options: ['"null"', '"object"', '"undefined"', '"empty"'],
        answer: 1,
      },
      {
        q: 'ايه ناتج [10, 9, 1].sort()؟',
        options: ['[1, 10, 9]', '[1, 9, 10]', '[10, 9, 1]', 'خطأ'],
        answer: 0,
      },
      {
        q: 'ايه ناتج "5" - 2؟',
        options: ['3', '"52"', 'NaN', '"3"'],
        answer: 0,
      },
      {
        q: 'ايه هو الـ closure؟',
        options: [
          'طريقة إغلاق التاب',
          'نوع متغير',
          'دالة من غير اسم',
          'دالة بتفتكر المتغيرات من النطاق اللي اتعرفت فيه',
        ],
        answer: 3,
      },
      {
        q: 'const arr = []; arr.push(1); هل ده يشتغل؟',
        options: [
          'لا، لأن const',
          'بيطلع خطأ في push',
          'بيمسح المصفوفة',
          'آه، لأن const بتمنع إعادة الإسناد مش تعديل المحتوى',
        ],
        answer: 3,
      },
      {
        q: 'ايه ناتج 0.1 + 0.2 === 0.3؟',
        options: ['true', 'NaN', 'false', 'undefined'],
        answer: 2,
      },
      {
        q: 'ايه ناتج NaN === NaN؟',
        options: ['true', 'false', 'undefined', 'خطأ'],
        answer: 1,
      },
      {
        q: 'ايه ناتج parseInt("42px")؟',
        options: ['NaN', '"42"', '42', 'خطأ'],
        answer: 2,
      },
      {
        q: 'let x = 1; { let x = 2; } console.log(x); هتطبع؟',
        options: ['1', '2', 'undefined', 'خطأ'],
        answer: 0,
      },
      {
        q: 'ايه ناتج {} === {} ؟',
        options: ['true', 'false', 'خطأ', 'undefined'],
        answer: 1,
      },
    ],
  },
};
