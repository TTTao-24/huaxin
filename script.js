(() => {
  const FLOWERS = [
    { id: "01", month: "正月", name: "梅花", season: "spring", term: "立春—雨水", artist: "南宋 · 马麟", title: "层叠冰绡图轴", ref: "名画记 1pdf8o8atqcwdyhewspj8lgq4waqesdc", poem: "疏影横斜水清浅，暗香浮动月黄昏", src: "北宋 · 林逋《山园小梅》" },
    { id: "02", month: "二月", name: "杏花", season: "spring", term: "惊蛰—春分", artist: "明 · 沈周", title: "杏花图轴", ref: "新00146263", poem: "小楼一夜听春雨，深巷明朝卖杏花", src: "南宋 · 陆游《临安春雨初霁》" },
    { id: "03", month: "三月", name: "桃花", season: "spring", term: "清明—谷雨", artist: "清 · 邹一桂", title: "桃花图轴", ref: "新00059943", poem: "桃之夭夭，灼灼其华", src: "《诗经 · 周南 · 桃夭》" },
    { id: "04", month: "四月", name: "牡丹", season: "summer", term: "立夏—小满", artist: "宋 · 佚名", title: "牡丹图页", ref: "新00156346", poem: "云想衣裳花想容，春风拂槛露华浓", src: "唐 · 李白《清平调 · 其一》" },
    { id: "05", month: "五月", name: "石榴花", season: "summer", term: "芒种—夏至", artist: "清 · 汪承霈", title: "榴花萱草图轴", ref: "故00005137", poem: "五月榴花照眼明，枝间时见子初成", src: "唐 · 韩愈《题榴花》" },
    { id: "06", month: "六月", name: "荷花", season: "summer", term: "小暑—大暑", artist: "宋 · 佚名", title: "出水芙蓉图页", ref: "新00147425-3/12", poem: "出淤泥而不染，濯清涟而不妖", src: "北宋 · 周敦颐《爱莲说》" },
    { id: "07", month: "七月", name: "玉簪花", season: "autumn", term: "立秋—处暑", artist: "近现代 · 齐璜", title: "玉簪蜻蜓轴", ref: "新00086270", poem: "雪魄冰姿俗不侵，阿谁移植小窗阴", src: "唐 · 罗隐《玉簪花》" },
    { id: "08", month: "八月", name: "桂花", season: "autumn", term: "白露—秋分", artist: "清 · 任颐", title: "桂花轴", ref: "新00076997", poem: "暗淡轻黄体性柔，情疏迹远只香留", src: "宋 · 李清照《鹧鸪天 · 桂花》" },
    { id: "09", month: "九月", name: "菊花", season: "autumn", term: "寒露—霜降", artist: "清 · 杨晋", title: "菊花册页", ref: "新00147460-9/12", poem: "采菊东篱下，悠然见南山", src: "东晋 · 陶渊明《饮酒 · 其五》" },
    { id: "10", month: "十月", name: "木芙蓉", season: "winter", term: "立冬—小雪", artist: "明 · 沈周", title: "卧游图册 · 芙蓉", ref: "新00146270-8/17", poem: "千林扫作一番黄，只有芙蓉独自芳", src: "北宋 · 苏轼《和陈述古拒霜花》" },
    { id: "11", month: "十一月", name: "山茶花", season: "winter", term: "大雪—冬至", artist: "宋 · 佚名", title: "白茶花图页", ref: "故00006158-2/16", poem: "秀色未饶三谷雪，清香先得五峰春", src: "北宋 · 曾巩《以白山茶寄吴仲庶》" },
    { id: "12", month: "十二月", name: "水仙花", season: "winter", term: "小寒—大寒", artist: "宋 · 佚名", title: "写生水仙图页", ref: "新00147425-12/12", poem: "凌波仙子生尘袜，水上轻盈步微月", src: "北宋 · 黄庭坚《水仙花》" }
  ];

  // Brand floral emblem
  const mark = document.getElementById("brandMark");
  for (let i = 0; i < 8; i++) {
    mark.innerHTML += `<path transform="rotate(${i * 45})" d="M0 17Q-9 9 0 2Q9 9 0 17Z"/>`;
  }

  // Live draggable curtain in Hero
  const box = document.getElementById("heroCurtain");
  const top = document.getElementById("heroTop");
  const line = document.getElementById("heroLine");
  const knob = document.getElementById("heroKnob");
  const setPct = (p) => {
    const v = Math.max(4, Math.min(96, p));
    top.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    line.style.left = `${v}%`;
    knob.style.left = `${v}%`;
  };
  let dragging = false;
  const moveAt = (clientX) => {
    const r = box.getBoundingClientRect();
    setPct(((clientX - r.left) / Math.max(1, r.width)) * 100);
  };
  box.addEventListener("pointerdown", (e) => { dragging = true; box.setPointerCapture(e.pointerId); moveAt(e.clientX); });
  box.addEventListener("pointermove", (e) => { if (dragging) moveAt(e.clientX); });
  box.addEventListener("pointerup", () => { dragging = false; });

  // Archive grid & season filter
  const grid = document.getElementById("archiveGrid");
  const modal = document.getElementById("flowerModal");
  const mBody = document.getElementById("mBody");
  document.getElementById("mClose").onclick = () => modal.close();

  const renderGrid = (season = "all") => {
    const list = season === "all" ? FLOWERS : FLOWERS.filter((f) => f.season === season);
    grid.innerHTML = list.map((f) => `
      <button type="button" class="f-card" data-id="${f.id}">
        <div class="f-thumb"><img src="assets/scene/${f.id}.webp" alt="${f.name}" loading="lazy"></div>
        <div class="f-meta-top">
          <span class="f-name">${f.month} · ${f.name}</span>
          <span class="f-id">${f.id}</span>
        </div>
        <div class="f-sub"><span>${f.artist}</span><span>${f.term}</span></div>
      </button>
    `).join("");
    grid.querySelectorAll("[data-id]").forEach((btn) => {
      btn.onclick = () => {
        const f = FLOWERS.find((x) => x.id === btn.dataset.id);
        mBody.innerHTML = `
          <h3 style="font-family:var(--serif);font-size:22px;font-weight:500;letter-spacing:0.08em;">${f.month} · ${f.name}</h3>
          <div class="m-grid">
            <div><img src="assets/orig/${f.id}.webp" alt="${f.name} 原画"><div class="m-cap">故宫原画（构图对齐）</div></div>
            <div><img src="assets/scene/${f.id}.webp" alt="${f.name} 重绘"><div class="m-cap">四季重绘场景</div></div>
          </div>
          <div class="m-poem">「${f.poem}」<span style="font-size:13px;color:var(--ink-muted);margin-left:10px;">—— ${f.src}</span></div>
          <div class="m-meta"><strong>画作：</strong>${f.artist}《${f.title}》 · 北京故宫博物院（${f.ref}）<br><strong>节气：</strong>${f.term}</div>
        `;
        modal.showModal();
      };
    });
  };
  renderGrid("all");

  document.querySelectorAll(".s-tab").forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll(".s-tab").forEach((t) => t.classList.remove("on"));
      tab.classList.add("on");
      renderGrid(tab.dataset.season);
    };
  });

  // Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
