/* ============================================================
   منصة الشريف للفيزياء — طبقة البيانات
   ------------------------------------------------------------
   نسخة النموذج التجريبي: البيانات محفوظة في localStorage على
   المتصفح (نفس الجهاز). نفس الواجهة (window.Api) يمكن توصيلها
   بقاعدة بيانات حقيقية (Supabase) من ملف supabase-schema.sql
   بدون تغيير صفحات الموقع. كل البيانات هنا وهمية.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- إعداد قاعدة البيانات المشتركة ----------------
     سيب القيمتين فاضيتين للتشغيل المحلي (بيانات المتصفح).
     لما تحط رابط المشروع والمفتاح العام، الموقع بيقرا ويكتب على
     Supabase، فالطلاب والمدرس بيشوفوا نفس البيانات من أي جهاز. */
  var CLOUD = { url: 'https://yhhjdqwevixxjwwrbdff.supabase.co', key: 'sb_publishable_YnpLocwMtjQhHeSi0MJxvA_-d6u7FSM' };

  var KEY = 'montada_sharif_db_v1';
  var SKEY = 'montada_sharif_session_v1';
  var DAY = 86400000;

  function uid(p) {
    return (p || 'id') + '_' + Math.random().toString(36).slice(2, 9);
  }
  function hash(s) {
    // تجزئة بسيطة للنموذج فقط، ليست تشفيرًا
    var h = 0, i;
    for (i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return 'h' + (h >>> 0).toString(36);
  }
  function now() { return Date.now(); }

  /* ---------------- البيانات التجريبية ---------------- */
  function seed() {
    var t = now();

    var teacher = {
      id: 'teacher_1',
      name: 'أ. محمود الشريف',
      subject: 'الفيزياء',
      grade: 'الصف الثالث الثانوي',
      headline: 'شرح الفيزياء من الصفر للدرجة النهائية',
      bio: 'مدرس فيزياء للثانوية العامة. شرح مبسط، مسائل محلولة خطوة بخطوة، ومراجعات قبل الامتحان. (نص تجريبي للنموذج)',
      years: 12,
      phone: '01000000000',
      password: hash('teacher123'),
      vodafone: '01000000000',
      instapay: 'teacher@instapay',
      whatsapp: '01000000000'
    };

    var courses = [
      {
        id: 'c1', title: 'الكهربية — التيار المستمر', tag: 'كهربية',
        desc: 'من شدة التيار وقانون أوم لحد قوانين كيرشوف والمكثفات، مع مسائل محلولة على كل درس.',
        lessons: [
          { id: 'l1', title: 'مقدمة التيار الكهربي', minutes: 18, free: true },
          { id: 'l2', title: 'قانون أوم والمقاومة', minutes: 22, free: true },
          { id: 'l3', title: 'توصيل المقاومات: توالي وتوازي', minutes: 26, free: false },
          { id: 'l4', title: 'الدوائر المركبة وقوانين كيرشوف', minutes: 31, free: false },
          { id: 'l5', title: 'المكثفات وسعة المكثف', minutes: 24, free: false },
          { id: 'l6', title: 'حل مسائل ومراجعة الفصل', minutes: 35, free: false }
        ],
        quizId: 'q1'
      },
      {
        id: 'c2', title: 'الفيزياء الحديثة', tag: 'حديثة',
        desc: 'الكم والفوتون، التأثير الكهروضوئي، نموذج بور، وأشعة إكس والليزر.',
        lessons: [
          { id: 'l7', title: 'الكم والفوتون', minutes: 20, free: true },
          { id: 'l8', title: 'التأثير الكهروضوئي', minutes: 25, free: false },
          { id: 'l9', title: 'طبيعة الضوء: موجة أم جسيم؟', minutes: 23, free: false },
          { id: 'l10', title: 'نموذج بور للذرة', minutes: 28, free: false },
          { id: 'l11', title: 'أشعة إكس والليزر', minutes: 21, free: false }
        ],
        quizId: 'q2'
      },
      {
        id: 'c3', title: 'الميكانيكا والحركة', tag: 'ميكانيكا',
        desc: 'الحركة في خط مستقيم، قوانين نيوتن، الشغل والطاقة، وكمية التحرك.',
        lessons: [
          { id: 'l12', title: 'الحركة في خط مستقيم', minutes: 19, free: true },
          { id: 'l13', title: 'قوانين نيوتن للحركة', minutes: 24, free: false },
          { id: 'l14', title: 'الشغل والطاقة', minutes: 27, free: false },
          { id: 'l15', title: 'كمية التحرك والتصادمات', minutes: 29, free: false },
          { id: 'l16', title: 'الحركة الدائرية', minutes: 22, free: false }
        ],
        quizId: 'q3'
      }
    ];

    var quizzes = [
      {
        id: 'q1', courseId: 'c1', title: 'اختبار الكهربية — التيار المستمر',
        questions: [
          { q: 'وحدة قياس المقاومة الكهربية هي:', options: ['الأوم', 'الفولت', 'الأمبير', 'الوات'], answer: 0 },
          { q: 'مقاومتان 2Ω و4Ω موصلتان على التوالي. المقاومة المكافئة:', options: ['6Ω', '1.33Ω', '8Ω', '2Ω'], answer: 0 },
          { q: 'دائرة مقاومتها 5Ω وجهدها 20 فولت. شدة التيار:', options: ['4 أمبير', '0.25 أمبير', '100 أمبير', '25 أمبير'], answer: 0 },
          { q: 'سعة المكثف تقاس بوحدة:', options: ['الفاراد', 'الأوم', 'الهنري', 'الكولوم'], answer: 0 }
        ]
      },
      {
        id: 'q2', courseId: 'c2', title: 'اختبار الفيزياء الحديثة',
        questions: [
          { q: 'طاقة الفوتون تتناسب طرديًا مع:', options: ['تردد الضوء', 'طول الموجة', 'سرعة الضوء', 'شدة الضوء'], answer: 0 },
          { q: 'في التأثير الكهروضوئي، زيادة شدة الضوء تؤدي إلى:', options: ['زيادة عدد الإلكترونات المنبعثة', 'زيادة طاقة كل إلكترون', 'نقص التردد', 'توقف الانبعاث'], answer: 0 },
          { q: 'نموذج بور نجح في تفسير:', options: ['خطوط طيف ذرة الهيدروجين', 'حركة الكواكب', 'التصادمات المرنة', 'المجال المغناطيسي'], answer: 0 },
          { q: 'سرعة الضوء في الفراغ تقريبًا:', options: ['3×10⁸ م/ث', '3×10⁶ م/ث', '3×10⁵ م/ث', '3×10¹⁰ م/ث'], answer: 0 }
        ]
      },
      {
        id: 'q3', courseId: 'c3', title: 'اختبار الميكانيكا',
        questions: [
          { q: 'وحدة قياس العجلة هي:', options: ['م/ث²', 'م/ث', 'نيوتن', 'جول'], answer: 0 },
          { q: '«الجسم الساكن يبقى ساكنًا ما لم تؤثر عليه قوة محصلة» نص قانون:', options: ['نيوتن الأول', 'نيوتن الثاني', 'نيوتن الثالث', 'الجذب العام'], answer: 0 },
          { q: 'الشغل يساوي:', options: ['القوة × الإزاحة في اتجاه القوة', 'القوة × الزمن', 'الكتلة × العجلة', 'الطاقة × الزمن'], answer: 0 },
          { q: 'كمية التحرك تساوي:', options: ['الكتلة × السرعة', 'الكتلة × العجلة', 'القوة × الزمن', 'نصف الكتلة × مربع السرعة'], answer: 0 }
        ]
      }
    ];

    var plans = [
      { id: 'p-m', name: 'شهري', price: 149, days: 30, note: 'الوصول لكل الكورسات والدروس المسجلة لمدة شهر' },
      { id: 'p-t', name: 'الترم', price: 399, days: 120, note: 'الأنسب — ترم كامل مع الاختبارات والمراجعات' },
      { id: 'p-y', name: 'السنة الدراسية', price: 699, days: 330, note: 'السنة كلها + مراجعة ليلة الامتحان' }
    ];

    var students = [
      { id: 's1', name: 'أحمد سامي', phone: '01000000001', password: hash('123456'), grade: 'الثالث الثانوي', planId: 'p-m', status: 'active', activatedAt: t - 9 * DAY, expiresAt: t + 21 * DAY, createdAt: t - 12 * DAY, lastSeen: t - 2 * 3600000 },
      { id: 's2', name: 'مريم خالد', phone: '01000000002', password: hash('123456'), grade: 'الثالث الثانوي', planId: 'p-t', status: 'active', activatedAt: t - 30 * DAY, expiresAt: t + 90 * DAY, createdAt: t - 34 * DAY, lastSeen: t - 40 * 60000 },
      { id: 's3', name: 'يوسف عبد الله', phone: '01000000003', password: hash('123456'), grade: 'الثالث الثانوي', planId: null, status: 'none', activatedAt: null, expiresAt: null, createdAt: t - 2 * DAY, lastSeen: t - 5 * 3600000 },
      { id: 's4', name: 'سلمى فتحي', phone: '01000000004', password: hash('123456'), grade: 'الثالث الثانوي', planId: 'p-m', status: 'suspended', activatedAt: t - 20 * DAY, expiresAt: t + 10 * DAY, createdAt: t - 25 * DAY, lastSeen: t - 6 * DAY },
      { id: 's5', name: 'عمر طارق', phone: '01000000005', password: hash('123456'), grade: 'الثالث الثانوي', planId: 'p-m', status: 'active', activatedAt: t - 45 * DAY, expiresAt: t - 15 * DAY, createdAt: t - 50 * DAY, lastSeen: t - 18 * DAY },
      { id: 's6', name: 'نور هشام', phone: '01000000006', password: hash('123456'), grade: 'الثالث الثانوي', planId: 'p-m', status: 'active', activatedAt: t - 4 * DAY, expiresAt: t + 26 * DAY, createdAt: t - 4 * DAY, lastSeen: t - 90 * 60000 },
      { id: 's7', name: 'كريم مجدي', phone: '01000000007', password: hash('123456'), grade: 'الثالث الثانوي', planId: null, status: 'none', activatedAt: null, expiresAt: null, createdAt: t - 6 * 3600000, lastSeen: t - 5 * 3600000 }
    ];

    var progress = [
      { id: uid('pr'), studentId: 's1', lessonId: 'l1', position: 1080, completed: true, updatedAt: t - 8 * DAY },
      { id: uid('pr'), studentId: 's1', lessonId: 'l2', position: 1320, completed: true, updatedAt: t - 6 * DAY },
      { id: uid('pr'), studentId: 's1', lessonId: 'l3', position: 640, completed: false, updatedAt: t - 2 * 3600000 },
      { id: uid('pr'), studentId: 's2', lessonId: 'l1', position: 1080, completed: true, updatedAt: t - 28 * DAY },
      { id: uid('pr'), studentId: 's2', lessonId: 'l2', position: 1320, completed: true, updatedAt: t - 26 * DAY },
      { id: uid('pr'), studentId: 's2', lessonId: 'l3', position: 1560, completed: true, updatedAt: t - 24 * DAY },
      { id: uid('pr'), studentId: 's2', lessonId: 'l4', position: 1860, completed: true, updatedAt: t - 20 * DAY },
      { id: uid('pr'), studentId: 's2', lessonId: 'l5', position: 1440, completed: true, updatedAt: t - 15 * DAY },
      { id: uid('pr'), studentId: 's2', lessonId: 'l6', position: 900, completed: false, updatedAt: t - 40 * 60000 },
      { id: uid('pr'), studentId: 's4', lessonId: 'l1', position: 1080, completed: true, updatedAt: t - 18 * DAY },
      { id: uid('pr'), studentId: 's4', lessonId: 'l2', position: 480, completed: false, updatedAt: t - 6 * DAY },
      { id: uid('pr'), studentId: 's5', lessonId: 'l1', position: 1080, completed: true, updatedAt: t - 44 * DAY },
      { id: uid('pr'), studentId: 's5', lessonId: 'l2', position: 1320, completed: true, updatedAt: t - 43 * DAY },
      { id: uid('pr'), studentId: 's5', lessonId: 'l3', position: 1560, completed: true, updatedAt: t - 42 * DAY },
      { id: uid('pr'), studentId: 's5', lessonId: 'l4', position: 300, completed: false, updatedAt: t - 18 * DAY },
      { id: uid('pr'), studentId: 's6', lessonId: 'l7', position: 1200, completed: true, updatedAt: t - 3 * DAY },
      { id: uid('pr'), studentId: 's6', lessonId: 'l8', position: 700, completed: false, updatedAt: t - 90 * 60000 }
    ];

    var attempts = [
      { id: uid('at'), studentId: 's1', quizId: 'q1', score: 3, total: 4, at: t - 5 * DAY },
      { id: uid('at'), studentId: 's2', quizId: 'q1', score: 4, total: 4, at: t - 14 * DAY },
      { id: uid('at'), studentId: 's6', quizId: 'q2', score: 2, total: 4, at: t - 1 * DAY }
    ];

    var requests = [
      { id: uid('rq'), studentId: 's3', planId: 'p-t', amount: 399, senderName: 'يوسف عبد الله', ref: 'TRX-8842', method: 'فودافون كاش', at: t - 5 * 3600000, status: 'pending' },
      { id: uid('rq'), studentId: 's7', planId: 'p-m', amount: 149, senderName: 'كريم مجدي', ref: 'TRX-9105', method: 'إنستاباي', at: t - 40 * 60000, status: 'pending' },
      { id: uid('rq'), studentId: 's1', planId: 'p-m', amount: 149, senderName: 'أحمد سامي', ref: 'TRX-7710', method: 'فودافون كاش', at: t - 9 * DAY, status: 'approved' },
      { id: uid('rq'), studentId: 's2', planId: 'p-t', amount: 399, senderName: 'مريم خالد', ref: 'TRX-6520', method: 'إنستاباي', at: t - 30 * DAY, status: 'approved' },
      { id: uid('rq'), studentId: 's6', planId: 'p-m', amount: 149, senderName: 'نور هشام', ref: 'TRX-9903', method: 'فودافون كاش', at: t - 4 * DAY, status: 'approved' }
    ];

    return {
      v: 1, demo: true, createdAt: t, teacher: teacher, courses: courses,
      quizzes: quizzes, plans: plans, students: students, progress: progress,
      attempts: attempts, requests: requests
    };
  }

  /* ---------------- التخزين ---------------- */
  var cache = null;

  function load() {
    if (cache) return cache;
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (raw) {
      try { cache = JSON.parse(raw); } catch (e) { cache = null; }
    }
    if (!cache || !cache.courses) {
      cache = seed();
      save();
    }
    return cache;
  }

  function save() {
    persistLocal();
    push();
  }

  /* مزامنة بين التابات: لو المدرس فعّل اشتراك في تاب تاني،
     التاب ده يقرا البيانات من جديد */
  function reload() { cache = null; return load(); }
  try {
    window.addEventListener('storage', function (e) {
      if (e && e.key === KEY) cache = null;
    });
  } catch (e) {}

  function reset() {
    cache = seed();
    save();
    clearStudentSession();
    clearTeacherSession();
    return cache;
  }

  /* ---------------- الجلسة ----------------
     جلسة الطالب وجلسة المدرس منفصلتين، عشان تقدر تفتح
     لوحة المدرس في نفس المتصفح من غير ما الطالب يخرج. */
  function readSess() {
    try { return JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeSess(o) {
    try { localStorage.setItem(SKEY, JSON.stringify(o || {})); } catch (e) {}
  }
  function setStudentSession(id) { var o = readSess(); o.studentId = id; writeSess(o); }
  function clearStudentSession() { var o = readSess(); delete o.studentId; writeSess(o); }
  function setTeacherSession() { var o = readSess(); o.teacher = true; writeSess(o); }
  function clearTeacherSession() { var o = readSess(); delete o.teacher; writeSess(o); }
  function isTeacher() { return !!readSess().teacher; }
  function getSession() {
    var o = readSess();
    if (o.studentId) return { role: 'student', id: o.studentId };
    if (o.teacher) return { role: 'teacher' };
    return null;
  }

  /* ---------------- أدوات ---------------- */
  function findCourse(courseId) {
    var db = load(), i;
    for (i = 0; i < db.courses.length; i++) if (db.courses[i].id === courseId) return db.courses[i];
    return null;
  }
  function findLesson(lessonId) {
    var db = load(), i, j;
    for (i = 0; i < db.courses.length; i++) {
      for (j = 0; j < db.courses[i].lessons.length; j++) {
        if (db.courses[i].lessons[j].id === lessonId) return { lesson: db.courses[i].lessons[j], course: db.courses[i] };
      }
    }
    return null;
  }
  function findQuiz(quizId) {
    var db = load(), i;
    for (i = 0; i < db.quizzes.length; i++) if (db.quizzes[i].id === quizId) return db.quizzes[i];
    return null;
  }
  function findStudent(id) {
    var db = load(), i;
    for (i = 0; i < db.students.length; i++) if (db.students[i].id === id) return db.students[i];
    return null;
  }
  function planById(id) {
    var db = load(), i;
    for (i = 0; i < db.plans.length; i++) if (db.plans[i].id === id) return db.plans[i];
    return null;
  }

  /* الحالة الفعلية للاشتراك */
  function statusOf(s) {
    if (!s) return 'none';
    if (s.status === 'suspended') return 'suspended';
    if (s.status === 'active') {
      if (s.expiresAt && s.expiresAt < now()) return 'expired';
      return 'active';
    }
    if (s.status === 'pending') return 'pending';
    return 'none';
  }
  function statusLabel(st) {
    return ({
      none: 'غير مشترك', pending: 'بانتظار التفعيل', active: 'مشترك', suspended: 'موقوف', expired: 'انتهى الاشتراك'
    })[st] || st;
  }
  function statusClass(st) {
    return ({ active: 'ok', pending: 'warn', suspended: 'bad', expired: 'bad', none: '' })[st] || '';
  }

  function hasAccess(student) {
    return statusOf(student) === 'active';
  }
  function lessonUnlocked(student, lesson) {
    if (!lesson) return false;
    if (lesson.free) return true;
    return hasAccess(student);
  }

  function currentStudent() {
    var o = readSess();
    if (!o.studentId) return null;
    return findStudent(o.studentId);
  }

  function touch(studentId) {
    var db = load(), s = findStudent(studentId);
    if (s) { s.lastSeen = now(); save(); }
  }

  function progressRows(studentId) {
    var db = load();
    return db.progress.filter(function (p) { return p.studentId === studentId; });
  }
  function progressFor(studentId, lessonId) {
    var rows = progressRows(studentId), i;
    for (i = 0; i < rows.length; i++) if (rows[i].lessonId === lessonId) return rows[i];
    return null;
  }
  function setPosition(studentId, lessonId, seconds) {
    var db = load(), row = progressFor(studentId, lessonId);
    if (!row) {
      row = { id: uid('pr'), studentId: studentId, lessonId: lessonId, position: 0, completed: false, updatedAt: now() };
      db.progress.push(row);
    }
    row.position = Math.max(row.position || 0, Math.round(seconds || 0));
    row.updatedAt = now();
    var s = findStudent(studentId); if (s) s.lastSeen = now();
    save();
    return row;
  }
  function completeLesson(studentId, lessonId) {
    var db = load(), row = progressFor(studentId, lessonId);
    if (!row) {
      row = { id: uid('pr'), studentId: studentId, lessonId: lessonId, position: 0, completed: false, updatedAt: now() };
      db.progress.push(row);
    }
    row.completed = true;
    row.updatedAt = now();
    var s = findStudent(studentId); if (s) s.lastSeen = now();
    save();
    return row;
  }
  function courseProgress(studentId, course) {
    var total = course.lessons.length, done = 0, i, row;
    for (i = 0; i < course.lessons.length; i++) {
      row = progressFor(studentId, course.lessons[i].id);
      if (row && row.completed) done++;
    }
    return { done: done, total: total, pct: total ? Math.round(done * 100 / total) : 0 };
  }
  function lastLessonOf(studentId) {
    var rows = progressRows(studentId);
    if (!rows.length) return null;
    rows = rows.slice().sort(function (a, b) { return b.updatedAt - a.updatedAt; });
    var found = findLesson(rows[0].lessonId);
    if (!found) return null;
    return { lesson: found.lesson, course: found.course, position: rows[0].position, completed: rows[0].completed, updatedAt: rows[0].updatedAt };
  }
  function quizAttempts(studentId, quizId) {
    var db = load();
    return db.attempts.filter(function (a) {
      return a.studentId === studentId && (!quizId || a.quizId === quizId);
    }).sort(function (a, b) { return b.at - a.at; });
  }
  function submitQuiz(studentId, quizId, answers) {
    var q = findQuiz(quizId), score = 0, i;
    if (!q) return null;
    for (i = 0; i < q.questions.length; i++) {
      if (answers[i] === q.questions[i].answer) score++;
    }
    var att = { id: uid('at'), studentId: studentId, quizId: quizId, score: score, total: q.questions.length, at: now() };
    load().attempts.push(att);
    var s = findStudent(studentId); if (s) s.lastSeen = now();
    save();
    return att;
  }

  /* ---------------- حسابات ---------------- */
  function signup(data) {
    var db = load(), i;
    var phone = String(data.phone || '').replace(/\s|-/g, '');
    if (!/^01\d{9}$/.test(phone)) return { error: 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01' };
    if (!data.name || data.name.trim().length < 3) return { error: 'اكتب الاسم بالكامل' };
    if (!data.password || data.password.length < 6) return { error: 'كلمة المرور 6 حروف أو أرقام على الأقل' };
    for (i = 0; i < db.students.length; i++) {
      if (db.students[i].phone === phone) return { error: 'الرقم ده مسجل قبل كده، جرّب تسجيل الدخول' };
    }
    var s = {
      id: uid('s'), name: data.name.trim(), phone: phone, password: hash(data.password),
      grade: data.grade || 'الثالث الثانوي', planId: null, status: 'none',
      activatedAt: null, expiresAt: null, createdAt: now(), lastSeen: now()
    };
    db.students.push(s);
    save();
    setStudentSession(s.id);
    return { student: s };
  }

  function loginStudent(phone, password) {
    var db = load(), i;
    phone = String(phone || '').replace(/\s|-/g, '');
    for (i = 0; i < db.students.length; i++) {
      if (db.students[i].phone === phone && db.students[i].password === hash(password)) {
        setStudentSession(db.students[i].id);
        touch(db.students[i].id);
        return { student: db.students[i] };
      }
    }
    return { error: 'الرقم أو كلمة المرور غير صحيحة' };
  }

  function loginTeacher(phone, password) {
    var t = load().teacher;
    phone = String(phone || '').replace(/\s|-/g, '');
    if (phone === t.phone && hash(password) === t.password) {
      setTeacherSession();
      return { ok: true };
    }
    return { error: 'بيانات الدخول غير صحيحة' };
  }

  function logout() { clearStudentSession(); }
  function logoutTeacher() { clearTeacherSession(); }

  /* ---------------- طلبات الاشتراك ---------------- */
  function requestPlan(studentId, planId, senderName, ref, method) {
    var db = load(), plan = planById(planId), s = findStudent(studentId);
    if (!plan || !s) return { error: 'بيانات غير مكتملة' };
    var existing = db.requests.filter(function (r) { return r.studentId === studentId && r.status === 'pending'; })[0];
    if (existing) return { error: 'فيه طلب بانتظار التفعيل بالفعل' };
    var req = {
      id: uid('rq'), studentId: studentId, planId: planId, amount: plan.price,
      senderName: (senderName || s.name).trim(), ref: (ref || '').trim(), method: method || 'فودافون كاش',
      at: now(), status: 'pending'
    };
    db.requests.push(req);
    s.status = 'pending';
    save();
    return { request: req };
  }

  function approveRequest(reqId) {
    var db = load(), i, req = null;
    for (i = 0; i < db.requests.length; i++) if (db.requests[i].id === reqId) req = db.requests[i];
    if (!req) return { error: 'الطلب غير موجود' };
    req.status = 'approved';
    req.decidedAt = now();
    activate(req.studentId, req.planId);
    save();
    return { ok: true };
  }
  function rejectRequest(reqId) {
    var db = load(), i, req = null;
    for (i = 0; i < db.requests.length; i++) if (db.requests[i].id === reqId) req = db.requests[i];
    if (!req) return { error: 'الطلب غير موجود' };
    req.status = 'rejected';
    req.decidedAt = now();
    var s = findStudent(req.studentId);
    if (s && statusOf(s) === 'pending') s.status = 'none';
    save();
    return { ok: true };
  }

  function activate(studentId, planId) {
    var s = findStudent(studentId), plan = planById(planId);
    if (!s || !plan) return { error: 'الطالب أو الخطة غير موجودة' };
    s.planId = planId;
    s.status = 'active';
    s.activatedAt = now();
    s.expiresAt = now() + plan.days * DAY;
    save();
    return { student: s };
  }
  function suspend(studentId) {
    var s = findStudent(studentId);
    if (!s) return { error: 'الطالب غير موجود' };
    s.status = 'suspended'; save(); return { student: s };
  }
  function resume(studentId) {
    var s = findStudent(studentId);
    if (!s) return { error: 'الطالب غير موجود' };
    s.status = 'active';
    if (!s.expiresAt || s.expiresAt < now()) {
      var plan = planById(s.planId) || load().plans[0];
      s.planId = plan.id;
      s.expiresAt = now() + plan.days * DAY;
    }
    save(); return { student: s };
  }

  /* ---------------- إدارة المحتوى ---------------- */
  function addCourse(data) {
    var db = load();
    if (!data.title || data.title.trim().length < 3) return { error: 'اكتب اسم الكورس' };
    var c = {
      id: uid('c'), title: data.title.trim(), tag: (data.tag || 'جديد').trim(),
      desc: (data.desc || '').trim(), lessons: [], quizId: null
    };
    db.courses.push(c); save();
    return { course: c };
  }
  function deleteCourse(courseId) {
    var db = load();
    db.courses = db.courses.filter(function (c) { return c.id !== courseId; });
    save(); return { ok: true };
  }
  function addLesson(courseId, data) {
    var db = load(), c = findCourse(courseId);
    if (!c) return { error: 'الكورس غير موجود' };
    if (!data.title || data.title.trim().length < 3) return { error: 'اكتب عنوان الدرس' };
    var l = {
      id: uid('l'), title: data.title.trim(),
      minutes: parseInt(data.minutes, 10) || 20,
      free: !!data.free, video: 'demo.mp4'
    };
    c.lessons.push(l); save();
    return { lesson: l };
  }
  function deleteLesson(courseId, lessonId) {
    var db = load(), c = findCourse(courseId);
    if (!c) return { error: 'الكورس غير موجود' };
    c.lessons = c.lessons.filter(function (l) { return l.id !== lessonId; });
    save(); return { ok: true };
  }
  function addQuiz(courseId, title, questions) {
    var db = load();
    var q = { id: uid('q'), courseId: courseId, title: title, questions: questions };
    db.quizzes.push(q);
    var c = findCourse(courseId); if (c) c.quizId = q.id;
    save(); return { quiz: q };
  }

  /* ---------------- إحصاءات ---------------- */
  function stats() {
    var db = load();
    var active = 0, pending = 0, revenue = 0, i, st;
    for (i = 0; i < db.students.length; i++) {
      st = statusOf(db.students[i]);
      if (st === 'active') active++;
      if (st === 'pending') pending++;
    }
    for (i = 0; i < db.requests.length; i++) {
      if (db.requests[i].status === 'approved') revenue += db.requests[i].amount;
    }
    var lessons = 0, quizzes = db.quizzes.length;
    for (i = 0; i < db.courses.length; i++) lessons += db.courses[i].lessons.length;
    return {
      students: db.students.length, active: active, pending: pending,
      revenue: revenue, courses: db.courses.length, lessons: lessons, quizzes: quizzes
    };
  }

  function fmtMinutes(m) {
    m = Math.round(m || 0);
    if (m < 60) return m + ' دقيقة';
    var h = Math.floor(m / 60), r = m % 60;
    return h + ' ساعة' + (r ? ' و' + r + ' دقيقة' : '');
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    var months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }
  function fmtAgo(ts) {
    if (!ts) return '—';
    var diff = now() - ts, m = Math.floor(diff / 60000);
    if (m < 1) return 'الآن';
    if (m < 60) return 'من ' + m + ' دقيقة';
    var h = Math.floor(m / 60);
    if (h < 24) return 'من ' + h + ' ساعة';
    var d = Math.floor(h / 24);
    if (d === 1) return 'إمبارح';
    if (d < 30) return 'من ' + d + ' يوم';
    return fmtDate(ts);
  }


  /* ---------------- طبقة قاعدة البيانات المشتركة (Supabase REST) ---------------- */
  var TABLES = ['teacher', 'plans', 'courses', 'lessons', 'quizzes', 'students', 'progress', 'attempts', 'requests'];
  var pushed = null;
  var booted = false;

  function cloudOn() { return !!(CLOUD.url && CLOUD.key); }

  function rest(path, opts) {
    opts = opts || {};
    var headers = {
      'apikey': CLOUD.key,
      'Authorization': 'Bearer ' + CLOUD.key,
      'Content-Type': 'application/json'
    };
    if (opts.prefer) headers['Prefer'] = opts.prefer;
    return fetch(CLOUD.url.replace(/\/+$/, '') + '/rest/v1/' + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          throw new Error('supabase ' + r.status + ' ' + String(t).slice(0, 180));
        });
      }
      return r.text();
    }).then(function (t) { return t ? JSON.parse(t) : null; });
  }

  function persistLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {}
  }

  function byPos(a, b) { return (a.position || 0) - (b.position || 0); }

  function toRows(db) {
    var rows = {
      teacher: [{
        id: db.teacher.id, name: db.teacher.name, subject: db.teacher.subject,
        grade: db.teacher.grade, headline: db.teacher.headline, bio: db.teacher.bio,
        years: db.teacher.years, phone: db.teacher.phone, password: db.teacher.password,
        vodafone: db.teacher.vodafone, instapay: db.teacher.instapay, whatsapp: db.teacher.whatsapp
      }],
      plans: [], courses: [], lessons: [], quizzes: [],
      students: [], progress: [], attempts: [], requests: []
    };
    db.plans.forEach(function (p, i) {
      rows.plans.push({ id: p.id, name: p.name, price: p.price, days: p.days, note: p.note, position: i });
    });
    db.courses.forEach(function (c, i) {
      rows.courses.push({ id: c.id, title: c.title, tag: c.tag, description: c.desc, quiz_id: c.quizId || null, position: i });
      c.lessons.forEach(function (l, j) {
        rows.lessons.push({ id: l.id, course_id: c.id, title: l.title, minutes: l.minutes, free: !!l.free, video: l.video || '', position: j });
      });
    });
    db.quizzes.forEach(function (q) {
      rows.quizzes.push({ id: q.id, course_id: q.courseId, title: q.title, questions: q.questions });
    });
    db.students.forEach(function (s) {
      rows.students.push({
        id: s.id, name: s.name, phone: s.phone, password: s.password, grade: s.grade,
        plan_id: s.planId || null, status: s.status,
        activated_at: s.activatedAt || null, expires_at: s.expiresAt || null,
        created_at: s.createdAt || null, last_seen: s.lastSeen || null
      });
    });
    db.progress.forEach(function (p) {
      rows.progress.push({ id: p.id, student_id: p.studentId, lesson_id: p.lessonId, position: p.position, completed: !!p.completed, updated_at: p.updatedAt });
    });
    db.attempts.forEach(function (a) {
      rows.attempts.push({ id: a.id, student_id: a.studentId, quiz_id: a.quizId, score: a.score, total: a.total, at: a.at });
    });
    db.requests.forEach(function (r) {
      rows.requests.push({
        id: r.id, student_id: r.studentId, plan_id: r.planId, amount: r.amount,
        sender_name: r.senderName, ref: r.ref, method: r.method, at: r.at,
        status: r.status, decided_at: r.decidedAt || null
      });
    });
    return rows;
  }

  function fromRows(r) {
    var t = (r.teacher && r.teacher[0]) || null;
    var db = {
      v: 1, demo: true, createdAt: Date.now(),
      teacher: t ? {
        id: t.id, name: t.name, subject: t.subject, grade: t.grade, headline: t.headline,
        bio: t.bio, years: t.years, phone: t.phone, password: t.password,
        vodafone: t.vodafone, instapay: t.instapay, whatsapp: t.whatsapp
      } : null,
      plans: (r.plans || []).slice().sort(byPos).map(function (p) {
        return { id: p.id, name: p.name, price: p.price, days: p.days, note: p.note };
      }),
      courses: (r.courses || []).slice().sort(byPos).map(function (c) {
        return { id: c.id, title: c.title, tag: c.tag, desc: c.description, quizId: c.quiz_id || null, lessons: [] };
      }),
      quizzes: (r.quizzes || []).map(function (q) {
        return { id: q.id, courseId: q.course_id, title: q.title, questions: q.questions || [] };
      }),
      students: (r.students || []).map(function (s) {
        return {
          id: s.id, name: s.name, phone: s.phone, password: s.password, grade: s.grade,
          planId: s.plan_id, status: s.status,
          activatedAt: s.activated_at, expiresAt: s.expires_at,
          createdAt: s.created_at, lastSeen: s.last_seen
        };
      }),
      progress: (r.progress || []).map(function (p) {
        return { id: p.id, studentId: p.student_id, lessonId: p.lesson_id, position: p.position, completed: !!p.completed, updatedAt: p.updated_at };
      }),
      attempts: (r.attempts || []).map(function (a) {
        return { id: a.id, studentId: a.student_id, quizId: a.quiz_id, score: a.score, total: a.total, at: a.at };
      }),
      requests: (r.requests || []).map(function (q) {
        return {
          id: q.id, studentId: q.student_id, planId: q.plan_id, amount: q.amount,
          senderName: q.sender_name, ref: q.ref, method: q.method, at: q.at,
          status: q.status, decidedAt: q.decided_at
        };
      })
    };
    (r.lessons || []).slice().sort(byPos).forEach(function (l) {
      var c = null, i;
      for (i = 0; i < db.courses.length; i++) if (db.courses[i].id === l.course_id) c = db.courses[i];
      if (c) c.lessons.push({ id: l.id, title: l.title, minutes: l.minutes, free: !!l.free, video: l.video });
    });
    return db;
  }

  function fetchAll() {
    return Promise.all(TABLES.map(function (t) { return rest(t + '?select=*'); })).then(function (list) {
      var out = {};
      TABLES.forEach(function (t, i) { out[t] = list[i] || []; });
      return out;
    });
  }

  function snapshot() {
    var rows = toRows(cache), snap = {};
    TABLES.forEach(function (t) {
      snap[t] = {};
      rows[t].forEach(function (r) { snap[t][r.id] = JSON.stringify(r); });
    });
    return snap;
  }

  function push() {
    if (!cloudOn() || !cache || !booted) return;
    var rows = toRows(cache), next = {}, prev = pushed || {}, jobs = [];
    TABLES.forEach(function (t) {
      next[t] = {};
      rows[t].forEach(function (r) { next[t][r.id] = JSON.stringify(r); });
    });
    TABLES.forEach(function (t) {
      var up = rows[t].filter(function (r) { return !prev[t] || prev[t][r.id] !== next[t][r.id]; });
      var del = Object.keys(prev[t] || {}).filter(function (id) { return !next[t][id]; });
      if (up.length) {
        jobs.push(rest(t + '?on_conflict=id', {
          method: 'POST', body: up, prefer: 'resolution=merge-duplicates,return=minimal'
        }));
      }
      if (del.length) {
        jobs.push(rest(t + '?id=in.(' + del.join(',') + ')', { method: 'DELETE' }));
      }
    });
    pushed = next;
    if (!jobs.length) return;
    Promise.all(jobs).catch(function (e) {
      console.warn('push to cloud failed, will retry on next change', e);
      pushed = prev;
    });
  }

  function boot() {
    if (!cloudOn()) { if (!cache) load(); return Promise.resolve(cache); }
    var p;
    try { p = fetchAll(); } catch (e) { p = Promise.reject(e); }
    return p.then(function (r) {
      var empty = !(r.teacher && r.teacher.length) && !(r.courses && r.courses.length);
      if (empty) {
        cache = seed();
        persistLocal();
        pushed = {};
        booted = true;
        push();
      } else {
        cache = fromRows(r);
        persistLocal();
        pushed = snapshot();
        booted = true;
      }
      return cache;
    }).catch(function (e) {
      console.warn('cloud boot failed, using local copy', e);
      if (!cache) load();
      return cache;
    });
  }

  function refresh() {
    if (!cloudOn() || !cache) return Promise.resolve(false);
    return fetchAll().then(function (r) {
      var before = JSON.stringify(cache);
      var db = fromRows(r);
      if (JSON.stringify(db) === before) return false;
      cache = db;
      persistLocal();
      pushed = snapshot();
      return true;
    }).catch(function () { return false; });
  }

  function init(cb) {
    var started;
    try { started = boot(); } catch (e) { started = Promise.reject(e); }
    started.then(function () {
      cb();
      if (!cloudOn()) return;
      setInterval(function () {
        if (typeof document !== 'undefined' && document.hidden) return;
        refresh().then(function (changed) { if (changed) cb(); });
      }, 15000);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) refresh().then(function (changed) { if (changed) cb(); });
        });
      }
    }, function () {
      // لو قاعدة البيانات مش متاحة: نكمل بالنسخة المحلية بدل ما الصفحة تفضل فاضية
      if (!cache) load();
      cb();
    });
  }

  window.Api = {
    load: load, save: save, reset: reset, seed: seed, reload: reload,
    init: init, boot: boot, refresh: refresh, cloud: cloudOn, config: CLOUD,
    getSession: getSession, isTeacher: isTeacher,
    logoutTeacher: logoutTeacher,
    currentStudent: currentStudent,
    teacher: function () { return load().teacher; },
    courses: function () { return load().courses; },
    plans: function () { return load().plans; },
    students: function () { return load().students; },
    requests: function () { return load().requests; },
    attempts: function () { return load().attempts; },
    quizzes: function () { return load().quizzes; },
    findCourse: findCourse, findLesson: findLesson, findQuiz: findQuiz,
    findStudent: findStudent, planById: planById,
    statusOf: statusOf, statusLabel: statusLabel, statusClass: statusClass,
    hasAccess: hasAccess, lessonUnlocked: lessonUnlocked,
    progressFor: progressFor, progressRows: progressRows, setPosition: setPosition,
    completeLesson: completeLesson, courseProgress: courseProgress, lastLessonOf: lastLessonOf,
    quizAttempts: quizAttempts, submitQuiz: submitQuiz,
    signup: signup, loginStudent: loginStudent, loginTeacher: loginTeacher, logout: logout,
    requestPlan: requestPlan, approveRequest: approveRequest, rejectRequest: rejectRequest,
    activate: activate, suspend: suspend, resume: resume,
    addCourse: addCourse, deleteCourse: deleteCourse, addLesson: addLesson,
    deleteLesson: deleteLesson, addQuiz: addQuiz,
    stats: stats, fmtMinutes: fmtMinutes, fmtDate: fmtDate, fmtAgo: fmtAgo
  };
})();
