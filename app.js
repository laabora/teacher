/* ============================================================
   منصة الشريف للفيزياء — الموقع العام + حساب الطالب
   نموذج تجريبي — كل البيانات وهمية
   ============================================================ */
(function () {
  'use strict';
  var A = window.Api;
  var view = document.getElementById('view');
  var tabbar = document.getElementById('tabbar');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  var DEMO_ALERT = '<div class="alert-demo"><b>نموذج تجريبي</b>متكتبش بيانات حقيقية ومتبعتش أي فلوس. الصفحة دي للعرض بس، وأي اسم أو رقم أو تحويل بتكتبه هنا مالوش أي قيمة.</div>';

  function ackBox() {
    return '<label class="ack"><input type="checkbox" id="ackDemo" /> <span>فهمت إن ده نموذج تجريبي، ومش هكتب بيانات حقيقية ولا هبعت أي فلوس.</span></label>';
  }

  function wireAck(btnId) {
    var ack = document.getElementById('ackDemo');
    var btn = document.getElementById(btnId);
    if (!ack || !btn) return;
    btn.disabled = true;
    ack.addEventListener('change', function () { btn.disabled = !ack.checked; });
  }

  function ackChecked() {
    var ack = document.getElementById('ackDemo');
    if (ack && ack.checked) return true;
    alert('لازم تأكد الأول إنك فاهم إن ده نموذج تجريبي.');
    return false;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function chipFor(student) {
    var st = A.statusOf(student);
    return '<span class="chip ' + A.statusClass(st) + '">' + esc(A.statusLabel(st)) + '</span>';
  }

  /* ---------------- الصفحة الرئيسية ---------------- */
  function viewHome() {
    var t = A.teacher(), courses = A.courses(), plans = A.plans();
    var s = A.currentStudent();
    var totalLessons = 0, totalMinutes = 0, i, j;
    for (i = 0; i < courses.length; i++) {
      for (j = 0; j < courses[i].lessons.length; j++) {
        totalLessons++;
        totalMinutes += courses[i].lessons[j].minutes;
      }
    }
    var html = '';
    html += '<section class="hero"><div class="hero-in">';
    html += '<div>';
    html += '<span class="chip gold" style="margin-bottom:10px">منصة تعليمية لمدرس واحد</span>';
    html += '<h1>' + esc(t.name) + ' — ' + esc(t.subject) + '</h1>';
    html += '<p>' + esc(t.headline) + '. كورسات مسجلة مقسمة لدروس، اختبار بعد كل كورس، ومتابعة تقدمك درس بدرس.</p>';
    html += '<div class="row">';
    html += '<a class="btn primary" href="#/courses">ابدأ من الدروس المجانية</a>';
    html += s ? '<a class="btn ghost" href="#/account">حسابي</a>' : '<a class="btn ghost" href="#/signup">إنشاء حساب</a>';
    html += '</div>';
    html += '</div>';
    html += '<div class="teacher-card">';
    html += '<div class="avatar">' + avatarSvg(t.name) + '</div>';
    html += '<b>' + esc(t.name) + '</b><small>' + esc(t.grade) + ' · خبرة ' + t.years + ' سنة</small>';
    html += '</div>';
    html += '</div></section>';

    html += '<div class="stats">';
    html += '<div class="stat"><b>' + courses.length + '</b><span>كورسات</span></div>';
    html += '<div class="stat"><b>' + totalLessons + '</b><span>درس مسجل</span></div>';
    html += '<div class="stat"><b>' + Math.round(totalMinutes / 60) + '</b><span>ساعة محتوى</span></div>';
    html += '<div class="stat"><b>' + A.students().length + '</b><span>طالب مسجل</span></div>';
    html += '</div>';

    html += '<section class="section"><div class="section-head"><h2>الكورسات</h2><a href="#/courses">كل الكورسات</a></div>';
    html += '<div class="grid">' + courses.map(courseCard).join('') + '</div></section>';

    html += '<section class="section"><div class="section-head"><h2>إزاي المنصة بتشتغل</h2></div>';
    html += '<div class="grid three">';
    html += '<div class="card"><h3>1. سجّل بحسابك</h3><p class="muted">الاسم ورقم الموبايل بس. الدروس المجانية تفتح على طول.</p></div>';
    html += '<div class="card"><h3>2. اشترك</h3><p class="muted">تحوّل على فودافون كاش أو إنستاباي، والمدرس يفعّل الاشتراك من لوحته.</p></div>';
    html += '<div class="card"><h3>3. اتعلم وتابع</h3><p class="muted">الدروس المقفولة تفتح، والمنصة تحفظ مكانك في كل درس ونتيجة كل اختبار.</p></div>';
    html += '</div></section>';

    html += '<section class="section"><div class="section-head"><h2>خطط الاشتراك</h2><a href="#/plans">تفاصيل الاشتراك</a></div>';
    html += '<div class="grid three">' + plans.map(planCard).join('') + '</div></section>';

    html += '<section class="section"><div class="card note">الأسعار والأسماء والأرقام في الصفحة دي كلها تجريبية للنموذج. عند الشراء بيتم وضع بيانات المدرس الحقيقية وأرقام الدفع بتاعته.</div></section>';

    view.innerHTML = html;
    afterRender();
  }

  function avatarSvg(name) {
    var initials = (name || 'م').replace(/^أ\.\s*/, '').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('');
    return '<svg viewBox="0 0 100 100" width="92" height="92" role="img" aria-label="صورة المدرس">' +
      '<defs><linearGradient id="av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd28a"/><stop offset="1" stop-color="#f0a63c"/></linearGradient></defs>' +
      '<circle cx="50" cy="50" r="48" fill="url(#av)"/>' +
      '<circle cx="50" cy="40" r="16" fill="#0b4f60" opacity=".85"/>' +
      '<path d="M18 88c6-18 17-26 32-26s26 8 32 26" fill="#0b4f60" opacity=".85"/>' +
      '<text x="50" y="46" text-anchor="middle" font-size="16" font-family="Segoe UI, Tahoma, sans-serif" font-weight="700" fill="#fff">' + esc(initials) + '</text>' +
      '</svg>';
  }

  function courseCard(c) {
    var minutes = 0, i;
    for (i = 0; i < c.lessons.length; i++) minutes += c.lessons[i].minutes;
    return '<article class="card course-card">' +
      '<div class="course-cover"><span>' + esc(c.tag) + '</span></div>' +
      '<div class="course-body">' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<p class="muted" style="font-size:.9rem">' + esc(c.desc) + '</p>' +
      '<div class="course-meta"><span>' + c.lessons.length + ' درس</span><span>' + A.fmtMinutes(minutes) + '</span><span>' + (c.quizId ? 'اختبار' : '—') + '</span></div>' +
      '<a class="btn sm primary" href="#/course/' + c.id + '">شوف الدروس</a>' +
      '</div></article>';
  }

  function planCard(p) {
    return '<article class="card">' +
      '<div class="between"><h3 style="margin:0">' + esc(p.name) + '</h3><span class="chip brand">' + p.days + ' يوم</span></div>' +
      '<p style="font-size:1.6rem;font-weight:800;color:#0b4f60;margin:8px 0">' + p.price + ' <small style="font-size:.8rem;font-weight:600">ج.م</small></p>' +
      '<p class="muted" style="font-size:.88rem">' + esc(p.note) + '</p>' +
      '<a class="btn block primary" href="#/pay/' + p.id + '">اشترك في الخطة دي</a>' +
      '</article>';
  }

  /* ---------------- الكورسات ---------------- */
  function viewCourses() {
    var courses = A.courses();
    var html = '<section class="section"><h1>الكورسات</h1>';
    html += '<p class="muted">كل كورس فيه دروس مسجلة واختبار. أول درس في كل كورس مجاني للتجربة.</p>';
    html += '<div class="grid">' + courses.map(courseCard).join('') + '</div></section>';
    view.innerHTML = html;
    afterRender();
  }

  /* ---------------- صفحة الكورس ---------------- */
  function viewCourse(id) {
    var c = A.findCourse(id);
    if (!c) { view.innerHTML = '<p class="note warn">الكورس غير موجود.</p>'; return; }
    var s = A.currentStudent();
    var prog = s ? A.courseProgress(s.id, c) : null;
    var quiz = c.quizId ? A.findQuiz(c.quizId) : null;
    var minutes = 0, i;
    for (i = 0; i < c.lessons.length; i++) minutes += c.lessons[i].minutes;

    var html = '<section class="section">';
    html += '<p><a href="#/courses">→ كل الكورسات</a></p>';
    html += '<h1>' + esc(c.title) + '</h1>';
    html += '<p class="muted">' + esc(c.desc) + '</p>';
    html += '<div class="course-meta" style="margin-bottom:14px"><span>' + c.lessons.length + ' درس</span><span>' + A.fmtMinutes(minutes) + '</span>' + (quiz ? '<span>اختبار: ' + esc(quiz.title) + '</span>' : '') + '</div>';

    if (s) {
      html += '<div class="card tight" style="margin-bottom:16px"><div class="between" style="margin-bottom:8px">' +
        '<span style="font-size:.9rem;font-weight:700">تقدمك: ' + prog.done + ' من ' + prog.total + ' درس</span>' +
        '<span class="chip ' + A.statusClass(A.statusOf(s)) + '">' + esc(A.statusLabel(A.statusOf(s))) + '</span></div>' +
        '<div class="bar"><i style="width:' + prog.pct + '%"></i></div></div>';
    } else {
      html += '<div class="note" style="margin-bottom:16px">سجّل حسابك عشان تحفظ تقدمك، وتشترك لو عايز تفتح الدروس المقفولة. <a href="#/signup">إنشاء حساب</a></div>';
    }

    html += '<h2 style="margin-top:22px">الدروس</h2>';
    for (i = 0; i < c.lessons.length; i++) {
      html += lessonRow(c, c.lessons[i], i + 1, s);
    }

    if (quiz) {
      var atts = s ? A.quizAttempts(s.id, quiz.id) : [];
      html += '<div class="card" style="margin-top:18px"><div class="between">' +
        '<div><h3 style="margin:0">' + esc(quiz.title) + '</h3><small class="muted">' + quiz.questions.length + ' أسئلة اختيار من متعدد</small></div>' +
        (atts.length ? '<span class="chip ok">أفضل نتيجة: ' + Math.max.apply(null, atts.map(function (a) { return a.score; })) + '/' + atts[0].total + '</span>' : '') +
        '</div><p style="margin:12px 0 0"><a class="btn sm primary" href="#/quiz/' + quiz.id + '">ابدأ الاختبار</a></p></div>';
    }

    if (!s || !A.hasAccess(s)) {
      html += '<div class="card note" style="margin-top:18px"><b>الدروس المقفولة محتاجة اشتراك.</b> فعّل اشتراكك من صفحة <a href="#/plans">خطط الاشتراك</a>، والمدرس بيفعّله من لوحته بعد التحويل.</div>';
    }
    html += '</section>';
    view.innerHTML = html;
    afterRender();
  }

  function lessonRow(course, l, n, s) {
    var unlocked = A.lessonUnlocked(s, l);
    var row = s ? A.progressFor(s.id, l.id) : null;
    var cls = 'lesson' + (unlocked ? '' : ' locked') + (row && row.completed ? ' done' : '');
    var html = '<div class="' + cls + '">';
    html += '<div class="num">' + (row && row.completed ? '✓' : n) + '</div>';
    html += '<div class="meta"><b>' + esc(l.title) + '</b><small>' + A.fmtMinutes(l.minutes) +
      (l.free ? ' · <span style="color:#15803d">مجاني</span>' : '') +
      (row && !row.completed && row.position ? ' · وقفت عند ' + fmtClock(row.position) : '') + '</small></div>';
    if (unlocked) {
      html += '<a href="#/lesson/' + l.id + '">' + (row && row.completed ? 'راجع' : 'شاهد') + '</a>';
    } else {
      html += '<span class="chip">🔒 مقفول</span>';
    }
    html += '</div>';
    return html;
  }

  function fmtClock(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ---------------- الدرس ---------------- */
  function viewLesson(id) {
    var f = A.findLesson(id);
    if (!f) { view.innerHTML = '<p class="note warn">الدرس غير موجود.</p>'; return; }
    var s = A.currentStudent();
    if (!A.lessonUnlocked(s, f.lesson)) {
      view.innerHTML = '<section class="section"><p><a href="#/course/' + f.course.id + '">→ رجوع للكورس</a></p>' +
        '<div class="card"><h2>الدرس ده مقفول</h2><p class="muted">الدرس «' + esc(f.lesson.title) + '» متاح لمشتركي المنصة. فعّل اشتراكك عشان تفتح كل دروس الكورس.</p>' +
        '<div class="row"><a class="btn primary" href="#/plans">خطط الاشتراك</a><a class="btn" href="#/course/' + f.course.id + '">رجوع للكورس</a></div></div></section>';
      afterRender();
      return;
    }

    var idx = 0, i;
    for (i = 0; i < f.course.lessons.length; i++) if (f.course.lessons[i].id === f.lesson.id) idx = i;
    var prev = f.course.lessons[idx - 1], next = f.course.lessons[idx + 1];
    var row = s ? A.progressFor(s.id, f.lesson.id) : null;

    var html = '<section class="section">';
    html += '<p><a href="#/course/' + f.course.id + '">→ ' + esc(f.course.title) + '</a></p>';
    html += '<h1>' + esc(f.lesson.title) + '</h1>';
    html += '<p class="muted">الدرس ' + (idx + 1) + ' من ' + f.course.lessons.length + ' · ' + A.fmtMinutes(f.lesson.minutes) + '</p>';
    html += '<div class="player-wrap"><video id="player" controls playsinline preload="metadata" poster="poster.svg"><source src="demo.mp4" type="video/mp4"></video>' +
      '<div class="player-meta"><span>فيديو تجريبي قصير — مكان فيديو الدرس الحقيقي</span><span id="posLabel">' + (row && row.position ? 'وقفت عند ' + fmtClock(row.position) : 'لم يبدأ') + '</span></div></div>';

    if (s) {
      html += '<div class="row" style="margin-top:14px">';
      html += '<button class="btn primary" id="btnDone">' + (row && row.completed ? 'تم إنهاء الدرس ✓' : 'علّم الدرس كمكتمل') + '</button>';
      html += '<span class="chip" id="doneChip">' + (row && row.completed ? 'مكتمل' : 'قيد المشاهدة') + '</span>';
      html += '</div>';
    } else {
      html += '<div class="note" style="margin-top:14px">سجّل حسابك عشان المنصة تحفظ مكانك في الدرس. <a href="#/signup">إنشاء حساب</a></div>';
    }

    html += '<div class="row" style="margin-top:18px;justify-content:space-between">';
    html += prev ? '<a class="btn sm" href="#/lesson/' + prev.id + '">→ الدرس السابق</a>' : '<span></span>';
    html += next ? '<a class="btn sm primary" href="#/lesson/' + next.id + '">الدرس التالي ←</a>' : '<a class="btn sm primary" href="#/course/' + f.course.id + '">كل الدروس</a>';
    html += '</div></section>';
    view.innerHTML = html;

    var v = document.getElementById('player');
    var lastSave = 0;
    v.addEventListener('loadedmetadata', function () {
      if (row && row.position && row.position < (v.duration || 0) - 2) v.currentTime = row.position;
    });
    v.addEventListener('timeupdate', function () {
      document.getElementById('posLabel').textContent = 'تشغيل: ' + fmtClock(v.currentTime);
      if (s && Date.now() - lastSave > 4000) {
        lastSave = Date.now();
        A.setPosition(s.id, f.lesson.id, v.currentTime);
      }
    });
    v.addEventListener('ended', function () {
      if (s) {
        A.completeLesson(s.id, f.lesson.id);
        document.getElementById('doneChip').textContent = 'مكتمل';
        document.getElementById('btnDone').textContent = 'تم إنهاء الدرس ✓';
      }
    });
    if (s) {
      document.getElementById('btnDone').addEventListener('click', function () {
        A.completeLesson(s.id, f.lesson.id);
        document.getElementById('doneChip').textContent = 'مكتمل';
        this.textContent = 'تم إنهاء الدرس ✓';
      });
    }
    afterRender();
  }

  /* ---------------- الاختبار ---------------- */
  function viewQuiz(id) {
    var q = A.findQuiz(id);
    if (!q) { view.innerHTML = '<p class="note warn">الاختبار غير موجود.</p>'; return; }
    var s = A.currentStudent();
    var course = A.findCourse(q.courseId);

    if (!s) {
      view.innerHTML = '<section class="section"><h1>' + esc(q.title) + '</h1><div class="note">الاختبار متاح بعد تسجيل الدخول والاشتراك. <a href="#/login">دخول</a> · <a href="#/signup">حساب جديد</a></div></section>';
      afterRender(); return;
    }
    if (!A.hasAccess(s)) {
      view.innerHTML = '<section class="section"><h1>' + esc(q.title) + '</h1><div class="card note"><b>الاختبار متاح للمشتركين.</b> فعّل اشتراكك عشان تختبر وتشوف نتيجتك. <a href="#/plans">خطط الاشتراك</a></div></section>';
      afterRender(); return;
    }

    var attempts = A.quizAttempts(s.id, q.id);
    var html = '<section class="section">';
    html += '<p><a href="#/course/' + (course ? course.id : '') + '">→ ' + (course ? esc(course.title) : 'الكورسات') + '</a></p>';
    html += '<h1>' + esc(q.title) + '</h1>';
    if (attempts.length) {
      html += '<p class="muted">آخر نتيجة: ' + attempts[0].score + ' من ' + attempts[0].total + ' (' + A.fmtAgo(attempts[0].at) + ')</p>';
    }
    html += '<form id="quizForm">';
    for (var i = 0; i < q.questions.length; i++) {
      var qq = q.questions[i];
      html += '<div class="q" data-q="' + i + '"><b>' + (i + 1) + '. ' + esc(qq.q) + '</b>';
      for (var j = 0; j < qq.options.length; j++) {
        html += '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '" /> <span>' + esc(qq.options[j]) + '</span></label>';
      }
      html += '</div>';
    }
    html += '<button class="btn primary" type="submit">سلّم الاختبار</button>';
    html += '</form>';
    html += '<div id="quizResult" style="margin-top:18px"></div>';
    html += '</section>';
    view.innerHTML = html;

    document.getElementById('quizForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var answers = [], unanswered = 0;
      for (var i = 0; i < q.questions.length; i++) {
        var sel = document.querySelector('input[name="q' + i + '"]:checked');
        if (!sel) { unanswered++; answers.push(-1); } else answers.push(parseInt(sel.value, 10));
      }
      if (unanswered) { alert('جاوب على كل الأسئلة الأول (' + unanswered + ' سؤال فاضي)'); return; }
      var att = A.submitQuiz(s.id, q.id, answers);
      for (var k = 0; k < q.questions.length; k++) {
        var box = document.querySelector('.q[data-q="' + k + '"]');
        var opts = box.querySelectorAll('.opt');
        opts[q.questions[k].answer].classList.add('correct');
        if (answers[k] !== q.questions[k].answer) opts[answers[k]].classList.add('wrong');
        Array.prototype.forEach.call(box.querySelectorAll('input'), function (inp) { inp.disabled = true; });
      }
      document.querySelector('#quizForm button').disabled = true;
      document.getElementById('quizResult').innerHTML =
        '<div class="card"><h3>نتيجتك: ' + att.score + ' من ' + att.total + '</h3><p class="muted">' +
        (att.score === att.total ? 'ممتاز، كل الإجابات صح.' : 'راجع الإجابات الصح بالأخضر وحاول تاني.') +
        '</p><div class="row"><a class="btn sm" href="#/account">حسابي</a><a class="btn sm primary" href="#/quiz/' + q.id + '">إعادة الاختبار</a></div></div>';
      document.getElementById('quizResult').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    afterRender();
  }

  /* ---------------- خطط الاشتراك ---------------- */
  function viewPlans() {
    var t = A.teacher(), plans = A.plans(), s = A.currentStudent();
    var html = '<section class="section"><h1>خطط الاشتراك</h1>';
    html += '<p class="muted">الاشتراك بيفتح كل الدروس المقفولة في كل الكورسات + الاختبارات. التفعيل يدوي: بتحوّل، وبتبعت بيانات التحويل، والمدرس بيفعّل خلال دقايق.</p>';
    if (s) html += '<div class="card tight" style="margin-bottom:16px"><div class="between"><span>حالتك الحالية</span>' + chipFor(s) +
      (A.statusOf(s) === 'active' ? '<span class="muted" style="font-size:.85rem">ينتهي ' + A.fmtDate(s.expiresAt) + '</span>' : '') + '</div></div>';

    html += '<div class="grid three">' + plans.map(planCard).join('') + '</div>';

    html += '<div class="card" style="margin-top:20px"><h3>طرق الدفع والتفعيل</h3>';
    html += '<div class="grid two" style="margin-top:10px">';
    html += '<div><b>فودافون كاش</b><p class="muted" style="margin:4px 0">' + esc(t.vodafone) + ' <span class="chip gold">رقم تجريبي</span></p></div>';
    html += '<div><b>إنستاباي</b><p class="muted" style="margin:4px 0">' + esc(t.instapay) + ' <span class="chip gold">تجريبي</span></p></div>';
    html += '</div>';
    html += '<ol class="muted" style="margin:12px 0 0;padding-inline-start:20px;font-size:.92rem">' +
      '<li>اختار الخطة واضغط «اشترك في الخطة دي».</li>' +
      '<li>حوّل المبلغ على فودافون كاش أو إنستاباي.</li>' +
      '<li>اكتب اسمك ورقم عملية التحويل في الفورم.</li>' +
      '<li>المدرس بيفعّل اشتراكك من لوحة التحكم، والدروس تفتح على طول.</li>' +
      '</ol></div>';
    html += '</section>';
    view.innerHTML = html;
    afterRender();
  }

  /* ---------------- الدفع (طلب تفعيل) ---------------- */
  function viewPay(planId) {
    var plan = A.planById(planId);
    var s = A.currentStudent();
    if (!plan) { view.innerHTML = '<p class="note warn">الخطة غير موجودة.</p>'; return; }
    if (!s) {
      location.hash = '#/login?next=pay/' + planId;
      return;
    }
    var t = A.teacher();
    var st = A.statusOf(s);
    if (st === 'active') {
      view.innerHTML = '<section class="section"><h1>اشتراكك شغّال</h1><div class="card"><p>اشتراكك الحالي: <b>' + esc((A.planById(s.planId) || {}).name || '') + '</b> وينتهي ' + A.fmtDate(s.expiresAt) + '.</p><a class="btn primary" href="#/account">حسابي</a></div></section>';
      afterRender(); return;
    }
    if (st === 'pending') {
      view.innerHTML = '<section class="section"><h1>طلبك بانتظار التفعيل</h1><div class="card note">استلمنا طلبك، والمدرس هيفعّله بعد مراجعة التحويل. تقدر تتابع الحالة من <a href="#/account">حسابك</a>.</div></section>';
      afterRender(); return;
    }

    var html = '<section class="section"><h1>اشتراك: ' + esc(plan.name) + '</h1>';
    html += '<div class="card" style="max-width:520px">';
    html += DEMO_ALERT;
    html += '<div class="between" style="margin-bottom:12px"><span>المبلغ المطلوب</span><b style="font-size:1.3rem;color:#0b4f60">' + plan.price + ' ج.م</b></div>';
    html += '<div class="note" style="margin-bottom:14px">حوّل على: <b>فودافون كاش ' + esc(t.vodafone) + '</b> أو <b>إنستاباي ' + esc(t.instapay) + '</b> — أرقام تجريبية للنموذج.</div>';
    html += '<form id="payForm">';
    html += '<div class="field"><label>الاسم اللي حوّلت منه</label><input id="senderName" value="' + esc(s.name) + '" required /></div>';
    html += '<div class="field"><label>طريقة التحويل</label><select id="method"><option>فودافون كاش</option><option>إنستاباي</option><option>تحويل بنكي</option></select></div>';
    html += '<div class="field"><label>رقم عملية التحويل</label><input id="ref" placeholder="مثال: TRX-1234" required /><div class="hint">الرقم اللي بيظهر في رسالة التحويل.</div></div>';
    html += ackBox();
    html += '<button class="btn primary block" type="submit" id="payBtn">أرسل طلب التفعيل</button>';
    html += '</form></div></section>';
    view.innerHTML = html;

    wireAck('payBtn');
    document.getElementById('payForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!ackChecked()) return;
      var res = A.requestPlan(s.id, plan.id, document.getElementById('senderName').value, document.getElementById('ref').value, document.getElementById('method').value);
      if (res.error) { alert(res.error); return; }
      view.innerHTML = '<section class="section"><h1>تم إرسال الطلب</h1><div class="card note">' +
        '<p><b>طلبك وصل للمدرس.</b> هيفعّل الاشتراك بعد مراجعة التحويل، وبعدها كل الدروس المقفولة تفتح على طول.</p>' +
        '<p class="muted">رقم العملية: ' + esc(res.request.ref) + ' · الخطة: ' + esc(plan.name) + ' · المبلغ: ' + plan.price + ' ج.م</p>' +
        '<div class="row"><a class="btn primary" href="#/account">حسابي</a><a class="btn" href="#/courses">الكورسات</a></div></div></section>';
      afterRender();
    });
    afterRender();
  }

  /* ---------------- دخول / تسجيل ---------------- */
  function viewLogin(next) {
    var html = '<section class="section"><div class="form-narrow" style="margin:0 auto">';
    html += '<h1>تسجيل الدخول</h1>';
    html += '<div class="card"><form id="loginForm">';
    html += '<div class="field"><label>رقم الموبايل</label><input id="phone" inputmode="numeric" placeholder="01xxxxxxxxx" required /></div>';
    html += '<div class="field"><label>كلمة المرور</label><input id="password" type="password" required /></div>';
    html += '<button class="btn primary block" type="submit">دخول</button>';
    html += '</form><p class="muted" style="margin:14px 0 0;font-size:.88rem">معندكش حساب؟ <a href="#/signup">سجّل دلوقتي</a></p></div>';
    html += '<div class="note" style="margin-top:14px;font-size:.85rem">حساب طالب تجريبي: <b>01000000001</b> / <b>123456</b></div>';
    html += '</div></section>';
    view.innerHTML = html;
    document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var res = A.loginStudent(document.getElementById('phone').value, document.getElementById('password').value);
      if (res.error) { alert(res.error); return; }
      location.hash = next ? '#/' + next : '#/account';
    });
    afterRender();
  }

  function viewSignup() {
    var html = '<section class="section"><div class="form-narrow" style="margin:0 auto">';
    html += '<h1>إنشاء حساب</h1>';
    html += '<div class="card">' + DEMO_ALERT + '<form id="signupForm">';
    html += '<div class="field"><label>الاسم بالكامل</label><input id="name" required /></div>';
    html += '<div class="field"><label>رقم الموبايل</label><input id="phone" inputmode="numeric" placeholder="01xxxxxxxxx" required /><div class="hint">هو ده اللي بتدخل بيه، والمدرس بيستخدمه في المتابعة.</div></div>';
    html += '<div class="field"><label>كلمة المرور</label><input id="password" type="password" minlength="6" required /></div>';
    html += '<div class="field"><label>الصف</label><select id="grade"><option>الثالث الثانوي</option><option>الثاني الثانوي</option><option>الأول الثانوي</option></select></div>';
    html += ackBox();
    html += '<button class="btn primary block" type="submit" id="signupBtn">سجّل وابدأ</button>';
    html += '</form><p class="muted" style="margin:14px 0 0;font-size:.88rem">عندك حساب؟ <a href="#/login">دخول</a></p></div>';
    html += '</div></section>';
    view.innerHTML = html;
    wireAck('signupBtn');
    document.getElementById('signupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!ackChecked()) return;
      var res = A.signup({
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        password: document.getElementById('password').value,
        grade: document.getElementById('grade').value
      });
      if (res.error) { alert(res.error); return; }
      location.hash = '#/account';
    });
    afterRender();
  }

  /* ---------------- حساب الطالب ---------------- */
  function viewAccount() {
    var s = A.currentStudent();
    if (!s) {
      view.innerHTML = '<section class="section"><h1>حسابي</h1><div class="card"><p>محتاج تسجل دخول الأول.</p><div class="row"><a class="btn primary" href="#/login">دخول</a><a class="btn" href="#/signup">حساب جديد</a></div></div></section>';
      afterRender(); return;
    }
    var st = A.statusOf(s);
    var plan = s.planId ? A.planById(s.planId) : null;
    var last = A.lastLessonOf(s.id);
    var attempts = A.quizAttempts(s.id);
    var courses = A.courses();

    var html = '<section class="section"><h1>أهلاً ' + esc(s.name.split(' ')[0]) + '</h1>';

    html += '<div class="card" style="margin-bottom:16px"><div class="between"><div><b>حالة الاشتراك</b><p class="muted" style="margin:4px 0 0;font-size:.9rem">' +
      (plan ? esc(plan.name) + (s.expiresAt ? ' · ينتهي ' + A.fmtDate(s.expiresAt) : '') : 'مفيش اشتراك مفعّل') + '</p></div>' + chipFor(s) + '</div>';
    if (st !== 'active') {
      html += '<p style="margin:12px 0 0"><a class="btn sm primary" href="#/plans">' + (st === 'pending' ? 'طلبك بانتظار التفعيل — شوف الخطط' : 'اشترك دلوقتي') + '</a></p>';
    }
    html += '</div>';

    if (last) {
      html += '<div class="card" style="margin-bottom:16px"><b>كمّل من حيث وقفت</b>' +
        '<p class="muted" style="margin:6px 0 10px;font-size:.9rem">' + esc(last.course.title) + ' · ' + esc(last.lesson.title) + ' · ' + fmtClock(last.position) + '</p>' +
        '<a class="btn sm primary" href="#/lesson/' + last.lesson.id + '">كمّل الدرس</a></div>';
    }

    html += '<h2>تقدمك في الكورسات</h2>';
    html += '<div class="grid two">';
    for (var i = 0; i < courses.length; i++) {
      var p = A.courseProgress(s.id, courses[i]);
      html += '<div class="card tight"><div class="between" style="margin-bottom:8px"><b style="font-size:.95rem">' + esc(courses[i].title) + '</b><span class="muted" style="font-size:.8rem">' + p.done + '/' + p.total + '</span></div>' +
        '<div class="bar"><i style="width:' + p.pct + '%"></i></div>' +
        '<p style="margin:10px 0 0"><a class="btn sm" href="#/course/' + courses[i].id + '">فتح الكورس</a></p></div>';
    }
    html += '</div>';

    html += '<h2 style="margin-top:26px">نتائج الاختبارات</h2>';
    if (!attempts.length) {
      html += '<p class="muted">لسه مبعتش أي اختبار.</p>';
    } else {
      html += '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الاختبار</th><th>النتيجة</th><th>التاريخ</th></tr></thead><tbody>';
      for (var k = 0; k < attempts.length; k++) {
        var qz = A.findQuiz(attempts[k].quizId);
        html += '<tr><td>' + esc(qz ? qz.title : '—') + '</td><td><b>' + attempts[k].score + '/' + attempts[k].total + '</b></td><td class="muted">' + A.fmtDate(attempts[k].at) + '</td></tr>';
      }
      html += '</tbody></table></div>';
    }

    html += '<div class="row" style="margin-top:22px"><a class="btn" href="#/courses">الكورسات</a><button class="btn danger" id="btnLogout">خروج</button></div>';
    html += '</section>';
    view.innerHTML = html;
    document.getElementById('btnLogout').addEventListener('click', function () {
      A.logout(); location.hash = '#/'; render();
    });
    afterRender();
  }

  /* ---------------- عن المدرس ---------------- */
  function viewAbout() {
    var t = A.teacher();
    var html = '<section class="section"><h1>عن المدرس</h1><div class="grid two">';
    html += '<div class="card"><div class="row" style="gap:16px"><div style="width:80px">' + avatarSvg(t.name) + '</div>' +
      '<div><h2 style="margin:0">' + esc(t.name) + '</h2><p class="muted" style="margin:4px 0 0">' + esc(t.subject) + ' · ' + esc(t.grade) + '</p></div></div>' +
      '<p style="margin-top:14px">' + esc(t.bio) + '</p>' +
      '<p class="muted" style="font-size:.88rem">للتواصل: ' + esc(t.phone) + ' (رقم تجريبي) · واتساب ' + esc(t.whatsapp) + '</p></div>';
    html += '<div class="card"><h3>ليه تشترك؟</h3><ul class="muted" style="padding-inline-start:18px;font-size:.92rem">' +
      '<li>كل درس مسجل بجودة تقدر ترجع له في أي وقت.</li>' +
      '<li>المنصة بتحفظ مكانك في كل درس، فمش هتبدأ من الأول.</li>' +
      '<li>اختبار بعد كل كورس ونتيجة بتظهر للمدرس.</li>' +
      '<li>المدرس بيشوف مين داخل وواقف فين، ويتابع معاك.</li></ul>' +
      '<a class="btn primary" href="#/plans">شوف خطط الاشتراك</a></div>';
    html += '</div></section>';
    view.innerHTML = html;
    afterRender();
  }

  function notFound() {
    view.innerHTML = '<section class="section"><h1>الصفحة غير موجودة</h1><p><a href="#/">الرئيسية</a></p></section>';
    afterRender();
  }

  /* ---------------- الراوتر ---------------- */
  var current = { name: '' };

  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var qs = '';
    var qi = h.indexOf('?');
    if (qi >= 0) { qs = h.slice(qi + 1); h = h.slice(0, qi); }
    var parts = h.split('/').filter(Boolean);
    var params = {};
    qs.split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
    });
    return { parts: parts, params: params };
  }

  function render() {
    var r = parseHash(), parts = r.parts;
    var s = A.currentStudent();
    window.scrollTo(0, 0);

    if (!parts.length) { current.name = 'home'; viewHome(); }
    else if (parts[0] === 'courses') { current.name = 'courses'; viewCourses(); }
    else if (parts[0] === 'course') { current.name = 'course'; viewCourse(parts[1]); }
    else if (parts[0] === 'lesson') { current.name = 'lesson'; viewLesson(parts[1]); }
    else if (parts[0] === 'quiz') { current.name = 'quiz'; viewQuiz(parts[1]); }
    else if (parts[0] === 'plans') { current.name = 'plans'; viewPlans(); }
    else if (parts[0] === 'pay') { current.name = 'pay'; viewPay(parts[1]); }
    else if (parts[0] === 'login') { current.name = 'login'; viewLogin(r.params.next); }
    else if (parts[0] === 'signup') { current.name = 'signup'; viewSignup(); }
    else if (parts[0] === 'account') { current.name = 'account'; viewAccount(); }
    else if (parts[0] === 'about') { current.name = 'about'; viewAbout(); }
    else { notFound(); }
  }

  function afterRender() {
    var s = A.currentStudent();
    // قائمة الحساب
    var navAccount = document.getElementById('navAccount');
    if (navAccount) navAccount.textContent = s ? 'حسابي' : 'دخول';
    // الشريط السفلي
    if (tabbar) {
      tabbar.hidden = !s;
      $$('#tabbar a').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-tab') === current.name);
      });
    }
    $$('.nav a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var key = href.replace('#/', '');
      a.classList.toggle('active', key === current.name || (current.name === 'course' && key === 'courses'));
    });
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('storage', function (e) {
    if (e && e.key === 'montada_sharif_db_v1') { A.reload(); render(); }
  });

  function safeRender() {
    var el = document.activeElement;
    if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    render();
  }

  view.innerHTML = '<section class="section"><div class="card note">جاري تحميل المنصة…</div></section>';
  A.init(safeRender);
})();
