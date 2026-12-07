/* Main Interactive Controller & LocalStorage Persistence */
(function () {
  "use strict";

  var DATA = window.WORKOUT_DATA;
  var POSES = window.WORKOUT_POSES;
  var SCENE_MOD = window.WorkoutScene;
  var STORAGE_KEY = "gym_fatloss_3d_v1";

  var PHASE_STOPS = [0, 0.29, 0.53, 0.77];

  var state = {
    dayIdx: 0,
    exIdx: 0,
    variant: "left",
    fault: "standard",
    playing: true,
    t: 0,
    speed: 0.75,
    showCallouts: true,
    showMuscles: true,
    completed: {}, // { exerciseId: true }
    weightJin: 105.0,
    restDefaultSec: 45,
    restRemaining: 45,
    restRunning: false
  };

  var restTimerId = null;
  var lastTime = 0;
  var scene = null;

  var els = {
    totalCount: document.getElementById("total-count"),
    dayTabs: document.getElementById("day-tabs"),
    dayWarmup: document.getElementById("day-warmup"),
    dayCardio: document.getElementById("day-cardio"),
    dayProgressText: document.getElementById("day-progress-text"),
    resetDayBtn: document.getElementById("reset-day-btn"),
    exerciseList: document.getElementById("exercise-list"),

    labName: document.getElementById("lab-exercise-name"),
    labSetsBadge: document.getElementById("lab-sets-badge"),
    labWeightBadge: document.getElementById("lab-weight-badge"),
    labMeta: document.getElementById("lab-exercise-meta"),
    variantSwitcher: document.getElementById("variant-switcher"),

    restDisplay: document.getElementById("rest-timer-display"),
    restBtn45: document.getElementById("rest-btn-45"),
    restBtn60: document.getElementById("rest-btn-60"),
    restBtnToggle: document.getElementById("rest-btn-toggle"),
    restBtnReset: document.getElementById("rest-btn-reset"),

    canvas: document.getElementById("scene"),
    camPresetBtns: document.querySelectorAll(".cam-presets .cam-btn"),
    zoomOutBtn: document.getElementById("zoom-out"),
    zoomInBtn: document.getElementById("zoom-in"),
    viewResetBtn: document.getElementById("view-reset"),
    viewportBadge: document.getElementById("viewport-badge"),
    viewportBadgeText: document.getElementById("viewport-badge-text"),

    playBtn: document.getElementById("play-btn"),
    playIcon: document.getElementById("play-icon"),
    playLabel: document.getElementById("play-label"),
    stepPrevBtn: document.getElementById("step-prev"),
    stepNextBtn: document.getElementById("step-next"),
    scrubber: document.getElementById("scrubber"),
    scrubPct: document.getElementById("scrub-pct"),
    speedSelect: document.getElementById("speed-select"),
    phaseTabs: document.getElementById("phase-tabs"),

    phaseIndex: document.getElementById("phase-index"),
    phaseTitle: document.getElementById("phase-title"),
    phaseDesc: document.getElementById("phase-desc"),
    phaseBreath: document.getElementById("phase-breath"),
    phaseBullets: document.getElementById("phase-bullets"),
    toggleCallouts: document.getElementById("toggle-callouts"),
    toggleMuscles: document.getElementById("toggle-muscles"),
    muscleNote: document.getElementById("muscle-note"),
    faultButtons: document.getElementById("fault-buttons"),
    faultTipBox: document.getElementById("fault-tip-box"),

    standardsTitle: document.getElementById("standards-title"),
    standardsMeta: document.getElementById("standards-meta"),
    standardsGrid: document.getElementById("standards-grid"),
    gymTipText: document.getElementById("gym-tip-text"),
    safetyNoteText: document.getElementById("safety-note-text"),

    weightInput: document.getElementById("weight-input"),
    weightSaveBtn: document.getElementById("weight-save-btn"),
    weightBmiReadout: document.getElementById("weight-bmi-readout"),
    weightRemainReadout: document.getElementById("weight-remain-readout"),
    weightProgressPct: document.getElementById("weight-progress-pct"),
    weightProgressBar: document.getElementById("weight-progress-bar"),
    weightStatusNote: document.getElementById("weight-status-note")
  };

  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.completed && typeof parsed.completed === "object") {
          state.completed = parsed.completed;
        }
        if (typeof parsed.weightJin === "number" && parsed.weightJin >= 70 && parsed.weightJin <= 160) {
          state.weightJin = parsed.weightJin;
        }
      }
    } catch (_) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: state.completed,
        weightJin: state.weightJin
      }));
    } catch (_) {}
  }

  function currentDay() {
    return DATA.days[state.dayIdx] || DATA.days[0];
  }

  function currentExercise() {
    var d = currentDay();
    return d.exercises[state.exIdx] || d.exercises[0];
  }

  function phaseIndexForTime(t) {
    if (t < 0.12 || t >= 0.94) return 0;
    if (t < 0.46) return 1;
    if (t < 0.60) return 2;
    return 3;
  }

  function renderDayTabs() {
    els.dayTabs.innerHTML = "";
    DATA.days.forEach(function (day, idx) {
      var doneCount = 0;
      day.exercises.forEach(function (ex) {
        if (state.completed[ex.id]) doneCount++;
      });

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-tab" + (idx === state.dayIdx ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === state.dayIdx ? "true" : "false");
      btn.innerHTML =
        '<div class="day-tab-top">' +
          '<span class="day-tab-name">' + day.label + '</span>' +
          '<span class="day-tab-count mono">' + doneCount + '/' + day.exercises.length + '</span>' +
        '</div>' +
        '<div class="day-tab-focus">' + day.shortFocus + '</div>';
      btn.addEventListener("click", function () {
        if (state.dayIdx === idx) return;
        state.dayIdx = idx;
        state.exIdx = 0;
        onExerciseChanged();
      });
      els.dayTabs.appendChild(btn);
    });
  }

  function renderDayInfoAndList() {
    var day = currentDay();
    els.dayWarmup.textContent = day.warmup;
    els.dayCardio.textContent = day.cardio;

    var doneCount = 0;
    day.exercises.forEach(function (ex) {
      if (state.completed[ex.id]) doneCount++;
    });
    els.dayProgressText.textContent = "已完成 " + doneCount + " / " + day.exercises.length;

    els.exerciseList.innerHTML = "";
    day.exercises.forEach(function (ex, idx) {
      var isDone = !!state.completed[ex.id];
      var isActive = idx === state.exIdx;

      var card = document.createElement("div");
      card.className = "ex-card" + (isActive ? " is-active" : "") + (isDone ? " is-done" : "");
      card.setAttribute("role", "listitem");
      card.tabIndex = 0;
      card.innerHTML =
        '<div class="ex-card-head">' +
          '<span class="ex-num mono">' + ex.num + '</span>' +
          '<button type="button" class="ex-check-btn' + (isDone ? ' is-checked' : '') + '" title="打卡完成此动作" aria-label="标记完成 ' + ex.name + '">' + (isDone ? "✓" : "") + '</button>' +
        '</div>' +
        '<div class="ex-name">' + ex.name + '</div>' +
        '<div class="ex-meta-row">' +
          '<span class="mono">' + ex.setsReps + '</span>' +
          '<span>' + ex.weight + '</span>' +
        '</div>';

      var checkBtn = card.querySelector(".ex-check-btn");
      checkBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        state.completed[ex.id] = !state.completed[ex.id];
        if (!state.completed[ex.id]) delete state.completed[ex.id];
        saveStorage();
        renderDayTabs();
        renderDayInfoAndList();
      });

      card.addEventListener("click", function () {
        state.exIdx = idx;
        onExerciseChanged();
      });

      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          state.exIdx = idx;
          onExerciseChanged();
        }
      });

      els.exerciseList.appendChild(card);
    });
  }

  function renderLabHeader() {
    var ex = currentExercise();
    var day = currentDay();
    els.labName.textContent = ex.name;
    els.labSetsBadge.textContent = day.label + " · " + ex.setsReps + " · 休" + ex.restSec + "s";
    els.labWeightBadge.textContent = ex.weight;
    els.labMeta.textContent = ex.equipment;

    // Variants
    if (ex.variants && ex.variants.length) {
      els.variantSwitcher.hidden = false;
      els.variantSwitcher.innerHTML = "";
      ex.variants.forEach(function (v) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "variant-btn" + (state.variant === v.id ? " is-active" : "");
        btn.textContent = v.label;
        btn.addEventListener("click", function () {
          state.variant = v.id;
          renderLabHeader();
        });
        els.variantSwitcher.appendChild(btn);
      });
    } else {
      els.variantSwitcher.hidden = true;
      els.variantSwitcher.innerHTML = "";
    }
  }

  function renderPhaseTabs() {
    var ex = currentExercise();
    var pIdx = phaseIndexForTime(state.t);
    els.phaseTabs.innerHTML = "";
    ex.phases.forEach(function (ph, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-tab" + (idx === pIdx ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === pIdx ? "true" : "false");
      btn.innerHTML =
        '<span class="phase-tab-num mono">' + ph.code + '</span>' +
        '<span class="phase-tab-name">' + ph.title + '</span>';
      btn.addEventListener("click", function () {
        state.t = PHASE_STOPS[idx];
        state.playing = false;
        syncPlayButton();
        syncTimeUI();
      });
      els.phaseTabs.appendChild(btn);
    });
  }

  function renderPhaseSidePanel() {
    var ex = currentExercise();
    var pIdx = phaseIndexForTime(state.t);
    var ph = ex.phases[pIdx];

    els.phaseIndex.textContent = ph.code + " / 04";
    els.phaseTitle.textContent = ph.title;
    els.phaseDesc.textContent = ph.desc;
    els.phaseBreath.textContent = ph.breath;

    els.phaseBullets.innerHTML = "";
    ph.bullets.forEach(function (b) {
      var li = document.createElement("li");
      li.textContent = b;
      els.phaseBullets.appendChild(li);
    });

    els.muscleNote.textContent = state.showMuscles
      ? ex.muscleNote
      : "已关闭目标肌群高亮显示，打开开关即可查看重点发力部位。";

    // Highlight active tab without rebuilding every frame
    var tabs = els.phaseTabs.querySelectorAll(".phase-tab");
    tabs.forEach(function (tab, idx) {
      var active = idx === pIdx;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function renderFaultControls() {
    var ex = currentExercise();
    els.faultButtons.innerHTML = "";

    var stdBtn = document.createElement("button");
    stdBtn.type = "button";
    stdBtn.className = "fault-btn" + (state.fault === "standard" ? " is-active" : "");
    stdBtn.textContent = "标准";
    stdBtn.addEventListener("click", function () {
      state.fault = "standard";
      renderFaultControls();
      syncViewportBadge();
    });
    els.faultButtons.appendChild(stdBtn);

    ex.faults.forEach(function (flt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fault-btn is-fault" + (state.fault === flt.id ? " is-active" : "");
      btn.textContent = flt.label;
      btn.addEventListener("click", function () {
        state.fault = flt.id;
        renderFaultControls();
        syncViewportBadge();
      });
      els.faultButtons.appendChild(btn);
    });

    if (state.fault === "standard") {
      els.faultTipBox.hidden = true;
      els.faultTipBox.innerHTML = "";
    } else {
      var activeFault = ex.faults.find(function (f) { return f.id === state.fault; });
      if (activeFault) {
        els.faultTipBox.hidden = false;
        els.faultTipBox.innerHTML =
          "<strong>常见错误 · " + activeFault.label + "</strong>" +
          "<div>" + activeFault.desc + "</div>" +
          "<div style='margin-top:6px;color:#ffd8d8;'><strong>纠正提示：</strong>" + activeFault.fix + "</div>";
      }
    }
  }

  function syncViewportBadge() {
    var ex = currentExercise();
    if (state.fault === "standard") {
      els.viewportBadge.classList.remove("is-fault");
      els.viewportBadgeText.textContent = "标准动作";
    } else {
      var flt = ex.faults.find(function (f) { return f.id === state.fault; });
      els.viewportBadge.classList.add("is-fault");
      els.viewportBadgeText.textContent = "错误示范 · " + (flt ? flt.label : "");
    }
  }

  function renderStandardsSection() {
    var ex = currentExercise();
    els.standardsTitle.textContent = ex.name + " · 动作检查";
    els.standardsMeta.textContent = ex.equipment + " · 建议重量：" + ex.weight;

    els.standardsGrid.innerHTML = "";
    ex.phases.forEach(function (ph) {
      var card = document.createElement("article");
      card.className = "std-card";
      card.innerHTML =
        '<div class="std-tag mono">' + ph.tag + '</div>' +
        '<h3>' + ph.title + '</h3>' +
        '<p>' + ph.desc + " " + ph.bullets.join(" ") + '</p>';
      els.standardsGrid.appendChild(card);
    });

    els.gymTipText.textContent = ex.gymTip;
    els.safetyNoteText.textContent = ex.safetyNote;
  }

  function setPresetActive(mode) {
    els.camPresetBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === mode);
    });
  }

  function onExerciseChanged() {
    var ex = currentExercise();
    state.variant = ex.variants && ex.variants.length ? ex.variants[0].id : "left";
    state.fault = "standard";
    state.t = 0;

    setRestDuration(ex.restSec || 45, false);

    if (scene) {
      scene.setDefaultView(ex.defaultView);
      setPresetActive("oblique");
    }

    renderDayTabs();
    renderDayInfoAndList();
    renderLabHeader();
    renderPhaseTabs();
    renderPhaseSidePanel();
    renderFaultControls();
    syncViewportBadge();
    renderStandardsSection();
    syncTimeUI();
  }

  function syncPlayButton() {
    els.playIcon.textContent = state.playing ? "❚❚" : "▶";
    els.playLabel.textContent = state.playing ? "暂停" : "播放";
  }

  var lastRenderedPhase = -1;
  function syncTimeUI() {
    var pct = Math.round(state.t * 100);
    els.scrubber.value = (state.t * 100).toFixed(1);
    els.scrubPct.textContent = pct + "%";

    var pIdx = phaseIndexForTime(state.t);
    if (pIdx !== lastRenderedPhase) {
      lastRenderedPhase = pIdx;
      renderPhaseSidePanel();
    }
  }

  // Rest Timer
  function formatSec(sec) {
    var s = Math.max(0, Math.round(sec));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (rem < 10 ? "0" : "") + rem;
  }

  function updateRestUI() {
    els.restDisplay.textContent = formatSec(state.restRemaining);
    els.restDisplay.classList.toggle("is-done", state.restRemaining === 0);
    els.restBtnToggle.textContent = state.restRunning ? "暂停" : "开始";
  }

  function stopRestTimer() {
    if (restTimerId) {
      clearInterval(restTimerId);
      restTimerId = null;
    }
    state.restRunning = false;
    updateRestUI();
  }

  function setRestDuration(sec, autoStart) {
    stopRestTimer();
    state.restDefaultSec = sec;
    state.restRemaining = sec;
    updateRestUI();
    if (autoStart) startRestTimer();
  }

  function startRestTimer() {
    if (state.restRunning) return;
    if (state.restRemaining <= 0) state.restRemaining = state.restDefaultSec;
    state.restRunning = true;
    updateRestUI();
    restTimerId = setInterval(function () {
      state.restRemaining--;
      if (state.restRemaining <= 0) {
        state.restRemaining = 0;
        stopRestTimer();
      } else {
        updateRestUI();
      }
    }, 1000);
  }

  // Weight & BMI Tracker
  function updateWeightTrackerUI() {
    var wJin = state.weightJin;
    var kg = wJin * 0.5;
    var hM = DATA.profile.heightCm / 100;
    var bmi = kg / (hM * hM);
    var remain = Math.max(0, wJin - DATA.profile.targetJin);
    var pct = Math.max(0, Math.min(100, ((DATA.profile.startJin - wJin) / (DATA.profile.startJin - DATA.profile.targetJin)) * 100));

    els.weightInput.value = wJin.toFixed(1);
    els.weightBmiReadout.textContent = bmi.toFixed(1);
    els.weightRemainReadout.textContent = remain.toFixed(1) + " 斤";
    els.weightProgressPct.textContent = Math.round(pct) + "%";
    els.weightProgressBar.style.width = pct.toFixed(1) + "%";

    if (wJin > 98) {
      els.weightStatusNote.textContent = "第一阶段适应期：先专注把力量动作做标准、稳定每日蛋白 85–95 g，稳步冲向 98 斤。";
    } else if (wJin > 93) {
      els.weightStatusNote.textContent = "第二阶段塑形期：腰腹与臀腿轮廓正在收紧，保持爬坡快走与渐进加重，稳步迈向 93 斤。";
    } else if (wJin >= 92.4) {
      els.weightStatusNote.textContent = "已进入 93 斤精细评估区！此时 BMI 接近 18.5 健康下限，请结合体脂镜面感与精力经期状况温和调整。";
    } else {
      els.weightStatusNote.textContent = "当前体重已低于 BMI 18.5（92.4 斤），建议优先切换为维持热量 1650–1750 kcal 巩固线条并保障生理期规律。";
    }
  }

  function bindEvents() {
    els.resetDayBtn.addEventListener("click", function () {
      var day = currentDay();
      day.exercises.forEach(function (ex) {
        delete state.completed[ex.id];
      });
      saveStorage();
      renderDayTabs();
      renderDayInfoAndList();
    });

    els.camPresetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-view");
        if (scene) scene.setPreset(mode);
        setPresetActive(mode);
      });
    });

    els.zoomOutBtn.addEventListener("click", function () {
      if (scene) scene.zoomBy(-0.14);
    });
    els.zoomInBtn.addEventListener("click", function () {
      if (scene) scene.zoomBy(0.14);
    });
    els.viewResetBtn.addEventListener("click", function () {
      if (scene) scene.resetView();
      setPresetActive("oblique");
    });

    els.playBtn.addEventListener("click", function () {
      state.playing = !state.playing;
      syncPlayButton();
    });

    els.stepPrevBtn.addEventListener("click", function () {
      var cur = phaseIndexForTime(state.t);
      var prev = (cur + 3) % 4;
      state.t = PHASE_STOPS[prev];
      state.playing = false;
      syncPlayButton();
      syncTimeUI();
    });

    els.stepNextBtn.addEventListener("click", function () {
      var cur = phaseIndexForTime(state.t);
      var next = (cur + 1) % 4;
      state.t = PHASE_STOPS[next];
      state.playing = false;
      syncPlayButton();
      syncTimeUI();
    });

    els.scrubber.addEventListener("input", function () {
      state.t = parseFloat(els.scrubber.value) / 100;
      state.playing = false;
      syncPlayButton();
      syncTimeUI();
    });

    els.speedSelect.addEventListener("change", function () {
      state.speed = parseFloat(els.speedSelect.value) || 0.75;
    });

    els.toggleCallouts.addEventListener("change", function () {
      state.showCallouts = els.toggleCallouts.checked;
    });

    els.toggleMuscles.addEventListener("change", function () {
      state.showMuscles = els.toggleMuscles.checked;
      renderPhaseSidePanel();
    });

    els.restBtn45.addEventListener("click", function () { setRestDuration(45, true); });
    els.restBtn60.addEventListener("click", function () { setRestDuration(60, true); });
    els.restBtnToggle.addEventListener("click", function () {
      if (state.restRunning) stopRestTimer();
      else startRestTimer();
    });
    els.restBtnReset.addEventListener("click", function () {
      setRestDuration(state.restDefaultSec, false);
    });

    els.weightSaveBtn.addEventListener("click", function () {
      var val = parseFloat(els.weightInput.value);
      if (!isNaN(val) && val >= 70 && val <= 160) {
        state.weightJin = Math.round(val * 10) / 10;
        saveStorage();
        updateWeightTrackerUI();
      }
    });

    els.weightInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") els.weightSaveBtn.click();
    });

    window.addEventListener("keydown", function (e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === " " && document.activeElement.tagName !== "BUTTON") {
        e.preventDefault();
        state.playing = !state.playing;
        syncPlayButton();
      } else if (e.key === "ArrowLeft") {
        els.stepPrevBtn.click();
      } else if (e.key === "ArrowRight") {
        els.stepNextBtn.click();
      }
    });
  }

  function tick(now) {
    if (!lastTime) lastTime = now;
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (state.playing) {
      // Base 1x cycle duration = 3.2 seconds
      state.t = (state.t + (dt * state.speed) / 3.2) % 1;
      syncTimeUI();
    }

    var ex = currentExercise();
    var pIdx = phaseIndexForTime(state.t);
    var pose = POSES.getPose(ex.id, state.t, state.variant, state.fault);

    scene.render({
      pose: pose,
      muscles: ex.muscles,
      showMuscles: state.showMuscles,
      showCallouts: state.showCallouts,
      callouts: ex.phases[pIdx].callouts,
      isFault: state.fault !== "standard"
    });

    requestAnimationFrame(tick);
  }

  function init() {
    loadStorage();
    els.totalCount.textContent = DATA.totalCount + " 项小健身房动作";
    scene = SCENE_MOD.create(els.canvas);
    bindEvents();
    onExerciseChanged();
    syncPlayButton();
    updateWeightTrackerUI();
    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
