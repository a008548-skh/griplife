/* GripLife AI Sense — Interactive Presentation Logic */
(function () {
  "use strict";

  /* ==================== 1. SCROLL PROGRESS & ACTIVE NAV ==================== */
  const scrollBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function updateScrollUI() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (scrollBar) scrollBar.style.width = pct.toFixed(1) + "%";

    let currentId = "";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 130) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ==================== 2. PERSONA CARDS (SLIDE 02) ==================== */
  const personaCards = document.querySelectorAll("#personaStack .persona-card");
  personaCards.forEach((card) => {
    card.addEventListener("click", () => {
      personaCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
  });

  /* ==================== 3. HOSPITAL FUNNEL SIMULATOR (SLIDE 04) ==================== */
  const sliderDischarges = document.getElementById("sliderDischarges");
  const sliderConsent = document.getElementById("sliderConsent");

  function updateFunnel() {
    const monthly = Number(sliderDischarges.value);
    const consentPct = Number(sliderConsent.value);
    const annual = monthly * 12;
    const handLimited = Math.round(monthly * 0.5);
    const eligible = Math.round(handLimited * 0.6);
    const enrolled = Math.max(1, Math.round(eligible * (consentPct / 100)));
    const monthsTo20 = Math.ceil(20 / enrolled);
    const totalTrialMonths = monthsTo20 + 6;

    document.getElementById("valDischarges").textContent = monthly + " 人";
    document.getElementById("valConsent").textContent = consentPct + "%";
    document.getElementById("funnelAnnualText").textContent = "每年約 " + annual + " 人";
    document.getElementById("funnelMonthlyText").textContent = "每月約 " + monthly + " 人出院";
    document.getElementById("fStep1").textContent = monthly + " 人";
    document.getElementById("fStep2").textContent = handLimited + " 人";
    document.getElementById("fStep3").textContent = eligible + " 人";
    document.getElementById("fStep4").textContent = "約 " + enrolled + " 人";
    document.getElementById("fStep4Sub").textContent = "同意參加（約 " + consentPct + "%）";
    document.getElementById("fBar2").style.width = Math.round((handLimited / monthly) * 100) + "%";
    document.getElementById("fBar3").style.width = Math.round((eligible / monthly) * 100) + "%";
    document.getElementById("fBar4").style.width = Math.max(8, Math.round((enrolled / monthly) * 100)) + "%";
    document.getElementById("valRecruitMonths").textContent =
      "約 " + monthsTo20 + " 個月收案（全程約 " + totalTrialMonths + " 個月）";
  }

  sliderDischarges.addEventListener("input", updateFunnel);
  sliderConsent.addEventListener("input", updateFunnel);
  document.getElementById("btnResetFunnel").addEventListener("click", () => {
    sliderDischarges.value = 50;
    sliderConsent.value = 50;
    updateFunnel();
  });
  updateFunnel();

  /* ==================== 4. MODULE EXPLORER (SLIDE 05) ==================== */
  const moduleData = {
    pinch: {
      title: "捏握模組（標準款即標配）",
      badge: "目前顯示：捏握模組",
      img: "assets/image3.jpeg",
      alt: "GripLife 共用感測主機裝載捏握模組概念圖",
      desc: "對應拿取杯子、扣鈕扣與抓握物品等基礎生活動作，透過握力感測器量化施力大小（N）與維持秒數，協助病人建立穩定抓握控制。",
      chips: ["量測：握力 / 持續時間", "機構物料估算：NT$ 350", "適用：標準 / 進階 / 旗艦"]
    },
    rotate: {
      title: "旋轉模組（模擬轉開醬油瓶與門把）",
      badge: "目前顯示：旋轉模組（綠蓋旋鈕）",
      img: "assets/module_rotate.jpg",
      alt: "GripLife 共用感測主機裝載綠蓋旋轉模組概念圖",
      desc: "針對日常開瓶蓋、旋鈕等旋前／旋後動作，結合六軸 IMU 與旋轉阻力機構，客觀量測扭力與旋轉角度。",
      chips: ["量測：扭力 / 旋轉角度", "機構物料估算：NT$ 550", "適用：進階 / 旗艦"]
    },
    utensil: {
      title: "餐具模組（模擬日常進食控制）",
      badge: "目前顯示：餐具模組（空匙練習）",
      img: "assets/module_utensil.jpg",
      alt: "GripLife 共用感測主機裝載不鏽鋼湯匙餐具模組概念圖",
      desc: "協助練習持湯匙與穩定手腕姿態，採用安全空匙練習模式，偵測握力與姿態傾斜變化，幫助病人逐步找回自主進食信心。",
      chips: ["量測：握力 / 姿態穩定", "機構物料估算：NT$ 350", "適用：進階 / 旗艦"]
    },
    ppg: {
      title: "PPG 心率趨勢與五語安全提示（全系列共用）",
      badge: "目前顯示：主機指示燈・心率與五語提示",
      img: "assets/image2.jpeg",
      alt: "GripLife 主機頂部狀態指示燈與腕帶握持概念圖",
      desc: "於練習組間靜止、訊號有效時量測心率趨勢作為安全參考（非診斷或急救）；整合國、台、英、越、印尼五語提示與低電量提醒。",
      chips: ["組間靜止量測", "五語語音＋圖文", "安全核心永久免費"]
    }
  };

  // Preload module images for instant switching
  Object.values(moduleData).forEach((m) => {
    const pre = new Image();
    pre.src = m.img;
  });

  const modBtns = document.querySelectorAll("#moduleTabs .module-btn");
  const modBox = document.getElementById("moduleDetailBox");
  const modPhoto = document.getElementById("modulePhoto");
  const modPhotoBadge = document.getElementById("modulePhotoBadge");

  modBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const info = moduleData[btn.dataset.mod];
      modBox.innerHTML =
        "<h4>" + info.title + "</h4>" +
        '<p style="margin:0;color:#d8ece8;">' + info.desc + "</p>" +
        '<div class="module-chips">' +
        info.chips.map((c) => '<span class="chip">' + c + "</span>").join("") +
        "</div>";
      if (modPhoto) {
        modPhoto.classList.add("is-swapping");
        setTimeout(() => {
          modPhoto.src = info.img;
          modPhoto.alt = info.alt;
          if (modPhotoBadge) modPhotoBadge.textContent = info.badge;
          modPhoto.classList.remove("is-swapping");
        }, 120);
      }
    });
  });

  /* ==================== 5. 14-DAY INTERACTIVE TREND CHART (SLIDE 08) ==================== */
  const trendPoints = [
    { d: "12/1", v: 18.0, note: "正常基準：捏握模組完成 3 回合，無不適回報。" },
    { d: "12/2", v: 18.4, note: "穩定維持：早餐後準時完成練習。" },
    { d: "12/3", v: 19.0, note: "微幅進步：持續抓握時間穩定。" },
    { d: "12/4", v: 18.7, note: "正常波動：完成 3 回合。" },
    { d: "12/5", v: 19.5, note: "表現良好：家屬傳送鼓勵訊息。" },
    { d: "12/6", v: 19.8, note: "維持高檔：與基準相比穩定上升。" },
    { d: "12/7", v: 20.0, note: "本週高點：完成全部設定目標。" },
    { d: "12/8", v: 15.0, alert: true, note: "偏低警示起點：出力較前週均值明顯下滑，系統開始累計連續觀察。" },
    { d: "12/9", v: 13.5, alert: true, note: "連續第 2 日偏低：建議追蹤睡眠、疼痛或用藥變化。" },
    { d: "12/10", v: 14.0, alert: true, note: "連續第 3 日偏低：候選 AI 標記「需人工覆核」，由治療師聯繫確認（假想情境）。" },
    { d: "12/11", v: 16.0, note: "治療師覆核調整目標後，逐步回升。" },
    { d: "12/12", v: 18.0, note: "恢復至原本水準，病人回報手部疲倦感減輕。" },
    { d: "12/13", v: 19.5, note: "穩定回升：完成 3 回合練習。" },
    { d: "12/14", v: 20.5, note: "重回穩定進步趨勢。" }
  ];

  function renderTrendChart(activeIdx) {
    const svg = document.getElementById("trendChartSvg");
    const W = 680, H = 310;
    const padL = 44, padR = 24, padT = 22, padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xAt = (i) => padL + (i / (trendPoints.length - 1)) * plotW;
    const yAt = (v) => padT + plotH - (v / 25) * plotH;

    let html = "";
    // Highlight band 12/8 - 12/10 (indices 7 to 9)
    const bandX1 = xAt(7) - 16;
    const bandX2 = xAt(9) + 16;
    html += `<rect x="${bandX1}" y="${padT}" width="${bandX2 - bandX1}" height="${plotH}" rx="8" fill="#fdeceb" opacity="0.85"></rect>`;
    html += `<text x="${(bandX1 + bandX2) / 2}" y="${padT + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#c83e3b">關注區段 12/8–12/10</text>`;

    // Horizontal grid
    [0, 5, 10, 15, 20, 25].forEach((val) => {
      const y = yAt(val);
      html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#dbe7e5" stroke-width="1" />`;
      html += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="12" fill="#5b7278">${val}</text>`;
    });

    // Smooth path
    const pathD = trendPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${xAt(i).toFixed(1)} ${yAt(p.v).toFixed(1)}`).join(" ");
    html += `<path d="${pathD}" fill="none" stroke="#007a70" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />`;

    // Dots & X labels
    trendPoints.forEach((p, i) => {
      const cx = xAt(i);
      const cy = yAt(p.v);
      const isActive = i === activeIdx;
      const fill = p.alert ? "#c83e3b" : "#007a70";
      html += `<text x="${cx}" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="${isActive ? 800 : 500}" fill="${isActive ? "#102a33" : "#647a80"}">${p.d}</text>`;
      html += `<g class="trend-dot" data-idx="${i}" style="cursor:pointer;">
        <circle cx="${cx}" cy="${cy}" r="14" fill="transparent" />
        <circle cx="${cx}" cy="${cy}" r="${isActive ? 7.5 : 5}" fill="${fill}" stroke="#fff" stroke-width="2.2" />
        ${isActive ? `<text x="${cx}" y="${cy - 13}" text-anchor="middle" font-size="12" font-weight="800" fill="${fill}">${p.v.toFixed(1)} N</text>` : ""}
      </g>`;
    });

    svg.innerHTML = html;
    svg.querySelectorAll(".trend-dot").forEach((g) => {
      g.addEventListener("click", () => {
        const idx = Number(g.dataset.idx);
        selectTrendPoint(idx);
      });
    });
  }

  function selectTrendPoint(idx) {
    renderTrendChart(idx);
    const p = trendPoints[idx];
    document.getElementById("trendSelectedLabel").textContent = `已選取：${p.d}（${p.v.toFixed(1)} N）`;
    const titleEl = document.getElementById("trendCardTitle");
    const bodyEl = document.getElementById("trendCardBody");
    if (p.alert) {
      titleEl.textContent = `${p.d}（${p.v.toFixed(1)} N）— 12/8–12/10 出力偏低`;
      bodyEl.innerHTML = `
        <p>${p.note}</p>
        <p><strong>值得回溯：</strong>對照藥物調整、睡眠不足、疼痛及身體不適、特殊事件。</p>
        <p><strong>確認訓練條件：</strong>任務或設備模組有無改變。</p>
        <p style="margin-bottom:0;"><strong>人工覆核：</strong>治療師了解可能因素再決定重新評估、調整目標設定。</p>`;
    } else {
      titleEl.textContent = `${p.d}（平均出力 ${p.v.toFixed(1)} N）`;
      bodyEl.innerHTML = `
        <p>${p.note}</p>
        <p class="muted" style="margin-bottom:0;">點擊圖上紅色區段（12/8–12/10）可檢視異常回溯與治療師人工覆核指引。</p>`;
    }
  }
  renderTrendChart(8);

  /* ==================== 6. INTERACTIVE PHONE APP SIMULATOR (SLIDE 10) ==================== */
  const appState = {
    step: 0,
    lang: "tw",
    voiceOn: true,
    timeSlot: "breakfast",
    rounds: 1,
    paused: false,
    sentMsg: "媽，今天很棒！"
  };

  const i18n = {
    zh: {
      setting: "設定", chooseLang: "練習提示語言", voice: "語音", syncDesc: "同步顯示文字與圖示",
      greeting: "王阿嬤，早安", todayTitle: "今天練一下手", whenQ: "什麼時候練比較方便？",
      breakfast: "早餐後", dinner: "晚餐後", agreedPrefix: "約好", agreedSuffix: "練",
      remindSub: "提醒可以延後，也可以關掉", startBtn: "開始練習", hrBtn: "量心率",
      mealBtn: "記錄今天吃飯", unwellBtn: "我不舒服",
      afterHint: "練完再量一次", unwellShort: "不舒服",
      tiredTitle: "手累了，今天到這裡", inProgTitle: "穩定握住，做得很棒",
      roundSuccess: "回合成功", restMsg: "休息是對的，提早結束不會扣分。",
      addRound: "完成一回合（+1）", doneBtn: "完成",
      daughterPhone: "女兒的手機", momWeek: "媽媽這週練了 6 天",
      todaySummary: "今天完成 3 回合，沒有異常。", cheerLabel: "幫她加油",
      cheers: ["媽，今天很棒！", "週末一起煮湯", "慢慢來，不急"], sentTag: "已經送出"
    },
    tw: {
      setting: "設定（台語語音）", chooseLang: "練習提示語言", voice: "台語語音", syncDesc: "同步顯示文字與圖示",
      greeting: "王阿嬤，熬早", todayTitle: "今仔日來練一下手", whenQ: "啥物時陣練較方便？",
      breakfast: "食早頓了後", dinner: "食暗頓了後", agreedPrefix: "約好", agreedSuffix: "來練",
      remindSub: "提醒會當延後，嘛會當關掉", startBtn: "開始練習", hrBtn: "量心律",
      mealBtn: "記錄今仔日食飯", unwellBtn: "我無爽快",
      afterHint: "練完閣量一擺", unwellShort: "無爽快",
      tiredTitle: "手忝矣，今仔日到遮", inProgTitle: "慢慢仔捏，真讚喔",
      roundSuccess: "回合成功", restMsg: "歇睏是著的，提早結束袂扣分。",
      addRound: "完成一回合（+1）", doneBtn: "完成",
      daughterPhone: "女兒的手機", momWeek: "媽媽這週練了 6 天",
      todaySummary: "今天完成 3 回合，沒有異常。", cheerLabel: "幫她加油",
      cheers: ["媽，今天很棒！", "週末一起煮湯", "慢慢來，不急"], sentTag: "已經送出"
    },
    en: {
      setting: "Settings", chooseLang: "Prompt Language", voice: "Voice", syncDesc: "Sync text & icons",
      greeting: "Good morning, Grandma Wang", todayTitle: "Let's practice today", whenQ: "When is best for you?",
      breakfast: "After Breakfast", dinner: "After Dinner", agreedPrefix: "Scheduled: ", agreedSuffix: "",
      remindSub: "You can snooze or turn off reminders", startBtn: "Start Practice", hrBtn: "Check Pulse Trend",
      mealBtn: "Log Today's Meal", unwellBtn: "I feel unwell",
      afterHint: "Check again after session", unwellShort: "Unwell",
      tiredTitle: "Hand tired? Let's stop here", inProgTitle: "Great steady grip!",
      roundSuccess: "Rounds Done", restMsg: "Resting is right — stopping early never loses points.",
      addRound: "Complete 1 Round (+1)", doneBtn: "Finish",
      daughterPhone: "Daughter's Phone", momWeek: "Mom practiced 6 days this week",
      todaySummary: "Completed 3 rounds today, no alerts.", cheerLabel: "Send encouragement",
      cheers: ["Mom, great job today!", "Let's make soup this weekend", "Take your time, no rush"], sentTag: "Sent"
    },
    vi: {
      setting: "Cài đặt", chooseLang: "Ngôn ngữ hướng dẫn", voice: "Giọng nói", syncDesc: "Hiển thị chữ & biểu tượng",
      greeting: "Chào buổi sáng bà Vương", todayTitle: "Hôm nay tập tay nhé", whenQ: "Lúc nào tập tiện nhất?",
      breakfast: "Sau bữa sáng", dinner: "Sau bữa tối", agreedPrefix: "Đã hẹn: ", agreedSuffix: "",
      remindSub: "Có thể hoãn hoặc tắt nhắc nhở", startBtn: "Bắt đầu tập", hrBtn: "Đo nhịp tim",
      mealBtn: "Ghi nhận bữa ăn", unwellBtn: "Tôi thấy không khỏe",
      afterHint: "Đo lại sau khi tập", unwellShort: "Mệt",
      tiredTitle: "Mỏi tay rồi, dừng ở đây nhé", inProgTitle: "Nắm chắc rất tốt!",
      roundSuccess: "Hiệp hoàn thành", restMsg: "Nghỉ ngơi là đúng, dừng sớm không bị trừ điểm.",
      addRound: "Hoàn thành 1 hiệp (+1)", doneBtn: "Hoàn tất",
      daughterPhone: "Điện thoại con gái", momWeek: "Mẹ đã tập 6 ngày tuần này",
      todaySummary: "Hôm nay xong 3 hiệp, bình thường.", cheerLabel: "Gửi lời động viên",
      cheers: ["Mẹ giỏi lắm!", "Cuối tuần nấu canh nhé", "Cứ từ từ, không vội"], sentTag: "Đã gửi"
    },
    id: {
      setting: "Pengaturan", chooseLang: "Bahasa Panduan", voice: "Suara", syncDesc: "Teks & ikon sinkron",
      greeting: "Selamat pagi, Nenek Wang", todayTitle: "Mari latihan tangan", whenQ: "Kapan paling nyaman?",
      breakfast: "Setelah Sarapan", dinner: "Setelah Makan Malam", agreedPrefix: "Dijadwalkan: ", agreedSuffix: "",
      remindSub: "Pengingat bisa ditunda atau dimatikan", startBtn: "Mulai Latihan", hrBtn: "Cek Tren Detak",
      mealBtn: "Catat Makan Hari Ini", unwellBtn: "Saya kurang enak badan",
      afterHint: "Cek lagi setelah selesai", unwellShort: "Tidak nyaman",
      tiredTitle: "Tangan lelah? Cukup hari ini", inProgTitle: "Genggaman sangat stabil!",
      roundSuccess: "Ronde Selesai", restMsg: "Istirahat itu benar, berhenti lebih awal tidak mengurangi nilai.",
      addRound: "Selesaikan 1 Ronde (+1)", doneBtn: "Selesai",
      daughterPhone: "Ponsel Putri", momWeek: "Ibu latihan 6 hari minggu ini",
      todaySummary: "Selesai 3 ronde hari ini, normal.", cheerLabel: "Beri semangat",
      cheers: ["Ibu hebat hari ini!", "Akhir pekan masak sup yuk", "Pelan-pelan saja, santai"], sentTag: "Terkirim"
    }
  };

  function showAppToast(msg) {
    const area = document.getElementById("phoneToastArea");
    area.innerHTML = `<div class="app-toast">${msg}</div>`;
  }

  function renderPhoneApp() {
    const t = i18n[appState.lang];
    const box = document.getElementById("phoneScreenContent");
    document.querySelectorAll("#phoneStepTabs .phone-step-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.step) === appState.step);
    });

    if (appState.step === 0) {
      const langs = [
        ["zh", "國語"],
        ["tw", "台語"],
        ["en", "English"],
        ["vi", "Tiếng Việt"],
        ["id", "Indonesia"]
      ];
      box.innerHTML = `
        <div style="font-size:0.8rem;color:#5a7076;">${t.setting}</div>
        <h3 style="margin:4px 0 14px;color:var(--navy-900);font-size:1.25rem;">${t.chooseLang}</h3>
        ${langs.map(([code, label]) =>
          `<button type="button" class="app-btn ${appState.lang === code ? "selected-amber" : ""}" data-lang="${code}">${label}</button>`
        ).join("")}
        <div style="background:#fff;border-radius:14px;padding:12px 14px;margin-top:12px;display:flex;justify-content:space-between;align-items:center;border:1px solid #d9e6e4;">
          <div>
            <strong style="font-size:0.9rem;">${t.voice}</strong>
            <div style="font-size:0.75rem;color:#62787e;">${t.syncDesc}</div>
          </div>
          <button type="button" id="btnToggleVoice" class="btn btn-sm ${appState.voiceOn ? "btn-primary" : "btn-outline"}">${appState.voiceOn ? "開" : "關"}</button>
        </div>
      `;
      box.querySelectorAll("[data-lang]").forEach((b) => {
        b.addEventListener("click", () => {
          appState.lang = b.dataset.lang;
          renderPhoneApp();
          showAppToast("已切換提示語言為「" + b.textContent + "」，所有介面文字同步更新。");
        });
      });
      box.querySelector("#btnToggleVoice").addEventListener("click", () => {
        appState.voiceOn = !appState.voiceOn;
        renderPhoneApp();
        showAppToast(appState.voiceOn ? "已開啟語音引導與低電量播報。" : "已切換為靜音文字／圖示引導模式。");
      });
    } else if (appState.step === 1) {
      const slotLabel = appState.timeSlot === "breakfast" ? t.breakfast : t.dinner;
      box.innerHTML = `
        <div style="font-size:0.82rem;color:#5a7076;">${t.greeting}</div>
        <h3 style="margin:4px 0 6px;color:var(--navy-900);font-size:1.28rem;">${t.todayTitle}</h3>
        <div style="font-size:0.84rem;margin-bottom:10px;">${t.whenQ}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
          <button type="button" class="app-btn ${appState.timeSlot === "breakfast" ? "selected-amber" : ""}" data-slot="breakfast" style="margin:0;padding:9px;">${t.breakfast}</button>
          <button type="button" class="app-btn ${appState.timeSlot === "dinner" ? "selected-amber" : ""}" data-slot="dinner" style="margin:0;padding:9px;">${t.dinner}</button>
        </div>
        <div style="background:#fff;border-radius:12px;padding:12px;margin-bottom:14px;border:1px solid #dfeae8;">
          <strong style="font-size:0.88rem;">${t.agreedPrefix}${slotLabel}${t.agreedSuffix}</strong>
          <div style="font-size:0.78rem;color:#62787e;margin-top:2px;">${t.remindSub}</div>
        </div>
        <button type="button" class="app-btn primary-teal" id="btnStartEx">${t.startBtn}</button>
        <button type="button" class="app-btn" id="btnCheckHR">${t.hrBtn}</button>
        <button type="button" class="app-btn" id="btnLogMeal">${t.mealBtn}</button>
        <button type="button" class="app-btn danger-outline" id="btnUnwellPre">${t.unwellBtn}</button>
      `;
      box.querySelectorAll("[data-slot]").forEach((b) => {
        b.addEventListener("click", () => {
          appState.timeSlot = b.dataset.slot;
          renderPhoneApp();
          showAppToast("已更新約定時段（實施意圖助推），提醒可隨時延後或關閉。");
        });
      });
      box.querySelector("#btnStartEx").addEventListener("click", () => {
        appState.rounds = 1;
        appState.paused = false;
        appState.step = 2;
        renderPhoneApp();
        showAppToast("已透過 BLE 連線握把並確認捏握模組鎖定，進入練習！");
      });
      box.querySelector("#btnCheckHR").addEventListener("click", () => {
        showAppToast("❤️ 靜止 PPG 心率趨勢：74 bpm（訊號有效・僅供趨勢參考，非醫療診斷）。");
      });
      box.querySelector("#btnLogMeal").addEventListener("click", () => {
        showAppToast("🥄 已記錄今日自主用餐生活任務！將彙整至每週進度。");
      });
      box.querySelector("#btnUnwellPre").addEventListener("click", () => {
        showAppToast("🛑 安全優先：已暫停今日練習並記錄不適回報；若疼痛 ≥ 4 分將通知治療師覆核。");
      });
    } else if (appState.step === 2) {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:0.8rem;color:#5a7076;">${t.afterHint}</span>
          <button type="button" id="btnUnwellMid" class="btn btn-outline btn-sm" style="color:var(--rose-600);border-color:#e8b9b7;">${t.unwellShort}</button>
        </div>
        <h3 style="margin:6px 0 8px;color:var(--navy-900);font-size:1.22rem;">${appState.paused || appState.rounds >= 2 ? t.tiredTitle : t.inProgTitle}</h3>
        <div style="font-size:2.9rem;font-weight:900;color:var(--navy-900);line-height:1.1;margin:10px 0 4px;">${appState.rounds} / 2</div>
        <div style="font-size:0.9rem;font-weight:700;color:var(--teal-700);margin-bottom:14px;">${t.roundSuccess}</div>
        <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:18px;border:1px solid #dfeae8;font-size:0.88rem;">
          ${t.restMsg}
        </div>
        ${appState.rounds < 2 && !appState.paused ? `<button type="button" class="app-btn selected-amber" id="btnAddRound">${t.addRound}</button>` : ""}
        <button type="button" class="app-btn primary-teal" id="btnDoneEx">${t.doneBtn}</button>
      `;
      const addBtn = box.querySelector("#btnAddRound");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          appState.rounds = Math.min(2, appState.rounds + 1);
          renderPhoneApp();
          showAppToast("🎉 完成第 2 回合！規則回饋：今日達標，請休息並補水。");
        });
      }
      box.querySelector("#btnUnwellMid").addEventListener("click", () => {
        appState.paused = true;
        renderPhoneApp();
        showAppToast("🛑 已啟動不適即停規則！提早休息不會扣分，系統已記錄本次事件。");
      });
      box.querySelector("#btnDoneEx").addEventListener("click", () => {
        appState.step = 3;
        renderPhoneApp();
        showAppToast("✅ 練習紀錄已安全加密暫存，經同意後同步週成果至家屬端。");
      });
    } else {
      box.innerHTML = `
        <div style="font-size:0.8rem;color:#5a7076;">${t.daughterPhone}</div>
        <h3 style="margin:4px 0 10px;color:var(--navy-900);font-size:1.22rem;">${t.momWeek}</h3>
        <div style="background:#fff;border-radius:12px;padding:12px;margin-bottom:14px;border:1px solid #dfeae8;font-size:0.86rem;">
          ${t.todaySummary}
        </div>
        <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">${t.cheerLabel}</div>
        ${t.cheers.map((msg) =>
          `<button type="button" class="app-btn ${appState.sentMsg === msg ? "selected-amber" : ""}" data-cheer="${msg}">${msg}</button>`
        ).join("")}
        <div style="margin-top:10px;background:#fff;border-radius:12px;padding:10px 14px;font-size:0.84rem;color:var(--teal-700);font-weight:700;border:1px solid #dfeae8;">
          ✓ ${t.sentTag}：${appState.sentMsg}
        </div>
      `;
      box.querySelectorAll("[data-cheer]").forEach((b) => {
        b.addEventListener("click", () => {
          appState.sentMsg = b.dataset.cheer;
          renderPhoneApp();
          showAppToast("💌 已將鼓勵訊息送達王阿嬤的 App！正向社會支持能有效提升練習持續率。");
        });
      });
    }
  }

  window.setAppStep = function (stepIdx) {
    appState.step = stepIdx;
    renderPhoneApp();
  };
  document.querySelectorAll("#phoneStepTabs .phone-step-btn").forEach((btn) => {
    btn.addEventListener("click", () => window.setAppStep(Number(btn.dataset.step)));
  });
  renderPhoneApp();

  /* ==================== 7. GENERIC TAB BARS & ACCORDIONS ==================== */
  document.querySelectorAll(".tab-bar").forEach((bar) => {
    const btns = Array.from(bar.querySelectorAll(".tab-btn"));
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => {
          b.classList.remove("active");
          const panel = document.getElementById("tab-" + b.dataset.tab);
          if (panel) panel.classList.remove("active");
        });
        btn.classList.add("active");
        const target = document.getElementById("tab-" + btn.dataset.tab);
        if (target) target.classList.add("active");
      });
    });
  });

  document.querySelectorAll(".accordion-header").forEach((hdr) => {
    hdr.addEventListener("click", () => {
      hdr.parentElement.classList.toggle("open");
    });
  });

  /* ==================== 8. DATA PIPELINE (SLIDE 12) ==================== */
  const pipeDetails = [
    "<strong>Stage 1（握把端感測）：</strong>僅採集復健所需之力道、角度與組間靜止 PPG 訊號，搭配模組鎖定與校正檢查，不可靠訊號直接排除。",
    "<strong>Stage 2（手機 App 端）：</strong>BLE 加密傳輸、支援居家無網路離線暫存，並直接於端側執行固定規則安全提示與五語播報。",
    "<strong>Stage 3（院內端伺服器）：</strong>採用假名 ID、原始資料與摘要分存、權限控管與存取稽核；院內介接規劃採 HL7 FHIR 標準。",
    "<strong>Stage 4（治療師工作台）：</strong>檢視每週摘要與 AI 標記之需重評個案，任何訓練目標調整均須由治療師人工覆核並核准。"
  ];
  const pipeSteps = document.querySelectorAll("#dataPipeline .pipe-step");
  pipeSteps.forEach((el) => {
    el.addEventListener("click", () => {
      pipeSteps.forEach((s) => s.classList.remove("active"));
      el.classList.add("active");
      document.getElementById("pipeDetailBox").innerHTML = pipeDetails[Number(el.dataset.pipe)];
    });
  });

  /* ==================== 9. GOVERNANCE TRAFFIC LIGHTS (SLIDE 13) ==================== */
  const lightOutputs = {
    green: "<strong>🟢 綠燈・正常監控中：</strong>固定規則回饋運作正常，感測品質通過檢查，每日練習摘要照常歸檔。",
    yellow: "<strong>🟡 黃燈・專業介入派案：</strong>AI 標記連續趨勢異常（需重評），已派發復健治療師於 <strong>1 個工作天內</strong>聯繫覆核；若逾時未處理將自動升級轉交組長。",
    red: "<strong>🔴 紅燈・安全鎖定與通報：</strong>偵測到重大安全異常、規則失效或個資風險，系統已<strong>立即停用相關功能</strong>並啟動院方治理委員會應變通報流程。"
  };
  const lightBtns = document.querySelectorAll("#trafficLightGroup .light-btn");
  lightBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      lightBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("lightSimOutput").innerHTML = lightOutputs[btn.dataset.light];
    });
  });

  /* ==================== 10. DEALER PAYBACK SIMULATOR (SLIDE 17) ==================== */
  const sliderSell = document.getElementById("sliderSellThrough");

  function updateDealerSim() {
    const pct = Number(sliderSell.value);
    const wholesale = 27.54;
    const fullRetail = 41.70;
    const rev = fullRetail * (pct / 100);
    const delta = rev - wholesale;
    const units = Math.round(30 * (pct / 100));

    document.getElementById("valSellThrough").textContent = `${pct}%（約 ${units} 套）`;
    document.getElementById("dealerRevVal").textContent = rev.toFixed(2) + " 萬";
    document.getElementById("dealerDeltaVal").textContent = (delta >= 0 ? "+" : "") + delta.toFixed(2) + " 萬";

    const deltaCard = document.getElementById("dealerDeltaCard");
    const deltaNote = document.getElementById("dealerDeltaNote");
    deltaCard.className = "card " + (delta >= 0 ? "card-mint" : "card-rose");
    if (delta < -0.05) {
      deltaNote.textContent = "尚未完全回收進貨款（仍有未售庫存）";
    } else if (pct < 100) {
      deltaNote.textContent = "已回收首批進貨款後之正現金差額";
    } else {
      deltaNote.textContent = "全數成交時的商品毛利（34.0% 毛利率）";
    }

    // Draw SVG bar comparison (50%, current, 70%, 100%)
    const svg = document.getElementById("dealerChartSvg");
    const scenarios = [
      { label: "售出 50%", val: 20.85, current: false },
      { label: `目前 ${pct}%`, val: rev, current: true },
      { label: "售出 70%", val: 29.19, current: false },
      { label: "售出 100%", val: 41.70, current: false }
    ];
    const W = 720, H = 220, padL = 48, padR = 24, padT = 26, padB = 34;
    const plotH = H - padT - padB;
    const maxV = 45;
    const yAt = (v) => padT + plotH - (v / maxV) * plotH;

    let sHtml = "";
    [0, 15, 30, 45].forEach((v) => {
      const y = yAt(v);
      sHtml += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e1ecea" />`;
      sHtml += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#637a80">${v}萬</text>`;
    });

    // Wholesale reference line (27.54萬)
    const yCost = yAt(wholesale);
    sHtml += `<line x1="${padL}" y1="${yCost}" x2="${W - padR}" y2="${yCost}" stroke="#c83e3b" stroke-width="2" stroke-dasharray="6,4" />`;
    sHtml += `<text x="${W - padR}" y="${yCost - 6}" text-anchor="end" font-size="11" font-weight="800" fill="#c83e3b">首批進貨款 27.54 萬（約 66% 回收）</text>`;

    const colW = (W - padL - padR) / scenarios.length;
    scenarios.forEach((sc, i) => {
      const x = padL + i * colW + colW * 0.22;
      const bw = colW * 0.56;
      const y = yAt(sc.val);
      const bh = padT + plotH - y;
      const color = sc.current ? "#e8a445" : (sc.val >= wholesale ? "#007a70" : "#6b8a94");
      sHtml += `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(2, bh)}" rx="6" fill="${color}" />`;
      sHtml += `<text x="${x + bw / 2}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="#102a33">${sc.val.toFixed(2)}萬</text>`;
      sHtml += `<text x="${x + bw / 2}" y="${H - 12}" text-anchor="middle" font-size="12" font-weight="${sc.current ? 800 : 600}" fill="#102a33">${sc.label}</text>`;
    });
    svg.innerHTML = sHtml;
  }

  window.setSellThrough = function (pct) {
    sliderSell.value = pct;
    updateDealerSim();
  };
  sliderSell.addEventListener("input", updateDealerSim);
  updateDealerSim();

  /* ==================== 11. COMPANY FINANCE & BREAK-EVEN SIMULATOR (SLIDES 18, 28–30) ==================== */
  const sliderGroups = document.getElementById("sliderGroups");
  const sliderConv = document.getElementById("sliderConv");
  let isConservativeCost = false;

  function updateFinanceSim() {
    const groups = Number(sliderGroups.value);
    const sets = groups * 30;
    const conv = Number(sliderConv.value) / 100;

    // Hardware economics per group (12 Std + 12 Pro + 6 Elite)
    const hwRevPerGroup = 27.54; // 萬元
    // Base var cost per group: (12*3500 + 12*4900 + 6*5600)/10000 = 13.44 萬
    // Conservative (+250/set * 30 = +0.75萬/組): 14.19 萬
    const varCostPerGroup = isConservativeCost ? 14.19 : 13.44;
    const contribPerGroup = hwRevPerGroup - varCostPerGroup;
    const fixedCost = 312.3; // 萬元

    const hwRev = groups * hwRevPerGroup;
    const paidUsers = sets * conv;
    const monthlyUsers = paidUsers * 0.6;
    const yearlyUsers = paidUsers * 0.4;
    // Slide 28 exact numbers: monthly 810/yr1, yearly 600/yr1 recognized, 800 cash, full yr 1080 / 800
    const subYr1Rec = (monthlyUsers * 810 + yearlyUsers * 600) / 10000;
    const subYr1Cash = (monthlyUsers * 810 + yearlyUsers * 800) / 10000;
    const subFullYr = (monthlyUsers * 1080 + yearlyUsers * 800) / 10000;
    const totalRev = hwRev + subYr1Rec;

    const beGroups = Math.ceil(fixedCost / contribPerGroup);
    const totalHwCost = fixedCost + groups * varCostPerGroup;
    const hwSurplus = hwRev - totalHwCost;
    const multiple = hwRev / totalHwCost;

    document.getElementById("valGroups").textContent = `${groups} 組（${sets.toLocaleString()} 套）`;
    document.getElementById("valConv").textContent = `${Math.round(conv * 100)}%`;
    document.getElementById("finTotalRev").textContent = totalRev.toFixed(2) + " 萬";
    document.getElementById("finRevSplit").textContent = `硬體 ${hwRev.toFixed(2)} 萬 + 訂閱 ${subYr1Rec.toFixed(2)} 萬`;
    document.getElementById("finSubRec").textContent = subYr1Rec.toFixed(2) + " 萬";
    document.getElementById("finSubDetail").textContent = `現金 ${subYr1Cash.toFixed(2)} 萬｜完整年 ${subFullYr.toFixed(2)} 萬`;
    document.getElementById("finBreakeven").textContent = `${beGroups} 組`;
    document.getElementById("finBreakevenDetail").textContent = `${(beGroups * 30).toLocaleString()} 套｜單組貢獻 ${contribPerGroup.toFixed(2)} 萬`;
    document.getElementById("finHwSurplus").textContent = (hwSurplus >= 0 ? "+" : "") + hwSurplus.toFixed(2) + " 萬";
    document.getElementById("finCostMultiple").textContent = `純硬體營收／總成本 = ${multiple.toFixed(2)} 倍`;

    renderRevScaleChart(groups, conv);
    renderConvSensitivityChart(sets, Math.round(conv * 100));
  }

  function renderRevScaleChart(activeGroups, conv) {
    const svg = document.getElementById("revScaleSvg");
    const items = [10, 25, 50].map((g) => {
      const hw = g * 27.54;
      const pu = g * 30 * conv;
      const sub = (pu * 0.6 * 810 + pu * 0.4 * 600) / 10000;
      return { g, hw, sub, total: hw + sub };
    });
    const W = 540, H = 240, padL = 52, padR = 20, padT = 26, padB = 34;
    const plotH = H - padT - padB;
    const maxV = Math.max(1600, items[2].total * 1.15);
    const yAt = (v) => padT + plotH - (v / maxV) * plotH;

    let html = "";
    [0, 500, 1000, 1500].forEach((v) => {
      const y = yAt(v);
      html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2ecea" />`;
      html += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#637a80">${v}</text>`;
    });

    const colW = (W - padL - padR) / items.length;
    items.forEach((it, i) => {
      const x = padL + i * colW + colW * 0.24;
      const bw = colW * 0.52;
      const yHw = yAt(it.hw);
      const yTot = yAt(it.total);
      const hHw = padT + plotH - yHw;
      const hSub = yHw - yTot;
      const isHighlight = it.g === activeGroups;
      html += `<rect x="${x}" y="${yHw}" width="${bw}" height="${hHw}" fill="${isHighlight ? "#112d36" : "#007a70"}" rx="4" />`;
      html += `<rect x="${x}" y="${yTot}" width="${bw}" height="${Math.max(4, hSub)}" fill="#e8a445" rx="3" />`;
      html += `<text x="${x + bw / 2}" y="${yTot - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="#102a33">${it.total.toFixed(1)}萬</text>`;
      html += `<text x="${x + bw / 2}" y="${H - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#102a33">${it.g} 組（${it.g * 30} 套）</text>`;
    });
    // Legend
    html += `<rect x="${padL}" y="6" width="12" height="10" rx="2" fill="#007a70" /><text x="${padL + 16}" y="15" font-size="11" fill="#465f66">硬體批發營收</text>`;
    html += `<rect x="${padL + 106}" y="6" width="12" height="10" rx="2" fill="#e8a445" /><text x="${padL + 122}" y="15" font-size="11" fill="#465f66">首年訂閱認列</text>`;
    svg.innerHTML = html;
  }

  function renderConvSensitivityChart(sets, activeConvPct) {
    const svg = document.getElementById("convChartSvg");
    const rates = [30, 40, 60, 80, 100];
    const data = rates.map((r) => {
      const pu = sets * (r / 100);
      const yr1 = (pu * 0.6 * 810 + pu * 0.4 * 600) / 10000;
      const full = (pu * 0.6 * 1080 + pu * 0.4 * 800) / 10000;
      return { r, yr1, full };
    });
    const W = 540, H = 240, padL = 46, padR = 18, padT = 28, padB = 34;
    const plotH = H - padT - padB;
    const maxV = Math.max(50, data[data.length - 1].full * 1.18);
    const yAt = (v) => padT + plotH - (v / maxV) * plotH;

    let html = "";
    const step = maxV > 120 ? 40 : 20;
    for (let v = 0; v <= maxV; v += step) {
      const y = yAt(v);
      html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2ecea" />`;
      html += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#637a80">${v}</text>`;
    }

    const colW = (W - padL - padR) / data.length;
    data.forEach((d, i) => {
      const xBase = padL + i * colW + colW * 0.14;
      const bw = colW * 0.34;
      const y1 = yAt(d.yr1), y2 = yAt(d.full);
      const isAct = d.r === activeConvPct;
      html += `<rect x="${xBase}" y="${y1}" width="${bw}" height="${padT + plotH - y1}" rx="3" fill="${isAct ? "#112d36" : "#007a70"}" />`;
      html += `<rect x="${xBase + bw + 4}" y="${y2}" width="${bw}" height="${padT + plotH - y2}" rx="3" fill="#e8a445" />`;
      html += `<text x="${xBase + bw / 2}" y="${y1 - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="#102a33">${d.yr1.toFixed(1)}</text>`;
      html += `<text x="${xBase + bw + 4 + bw / 2}" y="${y2 - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="#8a5600">${d.full.toFixed(1)}</text>`;
      html += `<text x="${xBase + bw + 2}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="${isAct ? 800 : 600}" fill="#102a33">${d.r}%</text>`;
    });
    html += `<rect x="${padL}" y="6" width="12" height="10" rx="2" fill="#007a70" /><text x="${padL + 16}" y="15" font-size="11" fill="#465f66">首 12 月認列（萬）</text>`;
    html += `<rect x="${padL + 130}" y="6" width="12" height="10" rx="2" fill="#e8a445" /><text x="${padL + 146}" y="15" font-size="11" fill="#465f66">完整付費年度（萬）</text>`;
    svg.innerHTML = html;
  }

  window.setFinPreset = function (g, c) {
    sliderGroups.value = g;
    sliderConv.value = c;
    updateFinanceSim();
  };

  const btnCostBase = document.getElementById("btnCostBase");
  const btnCostCons = document.getElementById("btnCostCons");
  btnCostBase.addEventListener("click", () => {
    isConservativeCost = false;
    btnCostBase.className = "btn btn-primary btn-sm";
    btnCostCons.className = "btn btn-outline btn-sm";
    updateFinanceSim();
  });
  btnCostCons.addEventListener("click", () => {
    isConservativeCost = true;
    btnCostCons.className = "btn btn-primary btn-sm";
    btnCostBase.className = "btn btn-outline btn-sm";
    updateFinanceSim();
  });

  sliderGroups.addEventListener("input", updateFinanceSim);
  sliderConv.addEventListener("input", updateFinanceSim);
  updateFinanceSim();

  /* ==================== 12. PILOT SCHEDULE TOGGLE (SLIDE 20) ==================== */
  const phases = document.querySelectorAll("#pilotTimeline .timeline-phase");
  phases.forEach((p) => {
    p.addEventListener("click", () => {
      phases.forEach((el) => el.classList.remove("active"));
      p.classList.add("active");
    });
  });

  const btnSched6m = document.getElementById("btnSched6m");
  const btnSched9m = document.getElementById("btnSched9m");
  btnSched6m.addEventListener("click", () => {
    btnSched6m.className = "btn btn-primary btn-sm";
    btnSched9m.className = "btn btn-outline btn-sm";
    ["1–4 週", "5–10 週", "11–22 週", "23–26 週"].forEach((txt, i) => {
      document.getElementById("pBadge" + i).textContent = txt;
    });
  });
  btnSched9m.addEventListener("click", () => {
    btnSched9m.className = "btn btn-primary btn-sm";
    btnSched6m.className = "btn btn-outline btn-sm";
    ["第 1 個月", "第 2–3 個月", "第 4–8 個月（分批收案）", "第 9 個月"].forEach((txt, i) => {
      document.getElementById("pBadge" + i).textContent = txt;
    });
  });

  /* ==================== 13. 36-SLIDE INDEX DRAWER ==================== */
  const slideIndex = [
    { n: "01", title: "封面：GripLife AI Sense", target: "#sec-cover" },
    { n: "02", title: "她只是想自己轉開醬油瓶（三方痛點）", target: "#slide-02" },
    { n: "03", title: "中風居家復健照護需求（1.7 萬 / 近 12 萬）", target: "#slide-03" },
    { n: "04", title: "本院情境與收案漏斗（50→25→15→7）", target: "#slide-04" },
    { n: "05", title: "一支智慧握把，練習三種生活動作", target: "#slide-05" },
    { n: "06", title: "看 GripLife 如何使用（概念影片）", target: "#slide-06" },
    { n: "07", title: "從流程改善到科技技術使用", target: "#slide-07" },
    { n: "08", title: "14 天平均出力長期趨勢記錄", target: "#slide-08" },
    { n: "09", title: "行為經濟學與助推式設計（Nudge）", target: "#slide-09" },
    { n: "10", title: "互動 App 模擬器（語言・練習・家屬）", target: "#sec-app-sim" },
    { n: "11", title: "市場定位與競品比較（GripAble / Neofect）", target: "#slide-11" },
    { n: "12", title: "資料安全流、三層架構與法規標準", target: "#slide-12" },
    { n: "13", title: "智慧治理中心（三層監督・紅黃綠燈）", target: "#slide-13" },
    { n: "14", title: "AI 決策黑盒子、責任分工與驗收關卡", target: "#slide-14" },
    { n: "15", title: "三款價格階梯（9,900 / 14,900 / 19,900）", target: "#slide-15", bizTab: "biz-pricing" },
    { n: "16", title: "每一款清楚的通路利潤空間（33%–35%）", target: "#slide-16", bizTab: "biz-dealer" },
    { n: "17", title: "經銷商進貨回收情境（約 66% 回收）", target: "#slide-17", bizTab: "biz-dealer" },
    { n: "18", title: "硬體首購＋訂閱營收規模（10 / 25 / 50 組）", target: "#slide-18", bizTab: "biz-finance" },
    { n: "19", title: "固定投入 312.3 萬元詳細組成", target: "#slide-19", bizTab: "biz-bom" },
    { n: "20", title: "六個月、20 位病人評估時程與門檻", target: "#slide-20" },
    { n: "21", title: "四個關鍵風險與停損紅線", target: "#slide-21" },
    { n: "22", title: "合作邀請（30 套 / 20 位 / 分階段）", target: "#slide-22" },
    { n: "23", title: "附錄：主要研究來源與提案聲明", target: "#slide-23" },
    { n: "24", title: "附錄：App 前 3 月免費與訂閱定價", target: "#slide-24", bizTab: "biz-pricing" },
    { n: "25", title: "附錄：免費安全核心 vs 付費進階權限", target: "#slide-25", bizTab: "biz-pricing" },
    { n: "26", title: "附錄：30 套混搭首購配置明細", target: "#slide-26", bizTab: "biz-dealer" },
    { n: "27", title: "附錄：經銷試點三步驟擴張", target: "#slide-27", bizTab: "biz-dealer" },
    { n: "28", title: "附錄：50 組情境首年訂閱認列 65.34 萬", target: "#slide-28", bizTab: "biz-finance" },
    { n: "29", title: "附錄：付費轉換率敏感度分析", target: "#slide-29", bizTab: "biz-finance" },
    { n: "30", title: "附錄：純硬體 23 組回本 / 41 組 1.3 倍", target: "#slide-18", bizTab: "biz-finance" },
    { n: "31", title: "附錄：共用電子零件 1,000 元與 DigiKey 查價", target: "#slide-31", bizTab: "biz-bom" },
    { n: "32", title: "附錄：三款機構與模組物料成本", target: "#slide-32", bizTab: "biz-bom" },
    { n: "33", title: "附錄：三款單套變動成本（基本 vs 保守）", target: "#slide-32", bizTab: "biz-bom" },
    { n: "34", title: "附錄：軟體 MVP、AI 與五語 69 萬元明細", target: "#slide-34", bizTab: "biz-bom" },
    { n: "35", title: "附錄：單套售後服務成本（600 / 850 / 1,400）", target: "#slide-35", bizTab: "biz-bom" },
    { n: "36", title: "附錄：共用平台每年 36 萬元固定維護費", target: "#slide-35", bizTab: "biz-bom" }
  ];

  const drawer = document.getElementById("indexDrawer");
  const indexList = document.getElementById("slideIndexList");
  indexList.innerHTML = slideIndex.map((s, idx) =>
    `<button type="button" class="slide-index-item" data-idx="${idx}">
      <span class="slide-num-badge">P.${s.n}</span>
      <span>${s.title}</span>
    </button>`
  ).join("");

  indexList.querySelectorAll(".slide-index-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = slideIndex[Number(btn.dataset.idx)];
      drawer.classList.remove("open");
      if (document.body.classList.contains("deck-mode")) exitDeckMode();
      if (item.bizTab) {
        const tabBtn = document.querySelector(`[data-tab-group="bizTabs"] [data-tab="${item.bizTab}"]`);
        if (tabBtn) tabBtn.click();
      }
      const el = document.querySelector(item.target);
      if (el) {
        if (el.classList.contains("accordion-item")) el.classList.add("open");
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.getElementById("btnOpenIndex").addEventListener("click", () => drawer.classList.add("open"));
  document.getElementById("btnCloseIndex").addEventListener("click", () => drawer.classList.remove("open"));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.classList.remove("open");
  });

  /* ==================== 14. PRESENTATION DECK MODE ==================== */
  const deckSlides = Array.from(document.querySelectorAll(".deck-slide"));
  let deckIdx = 0;

  function showDeckSlide(idx) {
    deckIdx = Math.max(0, Math.min(deckSlides.length - 1, idx));
    deckSlides.forEach((s, i) => {
      s.classList.toggle("active-slide", i === deckIdx);
      if (i === deckIdx) s.scrollTop = 0;
    });
    document.getElementById("deckCounter").textContent = `${deckIdx + 1} / ${deckSlides.length}`;
    document.getElementById("deckTitleDisplay").textContent = deckSlides[deckIdx].dataset.deckTitle || "";
  }

  function enterDeckMode() {
    document.body.classList.add("deck-mode");
    showDeckSlide(0);
  }

  function exitDeckMode() {
    document.body.classList.remove("deck-mode");
    deckSlides.forEach((s) => s.classList.remove("active-slide"));
  }

  document.getElementById("btnToggleDeck").addEventListener("click", enterDeckMode);
  document.getElementById("btnExitDeck").addEventListener("click", exitDeckMode);
  document.getElementById("btnPrevSlide").addEventListener("click", () => showDeckSlide(deckIdx - 1));
  document.getElementById("btnNextSlide").addEventListener("click", () => showDeckSlide(deckIdx + 1));

  // Ensure anchor links inside slides also jump properly in Deck Mode
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!document.body.classList.contains("deck-mode")) return;
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      const parentSlide = targetEl.closest(".deck-slide");
      const slideIdx = deckSlides.indexOf(parentSlide);
      if (slideIdx !== -1) {
        e.preventDefault();
        showDeckSlide(slideIdx);
        if (targetEl !== parentSlide) {
          setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
        }
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("deck-mode")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      showDeckSlide(deckIdx + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      showDeckSlide(deckIdx - 1);
    } else if (e.key === "Escape") {
      exitDeckMode();
    }
  });
})();
