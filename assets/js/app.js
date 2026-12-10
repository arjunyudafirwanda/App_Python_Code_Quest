(() => {
  "use strict";

  const PROFILE_STORAGE_KEY = "python-code-quest-profiles-v1";
  const THEME_STORAGE_KEY = "python-code-quest-theme";
  const MISSIONS = window.PYTHON_MISSIONS || [];
  const ZONES = window.PYTHON_ZONES || [];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  const el = {
    loginScreen: $("#loginScreen"),
    dashboardScreen: $("#dashboardScreen"),
    missionScreen: $("#missionScreen"),
    loginForm: $("#loginForm"),
    playerName: $("#playerName"),
    playerAge: $("#playerAge"),
    gradeHint: $("#gradeHint"),
    loginError: $("#loginError"),
    themeToggle: $("#themeToggle"),
    themeIcon: $("#themeIcon"),
    themeLabel: $("#themeLabel"),
    logoutBtn: $("#logoutBtn"),
    playerChip: $("#playerChip"),
    playerChipName: $("#playerChipName"),
    welcomeName: $("#welcomeName"),
    playerGrade: $("#playerGrade"),
    playerAgeLabel: $("#playerAgeLabel"),
    scoreStat: $("#scoreStat"),
    completedStat: $("#completedStat"),
    progressStat: $("#progressStat"),
    streakStat: $("#streakStat"),
    mapProgressText: $("#mapProgressText"),
    mapProgressBar: $("#mapProgressBar"),
    zonesGrid: $("#zonesGrid"),
    backToMap: $("#backToMap"),
    missionCounter: $("#missionCounter"),
    missionProgressMini: $("#missionProgressMini"),
    missionZone: $("#missionZone"),
    missionType: $("#missionType"),
    missionSkill: $("#missionSkill"),
    missionTitle: $("#missionTitle"),
    missionNumber: $("#missionNumber"),
    missionStory: $("#missionStory"),
    missionTask: $("#missionTask"),
    challengeArea: $("#challengeArea"),
    feedbackBox: $("#feedbackBox"),
    checkpointBox: $("#checkpointBox"),
    checkAnswerBtn: $("#checkAnswerBtn"),
    resetCodeBtn: $("#resetCodeBtn"),
    nextMissionBtn: $("#nextMissionBtn"),
    attemptNote: $("#attemptNote"),
    missionScore: $("#missionScore"),
    sidebarCompleted: $("#sidebarCompleted"),
    sidebarStreak: $("#sidebarStreak"),
    sidebarAttempts: $("#sidebarAttempts"),
    missionHint: $("#missionHint"),
    toast: $("#toast"),
    brandHome: $("#brandHome"),
  };

  let profiles = readProfiles();
  let activeProfileKey = null;
  let profile = null;
  let currentMission = null;
  let missionAttempts = 0;
  let selectedLines = [];
  let lineBankOrder = [];
  let selectedChoice = null;
  let toastTimer = null;
  let reviewMode = false;

  function readProfiles() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(PROFILE_STORAGE_KEY) || "{}",
      );
      return saved && typeof saved === "object" && !Array.isArray(saved)
        ? saved
        : {};
    } catch (error) {
      console.warn("Profile storage could not be read:", error);
      return {};
    }
  }

  function saveProfiles() {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
    } catch (error) {
      showToast("Penyimpanan perangkat penuh atau tidak tersedia.");
      console.error("Profile storage could not be saved:", error);
    }
  }

  function getGrade(age) {
    if (age === 13) return "VII";
    if (age === 14) return "VIII";
    return "IX";
  }

  function createProfile(name, age) {
    return {
      name,
      age,
      grade: getGrade(age),
      score: 0,
      completed: {},
      records: {},
      currentStreak: 0,
      bestStreak: 0,
      wrongSinceCheckpoint: 0,
      totalAttempts: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  function saveActiveProfile() {
    if (!profile || !activeProfileKey) return;
    profile.updatedAt = new Date().toISOString();
    profiles[activeProfileKey] = profile;
    saveProfiles();
  }

  function showScreen(screen) {
    el.loginScreen.hidden = screen !== "login";
    el.dashboardScreen.hidden = screen !== "dashboard";
    el.missionScreen.hidden = screen !== "mission";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => el.toast.classList.remove("show"),
      2400,
    );
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function highlightLine(line) {
    let safe = escapeHTML(line);
    if (safe.trim().startsWith("#"))
      return `<span class="line-comment">${safe}</span>`;
    safe = safe.replace(
      /(&quot;.*?&quot;|&#039;.*?&#039;)/g,
      '<span class="line-string">$1</span>',
    );
    safe = safe.replace(
      /\b(def|if|else|elif|for|in|while|return|True|False|and|or|not|break)\b/g,
      '<span class="line-keyword">$1</span>',
    );
    safe = safe.replace(
      /\b(print|len|range|int|str)\b/g,
      '<span class="code-cyan">$1</span>',
    );
    return safe || "&nbsp;";
  }

  function renderCodeWindow(code, filename = "main.py") {
    const lines = String(code || "").split("\n");
    return `
      <div class="code-window">
        <div class="code-window-head"><span>▤ ${escapeHTML(filename)}</span><span>● PYTHON 3</span></div>
        <div class="code-lines">${lines.map((line, index) => `<div><span class="line-number">${String(index + 1).padStart(2, "0")}</span><span class="code-text">${highlightLine(line)}</span></div>`).join("")}</div>
      </div>`;
  }

  function getCompletedCount() {
    return Object.keys(profile?.completed || {}).length;
  }

  function getCompletedInZone(zoneId) {
    return MISSIONS.filter(
      (mission) =>
        mission.zone === zoneId && profile.completed[String(mission.id)],
    ).length;
  }

  function isMissionUnlocked(missionId) {
    if (missionId === 1) return true;
    return Boolean(profile.completed[String(missionId - 1)]);
  }

  function renderDashboard() {
    if (!profile) return;
    const completedCount = getCompletedCount();
    const percent = Math.round((completedCount / MISSIONS.length) * 100);
    el.welcomeName.textContent = profile.name;
    el.playerGrade.textContent = `SMP · KELAS ${profile.grade}`;
    el.playerAgeLabel.textContent = `${profile.age} tahun`;
    el.scoreStat.textContent = profile.score.toLocaleString("id-ID");
    el.completedStat.textContent = `${completedCount}/${MISSIONS.length}`;
    el.progressStat.textContent = `${percent}%`;
    el.streakStat.textContent = profile.bestStreak || 0;
    el.mapProgressText.textContent = `${percent}%`;
    el.mapProgressBar.style.width = `${percent}%`;
    el.playerChipName.textContent = profile.name;
    el.playerChip.hidden = false;
    el.logoutBtn.hidden = false;

    el.zonesGrid.innerHTML = ZONES.map((zone) => {
      const zoneMissions = MISSIONS.filter(
        (mission) => mission.zone === zone.id,
      );
      const completed = getCompletedInZone(zone.id);
      const zonePercent = Math.round((completed / zoneMissions.length) * 100);
      const zoneUnlocked = zoneMissions.some((mission) =>
        isMissionUnlocked(mission.id),
      );
      const tiles = zoneMissions
        .map((mission) => {
          const done = Boolean(profile.completed[String(mission.id)]);
          const unlocked = isMissionUnlocked(mission.id);
          const tileClass = [
            "mission-tile",
            done ? "completed" : "",
            !done && unlocked ? "current" : "",
            !unlocked ? "locked" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const status = done ? "✓ DONE" : unlocked ? "▶ OPEN" : "🔒 LOCKED";
          return `<button class="${tileClass}" type="button" data-mission="${mission.id}" ${unlocked ? "" : "disabled"} aria-label="Misi ${mission.id}: ${escapeHTML(mission.title)} — ${status}"><span class="tile-number">${String(mission.id).padStart(2, "0")}</span><span class="tile-status">${status}</span></button>`;
        })
        .join("");
      return `
        <article class="zone-card ${zoneUnlocked ? "" : "locked-zone"}">
          <div class="zone-head"><div class="zone-identity"><span class="zone-icon ${zone.color}">${zone.icon}</span><div><h3>${escapeHTML(zone.name)}</h3><p>${escapeHTML(zone.subtitle)}</p></div></div><span class="zone-percent">${zonePercent}%</span></div>
          <div class="zone-progress"><span style="width:${zonePercent}%"></span></div>
          <div class="mission-list">${tiles}</div>
        </article>`;
    }).join("");

    if (completedCount === MISSIONS.length) {
      const banner = document.createElement("div");
      banner.className = "completion-banner";
      banner.innerHTML = `<strong>🏆 Python Builder unlocked!</strong><span>Hebat, ${escapeHTML(profile.name)}! Kamu menuntaskan seluruh 20 misi dengan skor ${profile.score.toLocaleString("id-ID")} poin.</span>`;
      if (!$(".completion-banner", el.dashboardScreen))
        el.zonesGrid.before(banner);
      else $(".completion-banner", el.dashboardScreen).replaceWith(banner);
    } else if ($(".completion-banner", el.dashboardScreen)) {
      $(".completion-banner", el.dashboardScreen).remove();
    }
  }

  function renderMission(mission) {
    const zone = ZONES.find((item) => item.id === mission.zone);
    const record = profile.records[String(mission.id)];
    reviewMode = Boolean(record);
    missionAttempts = 0;
    selectedLines = [];
    lineBankOrder = [];
    selectedChoice = null;

    el.missionCounter.textContent = `MISSION ${String(mission.id).padStart(2, "0")} / ${MISSIONS.length}`;
    el.missionProgressMini.style.width = `${Math.max(5, (mission.id / MISSIONS.length) * 100)}%`;
    el.missionZone.textContent = zone?.name.toUpperCase() || "PYTHON LAB";
    el.missionType.textContent =
      mission.type === "arrange"
        ? "CODE BUILDER"
        : mission.type === "debug"
          ? "BUG HUNTER"
          : "OUTPUT PREDICTOR";
    el.missionSkill.textContent = mission.skill;
    el.missionTitle.textContent = mission.title;
    el.missionNumber.textContent = String(mission.id).padStart(2, "0");
    el.missionStory.textContent = mission.story;
    el.missionTask.textContent = mission.task;
    el.missionHint.textContent = mission.hint;
    el.feedbackBox.hidden = true;
    el.checkpointBox.hidden = true;
    el.feedbackBox.className = "feedback-box";
    el.nextMissionBtn.hidden = true;
    el.checkAnswerBtn.hidden = reviewMode;
    el.resetCodeBtn.hidden = reviewMode;
    el.checkAnswerBtn.disabled = false;
    el.attemptNote.textContent = reviewMode
      ? "Misi ini sudah selesai. Gunakan kesempatan ini untuk membaca kembali solusi dan penjelasannya."
      : "Tip: baca instruksi, lalu uji jawabanmu. Kamu boleh mencoba kembali.";

    renderChallenge(mission);
    updateMissionSidebar();

    if (reviewMode) {
      el.feedbackBox.hidden = false;
      el.feedbackBox.className = "feedback-box success";
      el.feedbackBox.innerHTML = `<strong>✓ Misi telah diselesaikan</strong><p>${escapeHTML(mission.explanation)}</p>`;
      el.checkpointBox.hidden = false;
      el.checkpointBox.innerHTML = `<strong>Solution reference</strong><p>Berikut salah satu susunan atau perbaikan kode yang benar.</p><pre>${escapeHTML(mission.solutionText)}</pre>`;
      el.nextMissionBtn.hidden = false;
      el.nextMissionBtn.textContent =
        mission.id === MISSIONS.length
          ? "Kembali ke Mission Map →"
          : "Lanjutkan Mission →";
    }
  }

  function renderChallenge(mission) {
    if (mission.type === "arrange") {
      lineBankOrder = mission.lines.map((line) => line.id).reverse();
      const lineBank = lineBankOrder.map((id) =>
        mission.lines.find((line) => line.id === id),
      );
      el.challengeArea.innerHTML = `
        <p class="challenge-label">BUILD YOUR CODE · PILIH BARIS SESUAI URUTAN</p>
        <div class="code-builder">
          <div class="builder-column"><div class="builder-title">CODE BANK <small>pilih untuk menambahkan</small></div><div class="line-pool" id="linePool">${lineBank.map((line) => `<button class="code-line-button" type="button" data-add-line="${line.id}" ${reviewMode ? "disabled" : ""}>＋ ${escapeHTML(line.text)}</button>`).join("")}</div></div>
          <div class="builder-column"><div class="builder-title">YOUR CODE EDITOR <small id="editorCount">0 lines</small></div><div class="code-editor" id="codeEditor"></div></div>
        </div>`;
      renderLineEditor(mission);
    } else {
      el.challengeArea.innerHTML = `
        <p class="challenge-label">${mission.type === "debug" ? "BUG REPORT · FIND THE FIX" : "TERMINAL PREVIEW · PREDICT THE OUTPUT"}</p>
        ${renderCodeWindow(mission.code, `mission_${String(mission.id).padStart(2, "0")}.py`)}
        <p class="challenge-label">SELECT YOUR ANSWER</p>
        <div class="option-grid" id="optionGrid">${mission.options.map((option, index) => `<button class="option-button" type="button" data-choice="${index}" ${reviewMode ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHTML(option)}</span></button>`).join("")}</div>`;
    }
  }

  function renderLineEditor(mission) {
    const pool = $("#linePool", el.challengeArea);
    const editor = $("#codeEditor", el.challengeArea);
    if (!pool || !editor) return;
    const selected = new Set(selectedLines);
    pool.innerHTML =
      lineBankOrder
        .map((id) => mission.lines.find((line) => line.id === id))
        .filter((line) => line && !selected.has(line.id))
        .map(
          (line) =>
            `<button class="code-line-button" type="button" data-add-line="${line.id}" ${reviewMode ? "disabled" : ""}>＋ ${escapeHTML(line.text)}</button>`,
        )
        .join("") ||
      `<span class="muted" style="font-size:11px;padding:7px">Semua baris dari bank sudah dipilih.</span>`;
    editor.innerHTML = selectedLines
      .map((id, index) => {
        const line = mission.lines.find((item) => item.id === id);
        return `<button class="code-line-button" type="button" data-remove-line="${id}" ${reviewMode ? "disabled" : ""}><span style="color:var(--cyan);margin-right:8px">${index + 1}.</span>${escapeHTML(line?.text || "")} <span style="float:right;color:var(--red)">×</span></button>`;
      })
      .join("");
    const count = $("#editorCount", el.challengeArea);
    if (count) count.textContent = `${selectedLines.length} lines`;
  }

  function updateMissionSidebar() {
    el.missionScore.textContent = (profile?.score || 0).toLocaleString("id-ID");
    el.sidebarCompleted.textContent = `${getCompletedCount()} / ${MISSIONS.length}`;
    el.sidebarStreak.textContent = `${profile?.currentStreak || 0} ⚡`;
    el.sidebarAttempts.textContent = String(missionAttempts);
  }

  function openMission(missionId) {
    const mission = MISSIONS.find((item) => item.id === Number(missionId));
    if (!mission || !isMissionUnlocked(mission.id)) {
      showToast("Selesaikan misi sebelumnya untuk membuka tantangan ini.");
      return;
    }
    currentMission = mission;
    renderMission(mission);
    showScreen("mission");
  }

  function updateSelectionUI() {
    $$(".option-button", el.challengeArea).forEach((button) => {
      button.classList.toggle(
        "selected",
        Number(button.dataset.choice) === selectedChoice,
      );
    });
  }

  function handleChallengeClick(event) {
    const addButton = event.target.closest("[data-add-line]");
    const removeButton = event.target.closest("[data-remove-line]");
    const choiceButton = event.target.closest("[data-choice]");
    if (reviewMode) return;
    if (addButton && currentMission?.type === "arrange") {
      const id = addButton.dataset.addLine;
      if (!selectedLines.includes(id)) selectedLines.push(id);
      renderLineEditor(currentMission);
      return;
    }
    if (removeButton && currentMission?.type === "arrange") {
      selectedLines = selectedLines.filter(
        (id) => id !== removeButton.dataset.removeLine,
      );
      renderLineEditor(currentMission);
      return;
    }
    if (choiceButton) {
      selectedChoice = Number(choiceButton.dataset.choice);
      updateSelectionUI();
    }
  }

  function showFeedback(type, title, message) {
    el.feedbackBox.hidden = false;
    el.feedbackBox.className = `feedback-box ${type}`;
    el.feedbackBox.innerHTML = `<strong>${escapeHTML(title)}</strong><p>${escapeHTML(message)}</p>`;
  }

  function handleWrongAnswer() {
    missionAttempts += 1;
    profile.totalAttempts = (profile.totalAttempts || 0) + 1;
    profile.currentStreak = 0;
    profile.wrongSinceCheckpoint = (profile.wrongSinceCheckpoint || 0) + 1;
    let checkpointMessage = "";
    if (profile.wrongSinceCheckpoint >= 3) {
      const deduction = Math.min(20, profile.score);
      profile.score -= deduction;
      profile.wrongSinceCheckpoint = 0;
      checkpointMessage = `Checkpoint tercapai. ${deduction > 0 ? `Skor dikurangi ${deduction} poin.` : "Skor tetap 0 karena tidak dapat dikurangi lagi."} Pelajari solusi, lalu coba kembali.`;
      el.checkpointBox.hidden = false;
      el.checkpointBox.innerHTML = `<strong>⚠ CHECKPOINT — REVIEW THE SOLUTION</strong><p>${escapeHTML(checkpointMessage)}</p><pre>${escapeHTML(currentMission.solutionText)}</pre>`;
    }
    saveActiveProfile();
    updateMissionSidebar();
    showFeedback(
      "error",
      "Belum tepat — debug sekali lagi!",
      "Periksa kembali urutan instruksi atau hasil eksekusi. Gunakan quick tip di samping sebagai petunjuk.",
    );
    el.attemptNote.textContent = `Percobaan ke-${missionAttempts}. Setiap tiga jawaban salah akan membuka checkpoint dan mengurangi skor maksimal 20 poin.`;
  }

  function handleCorrectAnswer() {
    const id = String(currentMission.id);
    if (profile.completed[id]) return;
    const basePoints =
      missionAttempts === 0
        ? 100
        : missionAttempts === 1
          ? 70
          : missionAttempts === 2
            ? 40
            : 20;
    let streakBonus = 0;
    if (missionAttempts === 0) {
      profile.currentStreak = (profile.currentStreak || 0) + 1;
      profile.bestStreak = Math.max(
        profile.bestStreak || 0,
        profile.currentStreak,
      );
      if (profile.currentStreak % 3 === 0) streakBonus = 25;
    } else {
      profile.currentStreak = 0;
    }
    const earned = basePoints + streakBonus;
    profile.score += earned;
    const stars = missionAttempts === 0 ? 3 : missionAttempts === 1 ? 2 : 1;
    profile.completed[id] = true;
    profile.records[id] = {
      attempts: missionAttempts + 1,
      points: earned,
      stars,
      firstTry: missionAttempts === 0,
      completedAt: new Date().toISOString(),
    };
    saveActiveProfile();
    updateMissionSidebar();
    showFeedback(
      "success",
      `✓ Excellent! +${earned} points${streakBonus ? ` (termasuk bonus streak +${streakBonus})` : ""}`,
      currentMission.explanation,
    );
    el.checkpointBox.hidden = false;
    el.checkpointBox.innerHTML = `<strong>Solution reference · ${"★".repeat(stars)}${"☆".repeat(3 - stars)}</strong><p>${missionAttempts === 0 ? "First try! Kamu memperoleh skor penuh untuk misi ini." : `Misi selesai dalam ${missionAttempts + 1} percobaan.`} ${streakBonus ? "Bonus streak berhasil didapatkan!" : ""}</p><pre>${escapeHTML(currentMission.solutionText)}</pre>`;
    el.checkAnswerBtn.hidden = true;
    el.resetCodeBtn.hidden = true;
    el.nextMissionBtn.hidden = false;
    el.nextMissionBtn.textContent =
      currentMission.id === MISSIONS.length
        ? "Finish & View Mission Map →"
        : "Next Mission →";
    el.attemptNote.textContent =
      "Misi selesai! Kamu dapat meninjau kembali solusi atau melanjutkan ke misi berikutnya.";
    showToast(`Misi ${currentMission.id} selesai · +${earned} poin`);
  }

  function checkAnswer() {
    if (!currentMission || reviewMode) return;
    let isCorrect = false;
    if (currentMission.type === "arrange") {
      if (selectedLines.length === 0) {
        showToast("Pilih baris kode dari Code Bank terlebih dahulu.");
        return;
      }
      isCorrect =
        selectedLines.length === currentMission.solution.length &&
        currentMission.solution.every(
          (id, index) => selectedLines[index] === id,
        );
    } else {
      if (selectedChoice === null) {
        showToast("Pilih salah satu jawaban terlebih dahulu.");
        return;
      }
      isCorrect = selectedChoice === currentMission.answer;
    }
    if (isCorrect) handleCorrectAnswer();
    else handleWrongAnswer();
  }

  function resetChallenge() {
    if (!currentMission || reviewMode) return;
    selectedLines = [];
    selectedChoice = null;
    el.feedbackBox.hidden = true;
    if (currentMission.type === "arrange") renderLineEditor(currentMission);
    else updateSelectionUI();
    showToast("Area jawaban berhasil di-reset.");
  }

  function goToNextMission() {
    if (!currentMission) return;
    if (currentMission.id >= MISSIONS.length) {
      renderDashboard();
      showScreen("dashboard");
      showToast("Selamat! Kamu telah menuntaskan Python Code Quest.");
      return;
    }
    openMission(currentMission.id + 1);
  }

  function login(name, age) {
    const normalizedName = name.trim().replace(/\s+/g, " ");
    const key = `${normalizedName.toLocaleLowerCase("id-ID")}::${age}`;
    if (!profiles[key]) profiles[key] = createProfile(normalizedName, age);
    else {
      profiles[key].name = normalizedName;
      profiles[key].age = age;
      profiles[key].grade = getGrade(age);
      profiles[key].completed ||= {};
      profiles[key].records ||= {};
      profiles[key].score ||= 0;
      profiles[key].currentStreak ||= 0;
      profiles[key].bestStreak ||= 0;
      profiles[key].wrongSinceCheckpoint ||= 0;
      profiles[key].totalAttempts ||= 0;
    }
    activeProfileKey = key;
    profile = profiles[key];
    saveActiveProfile();
    renderDashboard();
    showScreen("dashboard");
  }

  function logout() {
    saveActiveProfile();
    activeProfileKey = null;
    profile = null;
    currentMission = null;
    el.playerChip.hidden = true;
    el.logoutBtn.hidden = true;
    el.loginError.textContent = "";
    el.playerName.value = "";
    el.playerAge.value = "";
    el.gradeHint.textContent = "Usia 13–16 tahun · jenjang SMP";
    showScreen("login");
  }

  function setTheme(theme, persist = true) {
    const activeTheme = theme === "light" ? "light" : "dark";
    const isLight = activeTheme === "light";
    document.documentElement.dataset.theme = activeTheme;

    // The control describes the action available to the player, not only the active state.
    if (el.themeIcon) el.themeIcon.textContent = isLight ? "☾" : "☼";
    if (el.themeLabel)
      el.themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    if (el.themeToggle) {
      el.themeToggle.setAttribute(
        "aria-label",
        isLight
          ? "Mode terang aktif. Tekan untuk beralih ke mode gelap."
          : "Mode gelap aktif. Tekan untuk beralih ke mode terang.",
      );
      el.themeToggle.setAttribute(
        "title",
        isLight ? "Beralih ke mode gelap" : "Beralih ke mode terang",
      );
      el.themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor)
      themeColor.setAttribute("content", isLight ? "#f4f6fc" : "#090e1b");

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
      } catch (error) {
        // The selected theme still applies for the current page when storage is unavailable.
      }
    }
  }

  function initializeTheme() {
    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
    } catch (error) {
      // Use dark theme when browser storage is unavailable.
    }
    setTheme(savedTheme === "light" ? "light" : "dark");
  }

  function bindEvents() {
    el.loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = el.playerName.value.trim();
      const age = Number(el.playerAge.value);
      if (name.length < 2) {
        el.loginError.textContent = "Nama pemain minimal 2 karakter.";
        el.playerName.focus();
        return;
      }
      if (!Number.isInteger(age) || age < 13 || age > 16) {
        el.loginError.textContent = "Pilih usia antara 13 sampai 16 tahun.";
        el.playerAge.focus();
        return;
      }
      el.loginError.textContent = "";
      login(name, age);
    });

    el.playerAge.addEventListener("change", () => {
      const age = Number(el.playerAge.value);
      el.gradeHint.textContent = age
        ? `Usia ${age} tahun · SMP kelas ${getGrade(age)}`
        : "Usia 13–16 tahun · jenjang SMP";
    });

    el.themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.dataset.theme;
      setTheme(currentTheme === "light" ? "dark" : "light");
    });
    el.logoutBtn.addEventListener("click", logout);
    el.brandHome.addEventListener("click", (event) => {
      event.preventDefault();
      if (profile) {
        renderDashboard();
        showScreen("dashboard");
      }
    });
    el.zonesGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-mission]");
      if (button && !button.disabled)
        openMission(Number(button.dataset.mission));
    });
    el.backToMap.addEventListener("click", () => {
      renderDashboard();
      showScreen("dashboard");
    });
    el.challengeArea.addEventListener("click", handleChallengeClick);
    el.checkAnswerBtn.addEventListener("click", checkAnswer);
    el.resetCodeBtn.addEventListener("click", resetChallenge);
    el.nextMissionBtn.addEventListener("click", goToNextMission);
  }

  function validateMissionData() {
    if (MISSIONS.length !== 20)
      console.warn(`Expected 20 missions, found ${MISSIONS.length}.`);
    const seen = new Set();
    MISSIONS.forEach((mission) => {
      if (seen.has(mission.id))
        console.error(`Duplicate mission id: ${mission.id}`);
      seen.add(mission.id);
      if (
        mission.type === "arrange" &&
        (!Array.isArray(mission.lines) || !Array.isArray(mission.solution))
      )
        console.error(`Invalid arrange mission ${mission.id}`);
      if (
        mission.type !== "arrange" &&
        (!Array.isArray(mission.options) || !Number.isInteger(mission.answer))
      )
        console.error(`Invalid choice mission ${mission.id}`);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    setTheme(event.newValue === "light" ? "light" : "dark", false);
  });

  initializeTheme();
  bindEvents();
  validateMissionData();
  showScreen("login");
})();
