(function () {
  "use strict";

  const I18N = {
    en: {
      subtitle: "Exam Practice & Q&A Study",
      tabPractice: "Practice",
      tabQA: "Q&A Study",
      errorTitle: "Question data not loaded",
      errorDesc: "Could not find window.SAP01_DATA from data/questions-bundle.js.",

      setupHeading: "Practice Setup",
      setupSubheading: "Choose question order and practice settings before starting.",
      statTotal: "Total Questions",
      statSingle: "Single Choice",
      statMultiple: "Multi-Select",
      statSections: "Sections",
      labelOrderMode: "Question Order",
      orderOriginalTitle: "Original Order",
      orderOriginalDesc: "Questions appear sequentially from first to last.",
      orderShuffleTitle: "Shuffle (Random)",
      orderShuffleDesc: "Questions are randomized for realistic exam practice.",
      labelFeedbackMode: "Feedback Mode",
      feedbackInstantTitle: "Instant Feedback",
      feedbackInstantDesc: "Check answers and view explanations immediately on each question.",
      feedbackEndTitle: "Check at End",
      feedbackEndDesc: "Exam simulation; scores and explanations are revealed upon finishing.",
      labelScope: "Question Count",
      optScopeAll: "All Questions",
      optScope20: "20 Questions",
      optScope40: "40 Questions",
      optScope60: "60 Questions",
      optScopeCustom: "Custom Count",
      optScopeRange: "Number Range",
      labelCustomCount: "Number of Questions",
      labelRange: "Question Number Range",
      labelSectionFilter: "Section / Topic",
      allSections: "All Sections",
      btnStartQuiz: "Start Practice",

      quizProgress: (cur, total) => `Question ${cur} / ${total}`,
      origNum: (n) => `Original #${n}`,
      orderBadgeOriginal: "Original Order",
      orderBadgeShuffle: "Shuffled",
      answeredSummary: (done, total) => `${done}/${total} answered`,
      btnBackSetup: "Setup",
      btnFinishTop: "Finish",
      typeSingle: "Single Choice (Pick 1)",
      typeMultiple: (n) => `Multi-Select (Pick ${n})`,
      btnFlag: "Flag",
      btnFlagged: "Flagged",
      btnPrev: "Previous",
      btnNext: "Next",
      btnFinishLast: "Finish & Review",
      btnCheck: "Check Answer",
      btnChecked: "Checked",

      feedbackCorrect: "Correct!",
      feedbackWrong: "Incorrect",
      correctAnswerLabel: (keys) => `Correct Answer: ${keys}`,
      explanationHeading: "Explanation",
      noExplanation: "No explanation provided for this question.",

      navHeading: "Question Navigator",
      navFilterAll: "All",
      navFilterUnanswered: "Unanswered",
      navFilterFlagged: "Flagged",
      legendCurrent: "Current",
      legendAnswered: "Answered",
      legendCorrect: "Correct",
      legendWrong: "Wrong",
      legendFlagged: "Flagged",
      btnFinishSidebar: "Finish & Review Score",
      confirmLeave: "Leave the current practice session and return to setup?",
      confirmFinishUnanswered: (n) => `You still have ${n} unanswered question(s). Finish and view your score?`,

      scoreLabel: "Score",
      reviewHeading: "Practice Results",
      reviewSubheading: (modeLabel, total) => `${modeLabel} \u2022 ${total} questions completed`,
      metricCorrect: "Correct",
      metricWrong: "Wrong",
      metricUnanswered: "Unanswered",
      btnRetryWrong: (n) => `Retry Incorrect (${n})`,
      btnNewSession: "New Practice Session",
      reviewListHeading: "Answer Breakdown",
      revFilterAll: "All",
      revFilterWrong: "Wrong",
      revFilterCorrect: "Correct",
      revFilterFlagged: "Flagged",
      badgeCorrect: "Correct",
      badgeWrong: "Wrong",
      badgeUnanswered: "Unanswered",
      yourAnswer: "Your Answer",
      correctTag: "Correct",
      yourPickTag: "Your Pick",
      noneSelected: "None",

      qaHeading: "Q&A Study Bank",
      qaCountLabel: (shown, total) => `Showing ${shown} of ${total} questions`,
      btnHideAnswers: "Hide Answers",
      btnShowAnswers: "Show Answers",
      btnRevealOne: "Show Answer",
      btnHideOne: "Hide Answer",
      qaSearchPlaceholder: "Search questions, options, explanations, or #number...",
      qaTypeAll: "All Types",
      qaTypeSingle: "Single Choice",
      qaTypeMultiple: "Multi-Select",
      qaEmptyText: "No questions match your current filter."
    },
    id: {
      subtitle: "Latihan Soal & Bank Jawaban",
      tabPractice: "Latihan",
      tabQA: "Bank Soal & Jawaban",
      errorTitle: "Data soal belum tersedia",
      errorDesc: "Tidak menemukan window.SAP01_DATA dari file data/questions-bundle.js.",

      setupHeading: "Pengaturan Latihan",
      setupSubheading: "Pilih urutan soal dan mode latihan sebelum memulai.",
      statTotal: "Total Soal",
      statSingle: "Pilihan Tunggal",
      statMultiple: "Pilihan Ganda",
      statSections: "Topik",
      labelOrderMode: "Urutan Soal",
      orderOriginalTitle: "Sesuai Urutan Asli",
      orderOriginalDesc: "Soal ditampilkan berurutan dari nomor awal hingga akhir.",
      orderShuffleTitle: "Acak (Shuffle)",
      orderShuffleDesc: "Urutan soal diacak secara random untuk simulasi ujian.",
      labelFeedbackMode: "Mode Koreksi",
      feedbackInstantTitle: "Koreksi Langsung",
      feedbackInstantDesc: "Bisa cek jawaban benar/salah & pembahasan di setiap soal.",
      feedbackEndTitle: "Koreksi di Akhir",
      feedbackEndDesc: "Mode simulasi ujian; hasil dan pembahasan tampil setelah selesai.",
      labelScope: "Jumlah Soal",
      optScopeAll: "Semua Soal",
      optScope20: "20 Soal",
      optScope40: "40 Soal",
      optScope60: "60 Soal",
      optScopeCustom: "Jumlah Kustom",
      optScopeRange: "Rentang Nomor",
      labelCustomCount: "Masukkan Jumlah Soal",
      labelRange: "Rentang Nomor Soal",
      labelSectionFilter: "Topik / Bagian",
      allSections: "Semua Topik",
      btnStartQuiz: "Mulai Latihan",

      quizProgress: (cur, total) => `Soal ${cur} / ${total}`,
      origNum: (n) => `No. Asli #${n}`,
      orderBadgeOriginal: "Urutan Asli",
      orderBadgeShuffle: "Acak",
      answeredSummary: (done, total) => `${done}/${total} dijawab`,
      btnBackSetup: "Pengaturan",
      btnFinishTop: "Selesai",
      typeSingle: "Pilihan Tunggal (Pilih 1)",
      typeMultiple: (n) => `Pilihan Ganda (Pilih ${n})`,
      btnFlag: "Tandai",
      btnFlagged: "Ditandai",
      btnPrev: "Sebelumnya",
      btnNext: "Selanjutnya",
      btnFinishLast: "Selesai & Lihat Skor",
      btnCheck: "Periksa Jawaban",
      btnChecked: "Sudah Dicek",

      feedbackCorrect: "Benar!",
      feedbackWrong: "Kurang Tepat",
      correctAnswerLabel: (keys) => `Jawaban Benar: ${keys}`,
      explanationHeading: "Pembahasan",
      noExplanation: "Tidak ada pembahasan untuk soal ini.",

      navHeading: "Navigasi Soal",
      navFilterAll: "Semua",
      navFilterUnanswered: "Belum",
      navFilterFlagged: "Ditandai",
      legendCurrent: "Aktif",
      legendAnswered: "Dijawab",
      legendCorrect: "Benar",
      legendWrong: "Salah",
      legendFlagged: "Ditandai",
      btnFinishSidebar: "Selesai & Lihat Skor",
      confirmLeave: "Keluar dari sesi latihan saat ini dan kembali ke pengaturan?",
      confirmFinishUnanswered: (n) => `Masih ada ${n} soal yang belum dijawab. Selesaikan dan lihat skor?`,

      scoreLabel: "Skor",
      reviewHeading: "Hasil Latihan",
      reviewSubheading: (modeLabel, total) => `${modeLabel} \u2022 ${total} soal diselesaikan`,
      metricCorrect: "Benar",
      metricWrong: "Salah",
      metricUnanswered: "Kosong",
      btnRetryWrong: (n) => `Ulangi Soal Salah (${n})`,
      btnNewSession: "Mulai Sesi Baru",
      reviewListHeading: "Pembahasan Jawaban",
      revFilterAll: "Semua",
      revFilterWrong: "Salah",
      revFilterCorrect: "Benar",
      revFilterFlagged: "Ditandai",
      badgeCorrect: "Benar",
      badgeWrong: "Salah",
      badgeUnanswered: "Kosong",
      yourAnswer: "Jawaban Anda",
      correctTag: "Benar",
      yourPickTag: "Pilihan Anda",
      noneSelected: "Tidak dijawab",

      qaHeading: "Bank Soal & Jawaban",
      qaCountLabel: (shown, total) => `Menampilkan ${shown} dari ${total} soal`,
      btnHideAnswers: "Sembunyikan Jawaban",
      btnShowAnswers: "Tampilkan Jawaban",
      btnRevealOne: "Lihat Jawaban",
      btnHideOne: "Sembunyikan",
      qaSearchPlaceholder: "Cari soal, opsi, pembahasan, atau #nomor...",
      qaTypeAll: "Semua Tipe",
      qaTypeSingle: "Pilihan Tunggal",
      qaTypeMultiple: "Pilihan Ganda",
      qaEmptyText: "Tidak ada soal yang cocok dengan pencarian Anda."
    }
  };

  function loadStoredLang() {
    try {
      const saved = localStorage.getItem("sap01_lang");
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {
      // Ignore storage access errors under restricted file:// contexts
    }
    return "id";
  }

  function saveStoredLang(lang) {
    try {
      localStorage.setItem("sap01_lang", lang);
    } catch (_) {
      // Ignore
    }
  }

  const state = {
    lang: loadStoredLang(), // "en" | "id"
    activeTab: "practice",  // "practice" | "qa"
    data: null,
    questionMap: new Map(),
    sections: [],

    setup: {
      orderMode: "original",    // "original" | "shuffle"
      feedbackMode: "instant",  // "instant" | "end"
      scope: "all",             // "all" | "20" | "40" | "60" | "custom" | "range"
      customCount: 20,
      rangeStart: 1,
      rangeEnd: 20,
      section: "all"
    },

    quiz: {
      phase: "setup",           // "setup" | "active" | "review"
      order: [],                // array of question IDs in active session order
      orderMode: "original",
      feedbackMode: "instant",
      currentIndex: 0,
      selections: {},           // { [qId]: string[] }
      checked: {},              // { [qId]: boolean }
      flagged: {},              // { [qId]: boolean }
      navFilter: "all",         // "all" | "unanswered" | "flagged"
      reviewFilter: "all"       // "all" | "wrong" | "correct" | "flagged"
    },

    qa: {
      search: "",
      typeFilter: "all",
      sectionFilter: "all",
      hideAnswers: false,
      revealedIds: {}           // { [qId]: boolean } used when hideAnswers === true
    }
  };

  // Helper: get localized content for a question
  function getLocalized(q, lang) {
    const primary = lang === "id" ? q.id_lang : q.en;
    const fallback = lang === "id" ? q.en : q.id_lang;
    const src = primary || fallback || {};
    const fb = fallback || {};
    return {
      section: (src.section !== undefined && src.section !== null ? src.section : fb.section) || "",
      question: (src.question && src.question.trim() ? src.question : fb.question) || "",
      options: (Array.isArray(src.options) && src.options.length ? src.options : fb.options) || [],
      explanation: (src.explanation !== undefined && src.explanation !== null ? src.explanation : fb.explanation) || ""
    };
  }

  function isMultiple(q) {
    return q.type === "multiple" || (Array.isArray(q.answers) && q.answers.length > 1);
  }

  function normalizeAnswers(arr) {
    return (Array.isArray(arr) ? arr : [])
      .map((k) => String(k).trim().toUpperCase())
      .filter(Boolean)
      .sort();
  }

  function isSelectionCorrect(q, selectedKeys) {
    const expected = normalizeAnswers(q.answers);
    const actual = normalizeAnswers(selectedKeys);
    if (expected.length === 0 || expected.length !== actual.length) return false;
    return expected.every((val, idx) => val === actual[idx]);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function t() {
    return I18N[state.lang] || I18N.en;
  }

  function $(id) {
    return document.getElementById(id);
  }

  // DOM setup & initialization
  function init() {
    const raw = window.SAP01_DATA;
    if (!raw || !Array.isArray(raw.questions) || raw.questions.length === 0) {
      $("data-error-view").classList.remove("hidden");
      $("view-practice").classList.add("hidden");
      $("view-qa").classList.add("hidden");
      bindGlobalEvents();
      renderHeaderAndStaticText();
      return;
    }

    state.data = raw;
    state.questionMap.clear();
    const sectionSet = new Set();

    raw.questions.forEach((q, idx) => {
      const qId = q.id !== undefined ? q.id : idx + 1;
      q._id = qId;
      q._number = q.number !== undefined ? q.number : idx + 1;
      state.questionMap.set(qId, q);
      const secEn = (q.en && q.en.section) ? q.en.section.trim() : "";
      if (secEn) sectionSet.add(secEn);
    });

    state.sections = Array.from(sectionSet);
    state.setup.rangeEnd = Math.min(20, raw.questions.length);
    $("setup-custom-count").max = String(raw.questions.length);
    $("setup-range-start").max = String(raw.questions.length);
    $("setup-range-end").max = String(raw.questions.length);
    $("setup-range-end").value = String(raw.questions.length);
    state.setup.rangeEnd = raw.questions.length;

    bindGlobalEvents();
    bindSetupEvents();
    bindQuizEvents();
    bindReviewEvents();
    bindQAEvents();

    renderAll();
  }

  // Language switch — ZERO page reload, updates all visible UI in-place
  function setLanguage(lang) {
    if (lang !== "en" && lang !== "id") return;
    if (state.lang === lang) return;
    state.lang = lang;
    saveStoredLang(lang);
    document.documentElement.lang = lang;
    renderAll();
  }

  function setTab(tab) {
    if (tab !== "practice" && tab !== "qa") return;
    state.activeTab = tab;
    $("tab-practice").classList.toggle("active", tab === "practice");
    $("tab-qa").classList.toggle("active", tab === "qa");
    $("view-practice").classList.toggle("hidden", tab !== "practice");
    $("view-qa").classList.toggle("hidden", tab !== "qa");
    if (tab === "qa") {
      renderQA();
    }
  }

  function bindGlobalEvents() {
    $("tab-practice").addEventListener("click", () => setTab("practice"));
    $("tab-qa").addEventListener("click", () => setTab("qa"));

    $("lang-btn-en").addEventListener("click", () => setLanguage("en"));
    $("lang-btn-id").addEventListener("click", () => setLanguage("id"));

    // Image modal close
    $("modal-close").addEventListener("click", closeImageModal);
    $("modal-backdrop").addEventListener("click", closeImageModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeImageModal();
        return;
      }
      // Keyboard prev/next during active quiz
      if (
        state.activeTab === "practice" &&
        state.quiz.phase === "active" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        if (e.key === "ArrowLeft") {
          goToQuestion(state.quiz.currentIndex - 1);
        } else if (e.key === "ArrowRight") {
          goToQuestion(state.quiz.currentIndex + 1);
        }
      }
    });
  }

  function bindSetupEvents() {
    document.querySelectorAll('input[name="orderMode"]').forEach((input) => {
      input.addEventListener("change", () => {
        state.setup.orderMode = input.value;
        syncChoiceCards("orderMode", input.value);
      });
    });

    document.querySelectorAll('input[name="feedbackMode"]').forEach((input) => {
      input.addEventListener("change", () => {
        state.setup.feedbackMode = input.value;
        syncChoiceCards("feedbackMode", input.value);
      });
    });

    $("setup-scope").addEventListener("change", (e) => {
      state.setup.scope = e.target.value;
      updateSetupScopeFields();
    });

    $("setup-custom-count").addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val > 0) state.setup.customCount = val;
    });

    $("setup-range-start").addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val > 0) state.setup.rangeStart = val;
    });

    $("setup-range-end").addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val > 0) state.setup.rangeEnd = val;
    });

    $("setup-section-filter").addEventListener("change", (e) => {
      state.setup.section = e.target.value;
    });

    $("btn-start-quiz").addEventListener("click", startQuizFromSetup);
  }

  function syncChoiceCards(groupName, selectedVal) {
    document.querySelectorAll(`.choice-card[data-radio-group="${groupName}"]`).forEach((card) => {
      const inp = card.querySelector("input");
      const active = inp && inp.value === selectedVal;
      card.classList.toggle("selected", active);
      if (inp) inp.checked = active;
    });
  }

  function updateSetupScopeFields() {
    $("field-custom-count").classList.toggle("hidden", state.setup.scope !== "custom");
    $("field-range").classList.toggle("hidden", state.setup.scope !== "range");
  }

  function startQuizFromSetup() {
    if (!state.data) return;
    let pool = state.data.questions.slice();

    // Filter by section if active
    if (state.setup.section !== "all") {
      pool = pool.filter((q) => ((q.en && q.en.section) || "").trim() === state.setup.section);
    }

    // Apply range before shuffle if scope is range
    if (state.setup.scope === "range") {
      const start = Math.max(1, parseInt($("setup-range-start").value, 10) || 1);
      const end = Math.max(start, parseInt($("setup-range-end").value, 10) || pool.length);
      pool = pool.filter((q) => q._number >= start && q._number <= end);
      if (pool.length === 0) {
        pool = state.data.questions.slice();
      }
    }

    // Apply order
    if (state.setup.orderMode === "shuffle") {
      pool = shuffleArray(pool);
    }

    // Apply count limit
    if (["20", "40", "60"].includes(state.setup.scope)) {
      const limit = parseInt(state.setup.scope, 10);
      pool = pool.slice(0, Math.min(limit, pool.length));
    } else if (state.setup.scope === "custom") {
      const limit = Math.max(1, parseInt($("setup-custom-count").value, 10) || 20);
      pool = pool.slice(0, Math.min(limit, pool.length));
    }

    beginQuizSession(
      pool.map((q) => q._id),
      state.setup.orderMode,
      state.setup.feedbackMode
    );
  }

  function beginQuizSession(orderIds, orderMode, feedbackMode) {
    state.quiz = {
      phase: "active",
      order: orderIds,
      orderMode: orderMode,
      feedbackMode: feedbackMode,
      currentIndex: 0,
      selections: {},
      checked: {},
      flagged: {},
      navFilter: "all",
      reviewFilter: "all"
    };
    renderPracticePhase();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindQuizEvents() {
    $("btn-back-setup").addEventListener("click", () => {
      const answeredCount = Object.keys(state.quiz.selections).filter(
        (id) => state.quiz.selections[id] && state.quiz.selections[id].length > 0
      ).length;
      if (answeredCount > 0 && !window.confirm(t().confirmLeave)) {
        return;
      }
      state.quiz.phase = "setup";
      renderPracticePhase();
    });

    $("btn-finish-top").addEventListener("click", finishQuiz);
    $("btn-finish-sidebar").addEventListener("click", finishQuiz);

    $("btn-flag-question").addEventListener("click", () => {
      const qId = state.quiz.order[state.quiz.currentIndex];
      if (qId === undefined) return;
      state.quiz.flagged[qId] = !state.quiz.flagged[qId];
      renderActiveQuestion();
      renderNavigator();
    });

    $("btn-prev").addEventListener("click", () => goToQuestion(state.quiz.currentIndex - 1));

    $("btn-next").addEventListener("click", () => {
      if (state.quiz.currentIndex >= state.quiz.order.length - 1) {
        finishQuiz();
      } else {
        goToQuestion(state.quiz.currentIndex + 1);
      }
    });

    $("btn-check").addEventListener("click", () => {
      const qId = state.quiz.order[state.quiz.currentIndex];
      if (qId === undefined) return;
      state.quiz.checked[qId] = true;
      renderActiveQuestion();
      renderNavigator();
    });

    document.querySelectorAll("[data-nav-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quiz.navFilter = btn.getAttribute("data-nav-filter");
        document.querySelectorAll("[data-nav-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderNavigator();
      });
    });
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= state.quiz.order.length) return;
    state.quiz.currentIndex = idx;
    renderActiveQuestion();
    renderNavigator();
  }

  function finishQuiz() {
    const total = state.quiz.order.length;
    const answered = state.quiz.order.filter((id) => {
      const sel = state.quiz.selections[id];
      return Array.isArray(sel) && sel.length > 0;
    }).length;
    const unanswered = total - answered;
    if (unanswered > 0 && !window.confirm(t().confirmFinishUnanswered(unanswered))) {
      return;
    }
    state.quiz.phase = "review";
    renderPracticePhase();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindReviewEvents() {
    $("btn-new-session").addEventListener("click", () => {
      state.quiz.phase = "setup";
      renderPracticePhase();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("btn-retry-wrong").addEventListener("click", () => {
      const wrongIds = state.quiz.order.filter((qId) => {
        const q = state.questionMap.get(qId);
        return q && !isSelectionCorrect(q, state.quiz.selections[qId]);
      });
      if (wrongIds.length === 0) return;
      beginQuizSession(wrongIds, state.quiz.orderMode, state.quiz.feedbackMode);
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quiz.reviewFilter = btn.getAttribute("data-review-filter");
        document.querySelectorAll("[data-review-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderReviewList();
      });
    });
  }

  function bindQAEvents() {
    $("qa-search").addEventListener("input", (e) => {
      state.qa.search = e.target.value;
      renderQA();
    });

    $("qa-type-filter").addEventListener("change", (e) => {
      state.qa.typeFilter = e.target.value;
      renderQA();
    });

    $("qa-section-filter").addEventListener("change", (e) => {
      state.qa.sectionFilter = e.target.value;
      renderQA();
    });

    $("btn-toggle-qa-answers").addEventListener("click", () => {
      state.qa.hideAnswers = !state.qa.hideAnswers;
      state.qa.revealedIds = {};
      renderQA();
    });
  }

  // Rendering
  function renderAll() {
    renderHeaderAndStaticText();
    if (!state.data) return;
    renderSetup();
    renderPracticePhase();
    if (state.activeTab === "qa") {
      renderQA();
    }
  }

  function renderHeaderAndStaticText() {
    const s = t();
    document.documentElement.lang = state.lang;

    if (state.data && state.data.title) {
      $("app-title").textContent = state.data.title;
    }
    $("app-subtitle").textContent = s.subtitle;
    $("tab-practice").textContent = s.tabPractice;
    $("tab-qa").textContent = s.tabQA;

    $("lang-btn-en").classList.toggle("active", state.lang === "en");
    $("lang-btn-id").classList.toggle("active", state.lang === "id");

    $("error-title").textContent = s.errorTitle;
    $("error-desc").textContent = s.errorDesc;

    // Setup labels
    $("setup-heading").textContent = s.setupHeading;
    $("setup-subheading").textContent = s.setupSubheading;
    $("label-order-mode").textContent = s.labelOrderMode;
    $("order-original-title").textContent = s.orderOriginalTitle;
    $("order-original-desc").textContent = s.orderOriginalDesc;
    $("order-shuffle-title").textContent = s.orderShuffleTitle;
    $("order-shuffle-desc").textContent = s.orderShuffleDesc;
    $("label-feedback-mode").textContent = s.labelFeedbackMode;
    $("feedback-instant-title").textContent = s.feedbackInstantTitle;
    $("feedback-instant-desc").textContent = s.feedbackInstantDesc;
    $("feedback-end-title").textContent = s.feedbackEndTitle;
    $("feedback-end-desc").textContent = s.feedbackEndDesc;
    $("label-scope").textContent = s.labelScope;
    $("opt-scope-all").textContent = s.optScopeAll;
    $("opt-scope-20").textContent = s.optScope20;
    $("opt-scope-40").textContent = s.optScope40;
    $("opt-scope-60").textContent = s.optScope60;
    $("opt-scope-custom").textContent = s.optScopeCustom;
    $("opt-scope-range").textContent = s.optScopeRange;
    $("label-custom-count").textContent = s.labelCustomCount;
    $("label-range").textContent = s.labelRange;
    $("label-section-filter").textContent = s.labelSectionFilter;
    $("btn-start-quiz").textContent = s.btnStartQuiz;

    // Quiz static labels
    $("btn-back-setup").textContent = s.btnBackSetup;
    $("btn-finish-top").textContent = s.btnFinishTop;
    $("btn-prev").textContent = s.btnPrev;
    $("nav-heading").textContent = s.navHeading;
    $("nav-filter-all").textContent = s.navFilterAll;
    $("nav-filter-unanswered").textContent = s.navFilterUnanswered;
    $("nav-filter-flagged").textContent = s.navFilterFlagged;
    $("legend-current").textContent = s.legendCurrent;
    $("legend-answered").textContent = s.legendAnswered;
    $("legend-correct").textContent = s.legendCorrect;
    $("legend-wrong").textContent = s.legendWrong;
    $("legend-flagged").textContent = s.legendFlagged;
    $("btn-finish-sidebar").textContent = s.btnFinishSidebar;

    // Review static labels
    $("score-label").textContent = s.scoreLabel;
    $("review-heading").textContent = s.reviewHeading;
    $("metric-correct-lbl").textContent = s.metricCorrect;
    $("metric-wrong-lbl").textContent = s.metricWrong;
    $("metric-unanswered-lbl").textContent = s.metricUnanswered;
    $("btn-new-session").textContent = s.btnNewSession;
    $("review-list-heading").textContent = s.reviewListHeading;
    $("rev-filter-all").textContent = s.revFilterAll;
    $("rev-filter-wrong").textContent = s.revFilterWrong;
    $("rev-filter-correct").textContent = s.revFilterCorrect;
    $("rev-filter-flagged").textContent = s.revFilterFlagged;

    // Q&A static labels
    $("qa-heading").textContent = s.qaHeading;
    $("qa-search").placeholder = s.qaSearchPlaceholder;
    $("qa-type-all").textContent = s.qaTypeAll;
    $("qa-type-single").textContent = s.qaTypeSingle;
    $("qa-type-multiple").textContent = s.qaTypeMultiple;
    $("qa-empty-text").textContent = s.qaEmptyText;
  }

  function renderSetup() {
    const s = t();
    const qs = state.data.questions;
    const total = qs.length;
    const multiCount = qs.filter(isMultiple).length;
    const singleCount = total - multiCount;

    const statsEl = $("dataset-stats");
    statsEl.innerHTML = "";
    const chips = [
      `${s.statTotal}: <strong>${total}</strong>`,
      `${s.statSingle}: <strong>${singleCount}</strong>`,
      `${s.statMultiple}: <strong>${multiCount}</strong>`
    ];
    if (state.sections.length > 1) {
      chips.push(`${s.statSections}: <strong>${state.sections.length}</strong>`);
    }
    chips.forEach((html) => {
      const div = document.createElement("div");
      div.className = "stat-chip";
      div.innerHTML = html;
      statsEl.appendChild(div);
    });

    // Populate section dropdowns if > 1 section
    const hasSections = state.sections.length > 1;
    $("field-section").classList.toggle("hidden", !hasSections);
    $("qa-section-filter").classList.toggle("hidden", !hasSections);

    if (hasSections) {
      populateSectionSelect($("setup-section-filter"), state.setup.section);
      populateSectionSelect($("qa-section-filter"), state.qa.sectionFilter);
    }

    syncChoiceCards("orderMode", state.setup.orderMode);
    syncChoiceCards("feedbackMode", state.setup.feedbackMode);
    updateSetupScopeFields();
  }

  function populateSectionSelect(selectEl, currentValue) {
    const s = t();
    selectEl.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = s.allSections;
    selectEl.appendChild(allOpt);

    state.sections.forEach((secEn) => {
      const opt = document.createElement("option");
      opt.value = secEn;
      // Find localized section label if available
      const sample = state.data.questions.find((q) => ((q.en && q.en.section) || "").trim() === secEn);
      const loc = sample ? getLocalized(sample, state.lang).section : secEn;
      opt.textContent = loc || secEn;
      selectEl.appendChild(opt);
    });

    selectEl.value = currentValue;
  }

  function renderPracticePhase() {
    $("practice-setup").classList.toggle("hidden", state.quiz.phase !== "setup");
    $("practice-quiz").classList.toggle("hidden", state.quiz.phase !== "active");
    $("practice-review").classList.toggle("hidden", state.quiz.phase !== "review");

    if (state.quiz.phase === "active") {
      renderActiveQuestion();
      renderNavigator();
    } else if (state.quiz.phase === "review") {
      renderReview();
    }
  }

  function renderActiveQuestion() {
    const s = t();
    const total = state.quiz.order.length;
    const idx = state.quiz.currentIndex;
    const qId = state.quiz.order[idx];
    const q = state.questionMap.get(qId);
    if (!q) return;

    const loc = getLocalized(q, state.lang);
    const multi = isMultiple(q);
    const selected = state.quiz.selections[qId] || [];
    const isChecked = state.quiz.feedbackMode === "instant" && Boolean(state.quiz.checked[qId]);
    const isFlagged = Boolean(state.quiz.flagged[qId]);
    const expectedAnswers = normalizeAnswers(q.answers);

    // Topbar
    $("quiz-progress-text").textContent = s.quizProgress(idx + 1, total);
    $("quiz-orig-num").textContent = s.origNum(q._number);
    $("quiz-order-badge").textContent =
      state.quiz.orderMode === "shuffle" ? s.orderBadgeShuffle : s.orderBadgeOriginal;
    $("quiz-progress-bar").style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

    const answeredCount = state.quiz.order.filter((id) => {
      const sel = state.quiz.selections[id];
      return Array.isArray(sel) && sel.length > 0;
    }).length;
    $("quiz-answered-summary").textContent = s.answeredSummary(answeredCount, total);

    // Section & Type badges
    const secBadge = $("q-section-badge");
    if (loc.section && loc.section.trim()) {
      secBadge.textContent = loc.section.trim();
      secBadge.classList.remove("hidden");
    } else {
      secBadge.classList.add("hidden");
    }

    $("q-type-badge").textContent = multi
      ? s.typeMultiple(expectedAnswers.length)
      : s.typeSingle;

    // Flag button
    const flagBtn = $("btn-flag-question");
    flagBtn.classList.toggle("flagged", isFlagged);
    flagBtn.setAttribute("aria-pressed", String(isFlagged));
    $("btn-flag-label").textContent = isFlagged ? s.btnFlagged : s.btnFlag;

    // Question text
    $("q-text").textContent = loc.question;

    // Images
    renderImages($("q-images"), q.images);

    // Options
    const optionsEl = $("q-options");
    optionsEl.innerHTML = "";
    loc.options.forEach((opt) => {
      const optKey = String(opt.key).trim().toUpperCase();
      const isSelected = selected.includes(optKey);
      const isCorrectOpt = expectedAnswers.includes(optKey);

      const label = document.createElement("label");
      label.className = "option-item";
      if (isChecked) {
        label.classList.add("locked");
        if (isSelected && isCorrectOpt) label.classList.add("correct");
        else if (isSelected && !isCorrectOpt) label.classList.add("wrong");
        else if (!isSelected && isCorrectOpt) label.classList.add("missed");
      } else if (isSelected) {
        label.classList.add("selected");
      }

      const input = document.createElement("input");
      input.type = multi ? "checkbox" : "radio";
      input.name = `quiz-opt-${qId}`;
      input.value = optKey;
      input.className = "option-input";
      input.checked = isSelected;
      input.disabled = isChecked;

      input.addEventListener("change", () => {
        if (isChecked) return;
        if (multi) {
          const cur = new Set(state.quiz.selections[qId] || []);
          if (input.checked) cur.add(optKey);
          else cur.delete(optKey);
          state.quiz.selections[qId] = Array.from(cur).sort();
        } else {
          state.quiz.selections[qId] = [optKey];
        }
        renderActiveQuestion();
        renderNavigator();
      });

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = optKey;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = opt.text;

      label.appendChild(input);
      label.appendChild(keySpan);
      label.appendChild(textSpan);
      optionsEl.appendChild(label);
    });

    // Feedback box
    const fbBox = $("q-feedback");
    if (isChecked) {
      const correct = isSelectionCorrect(q, selected);
      fbBox.classList.remove("hidden", "is-correct", "is-wrong");
      fbBox.classList.add(correct ? "is-correct" : "is-wrong");
      $("q-feedback-header").textContent = correct ? s.feedbackCorrect : s.feedbackWrong;
      $("q-feedback-answer").textContent = s.correctAnswerLabel(expectedAnswers.join(", "));
      const expEl = $("q-feedback-explanation");
      if (loc.explanation && loc.explanation.trim()) {
        expEl.textContent = `${s.explanationHeading}: ${loc.explanation.trim()}`;
        expEl.classList.remove("hidden");
      } else {
        expEl.classList.add("hidden");
      }
    } else {
      fbBox.classList.add("hidden");
    }

    // Navigation & Check buttons
    $("btn-prev").disabled = idx === 0;
    $("btn-next").textContent = idx === total - 1 ? s.btnFinishLast : s.btnNext;

    const checkBtn = $("btn-check");
    if (state.quiz.feedbackMode === "instant") {
      checkBtn.classList.remove("hidden");
      checkBtn.disabled = isChecked || selected.length === 0;
      checkBtn.textContent = isChecked ? s.btnChecked : s.btnCheck;
    } else {
      checkBtn.classList.add("hidden");
    }
  }

  function renderNavigator() {
    const grid = $("navigator-grid");
    grid.innerHTML = "";
    const filter = state.quiz.navFilter;

    state.quiz.order.forEach((qId, idx) => {
      const q = state.questionMap.get(qId);
      const sel = state.quiz.selections[qId] || [];
      const hasAns = sel.length > 0;
      const isFlagged = Boolean(state.quiz.flagged[qId]);
      const isChecked = state.quiz.feedbackMode === "instant" && Boolean(state.quiz.checked[qId]);

      if (filter === "unanswered" && hasAns) return;
      if (filter === "flagged" && !isFlagged) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-num";
      btn.textContent = String(idx + 1);
      btn.title = `${t().origNum(q ? q._number : idx + 1)}`;

      if (idx === state.quiz.currentIndex) btn.classList.add("current");
      if (isFlagged) btn.classList.add("flagged");

      if (isChecked && q) {
        btn.classList.add(isSelectionCorrect(q, sel) ? "correct" : "wrong");
      } else if (hasAns) {
        btn.classList.add("answered");
      }

      btn.addEventListener("click", () => goToQuestion(idx));
      grid.appendChild(btn);
    });
  }

  function renderReview() {
    const s = t();
    const total = state.quiz.order.length;
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    state.quiz.order.forEach((qId) => {
      const q = state.questionMap.get(qId);
      const sel = state.quiz.selections[qId] || [];
      if (!sel.length) {
        unansweredCount++;
      } else if (q && isSelectionCorrect(q, sel)) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const modeLabel =
      state.quiz.orderMode === "shuffle" ? s.orderBadgeShuffle : s.orderBadgeOriginal;

    $("score-percent").textContent = `${pct}%`;
    $("review-subheading").textContent = s.reviewSubheading(modeLabel, total);
    $("metric-correct-val").textContent = String(correctCount);
    $("metric-wrong-val").textContent = String(wrongCount);
    $("metric-unanswered-val").textContent = String(unansweredCount);

    const retryCount = wrongCount + unansweredCount;
    const retryBtn = $("btn-retry-wrong");
    if (retryCount > 0) {
      retryBtn.classList.remove("hidden");
      retryBtn.textContent = s.btnRetryWrong(retryCount);
    } else {
      retryBtn.classList.add("hidden");
    }

    renderReviewList();
  }

  function renderReviewList() {
    const s = t();
    const container = $("review-list");
    container.innerHTML = "";
    const filter = state.quiz.reviewFilter;

    state.quiz.order.forEach((qId, idx) => {
      const q = state.questionMap.get(qId);
      if (!q) return;

      const sel = normalizeAnswers(state.quiz.selections[qId]);
      const expected = normalizeAnswers(q.answers);
      const answered = sel.length > 0;
      const correct = answered && isSelectionCorrect(q, sel);
      const isFlagged = Boolean(state.quiz.flagged[qId]);

      if (filter === "correct" && !correct) return;
      if (filter === "wrong" && correct) return;
      if (filter === "flagged" && !isFlagged) return;

      const loc = getLocalized(q, state.lang);
      const card = document.createElement("article");
      card.className = "card qa-card";

      const header = document.createElement("div");
      header.className = "qa-card-header";

      const badges = document.createElement("div");
      badges.className = "qa-card-badges";

      const numBadge = document.createElement("span");
      numBadge.className = "badge badge-neutral";
      numBadge.textContent = `#${idx + 1} (${s.origNum(q._number)})`;
      badges.appendChild(numBadge);

      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${correct ? "badge-success" : "badge-danger"}`;
      statusBadge.textContent = correct ? s.badgeCorrect : (answered ? s.badgeWrong : s.badgeUnanswered);
      badges.appendChild(statusBadge);

      if (loc.section && loc.section.trim()) {
        const secBadge = document.createElement("span");
        secBadge.className = "badge badge-neutral";
        secBadge.textContent = loc.section.trim();
        badges.appendChild(secBadge);
      }

      header.appendChild(badges);

      const summaryRight = document.createElement("span");
      summaryRight.className = "muted";
      summaryRight.style.fontSize = "0.84rem";
      summaryRight.textContent = `${s.yourAnswer}: ${answered ? sel.join(", ") : s.noneSelected} \u2022 ${s.correctAnswerLabel(expected.join(", "))}`;
      header.appendChild(summaryRight);

      card.appendChild(header);

      const qText = document.createElement("div");
      qText.className = "qa-question";
      qText.textContent = loc.question;
      card.appendChild(qText);

      if (Array.isArray(q.images) && q.images.length) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "question-images";
        renderImages(imgWrap, q.images);
        card.appendChild(imgWrap);
      }

      const optsWrap = document.createElement("div");
      optsWrap.className = "qa-options";
      loc.options.forEach((opt) => {
        const key = String(opt.key).trim().toUpperCase();
        const isCorr = expected.includes(key);
        const isPicked = sel.includes(key);

        const row = document.createElement("div");
        row.className = "qa-option";
        if (isCorr) row.classList.add("is-correct");
        else if (isPicked && !isCorr) row.classList.add("is-user-wrong");

        const keyEl = document.createElement("span");
        keyEl.className = "qa-opt-key";
        keyEl.textContent = `${key}.`;

        const textEl = document.createElement("span");
        textEl.className = "qa-opt-text";
        textEl.textContent = opt.text;

        row.appendChild(keyEl);
        row.appendChild(textEl);

        if (isCorr) {
          const tag = document.createElement("span");
          tag.className = "badge badge-success";
          tag.textContent = s.correctTag;
          row.appendChild(tag);
        } else if (isPicked) {
          const tag = document.createElement("span");
          tag.className = "badge badge-danger";
          tag.textContent = s.yourPickTag;
          row.appendChild(tag);
        }

        optsWrap.appendChild(row);
      });
      card.appendChild(optsWrap);

      if (loc.explanation && loc.explanation.trim()) {
        const exp = document.createElement("div");
        exp.className = "qa-explanation";
        const strong = document.createElement("strong");
        strong.textContent = s.explanationHeading;
        exp.appendChild(strong);
        exp.appendChild(document.createTextNode(loc.explanation.trim()));
        card.appendChild(exp);
      }

      container.appendChild(card);
    });
  }

  function renderQA() {
    if (!state.data) return;
    const s = t();
    const qs = state.data.questions;
    const query = state.qa.search.trim().toLowerCase();

    $("btn-toggle-qa-answers").textContent = state.qa.hideAnswers
      ? s.btnShowAnswers
      : s.btnHideAnswers;

    const filtered = qs.filter((q) => {
      if (state.qa.typeFilter === "single" && isMultiple(q)) return false;
      if (state.qa.typeFilter === "multiple" && !isMultiple(q)) return false;
      if (state.qa.sectionFilter !== "all") {
        const secEn = ((q.en && q.en.section) || "").trim();
        if (secEn !== state.qa.sectionFilter) return false;
      }
      if (!query) return true;

      // Search across number and both EN & ID text
      const numMatch = `#${q._number}`.includes(query) || String(q._number) === query;
      if (numMatch) return true;

      const texts = [];
      [q.en, q.id_lang].forEach((blk) => {
        if (!blk) return;
        if (blk.question) texts.push(blk.question);
        if (blk.section) texts.push(blk.section);
        if (blk.explanation) texts.push(blk.explanation);
        if (Array.isArray(blk.options)) {
          blk.options.forEach((o) => texts.push(o.text || ""));
        }
      });
      return texts.join(" ").toLowerCase().includes(query);
    });

    $("qa-count-label").textContent = s.qaCountLabel(filtered.length, qs.length);

    const listEl = $("qa-list");
    listEl.innerHTML = "";
    $("qa-empty").classList.toggle("hidden", filtered.length > 0);

    const frag = document.createDocumentFragment();
    filtered.forEach((q) => {
      const loc = getLocalized(q, state.lang);
      const expected = normalizeAnswers(q.answers);
      const multi = isMultiple(q);
      const showAns = !state.qa.hideAnswers || Boolean(state.qa.revealedIds[q._id]);

      const card = document.createElement("article");
      card.className = "card qa-card";

      const header = document.createElement("div");
      header.className = "qa-card-header";

      const badges = document.createElement("div");
      badges.className = "qa-card-badges";

      const numBadge = document.createElement("span");
      numBadge.className = "badge badge-info";
      numBadge.textContent = `#${q._number}`;
      badges.appendChild(numBadge);

      const typeBadge = document.createElement("span");
      typeBadge.className = "badge badge-accent";
      typeBadge.textContent = multi ? s.typeMultiple(expected.length) : s.typeSingle;
      badges.appendChild(typeBadge);

      if (loc.section && loc.section.trim()) {
        const secBadge = document.createElement("span");
        secBadge.className = "badge badge-neutral";
        secBadge.textContent = loc.section.trim();
        badges.appendChild(secBadge);
      }

      header.appendChild(badges);

      if (state.qa.hideAnswers) {
        const revealBtn = document.createElement("button");
        revealBtn.type = "button";
        revealBtn.className = "btn btn-secondary btn-sm";
        revealBtn.textContent = showAns ? s.btnHideOne : s.btnRevealOne;
        revealBtn.addEventListener("click", () => {
          state.qa.revealedIds[q._id] = !state.qa.revealedIds[q._id];
          renderQA();
        });
        header.appendChild(revealBtn);
      } else {
        const ansBadge = document.createElement("span");
        ansBadge.className = "badge badge-success";
        ansBadge.textContent = s.correctAnswerLabel(expected.join(", "));
        header.appendChild(ansBadge);
      }

      card.appendChild(header);

      const qText = document.createElement("div");
      qText.className = "qa-question";
      qText.textContent = loc.question;
      card.appendChild(qText);

      if (Array.isArray(q.images) && q.images.length) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "question-images";
        renderImages(imgWrap, q.images);
        card.appendChild(imgWrap);
      }

      const optsWrap = document.createElement("div");
      optsWrap.className = "qa-options";
      loc.options.forEach((opt) => {
        const key = String(opt.key).trim().toUpperCase();
        const isCorr = expected.includes(key);

        const row = document.createElement("div");
        row.className = "qa-option";
        if (showAns && isCorr) row.classList.add("is-correct");

        const keyEl = document.createElement("span");
        keyEl.className = "qa-opt-key";
        keyEl.textContent = `${key}.`;

        const textEl = document.createElement("span");
        textEl.className = "qa-opt-text";
        textEl.textContent = opt.text;

        row.appendChild(keyEl);
        row.appendChild(textEl);

        if (showAns && isCorr) {
          const tag = document.createElement("span");
          tag.className = "badge badge-success";
          tag.textContent = s.correctTag;
          row.appendChild(tag);
        }

        optsWrap.appendChild(row);
      });
      card.appendChild(optsWrap);

      if (showAns && loc.explanation && loc.explanation.trim()) {
        const exp = document.createElement("div");
        exp.className = "qa-explanation";
        const strong = document.createElement("strong");
        strong.textContent = s.explanationHeading;
        exp.appendChild(strong);
        exp.appendChild(document.createTextNode(loc.explanation.trim()));
        card.appendChild(exp);
      }

      frag.appendChild(card);
    });

    listEl.appendChild(frag);
  }

  function renderImages(container, images) {
    container.innerHTML = "";
    if (!Array.isArray(images) || images.length === 0) {
      container.classList.add("hidden");
      return;
    }
    container.classList.remove("hidden");
    images.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Question figure";
      img.className = "question-img";
      img.loading = "lazy";
      img.addEventListener("click", () => openImageModal(src));
      container.appendChild(img);
    });
  }

  function openImageModal(src) {
    $("modal-img").src = src;
    $("image-modal").classList.remove("hidden");
  }

  function closeImageModal() {
    $("image-modal").classList.add("hidden");
    $("modal-img").src = "";
  }

  document.addEventListener("DOMContentLoaded", init);
})();
