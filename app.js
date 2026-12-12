/* =========================================================
   Private Residence – interactive floor plan
   แก้ไขข้อมูลห้อง / ตำแหน่งกดบนแบบแปลนได้ที่ส่วน DATA ด้านล่างนี้
   ========================================================= */

/* ---------- DATA: ห้อง ---------- */
const ROOMS = [
  {
    id: "living",
    name: "ห้องนั่งเล่น",
    floor: "ชั้น 1",
    img: "assets/living.jpg",
    lead: "ห้องนั่งเล่นโล่งต่อเนื่องกับบันไดและมุมทำงาน รับแสงจากหน้าต่างบานโค้งและประตูกระจกที่เปิดออกสวน",
    points: [
      "โซฟาเข้ามุมหันหน้าไปทางหน้าต่างบานโค้ง พร้อมม้านั่งริมหน้าต่าง",
      "ทีวีติดผนังเหนือตู้ไม้ลอย",
      "มุมทำงานเล็ก ๆ ข้างบันได พร้อมชั้นวางของติดผนัง",
      "พื้นไม้โอ๊คโทนอ่อน ฉากไม้ระแนงกั้นบริเวณบันได"
    ]
  },
  {
    id: "dining",
    name: "ครัวและห้องทานอาหาร",
    floor: "ชั้น 1",
    img: "assets/dining.jpg",
    lead: "ครัวตัวแอลต่อกับโต๊ะทานอาหารทรงกลม เปิดรับวิวสวนและสระน้ำผ่านประตูกระจกบานเลื่อน",
    points: [
      "ครัวตัวแอล ตู้เรียบโทนขาวนวล เตาไฟฟ้าและเตาอบบิลท์อิน",
      "โต๊ะไม้ทรงกลมพร้อมเก้าอี้ 6 ที่นั่ง",
      "ฝ้าเพดานหลืบไฟ ตกแต่งด้วยคานไม้",
      "ประตูกระจกบานใหญ่เปิดออกสวนน้ำตก"
    ]
  },
  {
    id: "stairs",
    name: "บันไดและโถงทางเข้า",
    floor: "ชั้น 1 – ชั้น 2",
    img: "assets/stairs.jpg",
    lead: "บันไดไม้ตัวยูขึ้นชั้น 2 มีฉากไม้ระแนงเป็นจุดเด่น และหน้าต่างสูงรับแสงธรรมชาติเข้าช่องบันได",
    points: [
      "ฉากไม้ระแนงตั้งสูงตลอดแนวบันได",
      "ราวบันไดไม้ผสมลูกกรงเหล็กสีดำ",
      "ม้านั่งไม้พร้อมที่วางรองเท้าข้างบันได",
      "ประตูบานเรียบกลมกลืนกับผนังใต้บันได"
    ]
  },
  {
    id: "bathroom",
    name: "ห้องน้ำ",
    floor: "ชั้น 1 และ ชั้น 2",
    img: "assets/bathroom.jpg",
    lead: "ห้องน้ำโทนหินอ่อนอ่อน แยกส่วนอาบน้ำด้วยกระจกกรอบดำ ตกแต่งด้วยตู้ไม้โอ๊คและไฟซ่อนรอบกระจก",
    points: [
      "ส่วนอาบน้ำกระจกกรอบดำ พร้อมช่องวางของติดผนังมีไฟ",
      "ผนังและพื้นหินลายเทอราซโซโทนอุ่น",
      "เคาน์เตอร์อ่างล้างหน้าไม้ลอยและตู้สูงเก็บของ",
      "หน้าต่างบานเล็กรับแสงและระบายอากาศ"
    ]
  },
  {
    id: "bedroom",
    name: "ห้องนอนใหญ่",
    floor: "ชั้น 2",
    img: "assets/bedroom.jpg",
    lead: "ห้องนอนโทนไม้และผ้าลินินสีอ่อน มีระเบียงและโต๊ะทำงานริมหน้าต่าง",
    points: [
      "หัวเตียงบุนวมต่อเนื่องกับแผงไม้ติดผนัง พร้อมโต๊ะข้างเตียงลอย",
      "ตู้เสื้อผ้าบิลท์อินสูงจรดฝ้า มีช่องระบายอากาศไม้ระแนง",
      "ประตูบานเลื่อนออกสู่ระเบียง",
      "โต๊ะทำงานริมหน้าต่างบานใหญ่"
    ]
  },
  {
    id: "lounge",
    name: "ห้องนั่งเล่นชั้น 2",
    floor: "ชั้น 2",
    img: "assets/lounge.jpg",
    lead: "พื้นที่นั่งเล่นและทำงานบนชั้น 2 ล้อมด้วยหน้าต่างหลายบาน เห็นวิวต้นไม้ทั่วทิศ",
    points: [
      "โซฟาเข้ามุมติดม้านั่งริมหน้าต่างบานโค้ง",
      "โต๊ะทำงานวางเด่นหน้าต่างบานใหญ่",
      "ชั้นบิลท์อินไม้ข้างทีวีติดผนัง",
      "ราวบันไดไม้ล้อมช่องบันไดเปิดโล่ง"
    ]
  }
];

/* ---------- DATA: จุดกดบนแบบแปลน ----------
   พิกัดอยู่บนภาพขนาด 781 x 1070 px (กว้าง x สูง)
   pts = มุมของพื้นที่ "x,y x,y x,y ..."  /  lx,ly = ตำแหน่งชื่อห้อง
   ถ้าจะปรับตำแหน่ง ให้แก้ตัวเลขตรงนี้ได้เลย */
const PLAN_W = 781, PLAN_H = 1070;
const HOTSPOTS = [
  // ชั้น 1
  { room: "living",   label: "ห้องนั่งเล่น", pts: "150,300 275,300 385,360 385,555 150,555", lx: 215, ly: 425 },
  { room: "stairs",   label: "บันได",        pts: "20,315 150,315 150,445 20,445",             lx: 85,  ly: 385 },
  { room: "bathroom", label: "ห้องน้ำ",       pts: "20,448 150,448 150,548 20,548",             lx: 85,  ly: 500 },
  { room: "dining",   label: "ครัว / ทานอาหาร", pts: "20,560 385,560 385,745 20,745",            lx: 200, ly: 610 },
  // ชั้น 2
  { room: "bathroom", label: "ห้องน้ำ",       pts: "420,298 545,298 545,442 420,442",           lx: 483, ly: 410 },
  { room: "lounge",   label: "ห้องนั่งเล่น",   pts: "550,300 665,300 755,355 755,490 715,490 715,590 605,590 605,520 556,520 556,300", lx: 652, ly: 425 },
  { room: "stairs",   label: "บันได",        pts: "425,450 555,450 555,520 425,520",           lx: 490, ly: 492 },
  { room: "bedroom",  label: "ห้องนอนใหญ่",   pts: "420,525 602,525 602,755 420,755",           lx: 510, ly: 650 }
];

/* =========================================================
   Code
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const roomById = id => ROOMS.find(r => r.id === id);

function planSVG(currentId) {
  const spots = HOTSPOTS.map(h => {
    const r = roomById(h.room);
    const cur = currentId === h.room ? " current" : "";
    return `<a class="hotspot${cur}" href="#/room/${h.room}" aria-label="${r.name} (${r.floor}) – กดเพื่อดูภาพห้อง">
      <polygon points="${h.pts}"></polygon>
      <text x="${h.lx}" y="${h.ly}">${h.label}</text>
    </a>`;
  }).join("");
  return `<svg viewBox="0 0 ${PLAN_W} ${PLAN_H}" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="แบบแปลนบ้าน ชั้น 1 และชั้น 2">${spots}</svg>`;
}

function planBlock(currentId, mini) {
  return `<div class="plan-wrap${mini ? " mini" : ""}">
    <img src="assets/floorplan.jpg" alt="แบบแปลนบ้าน ชั้น 1 (ซ้าย) และชั้น 2 (ขวา)" width="${PLAN_W}" height="${PLAN_H}">
    ${planSVG(currentId)}
  </div>`;
}

/* ---------- Sidebar ---------- */
function renderNav(route) {
  const link = (href, text, small, key) =>
    `<a class="nav-link${route === key ? " active" : ""}" href="${href}"${route === key ? ' aria-current="page"' : ""}>${text}${small ? `<small>${small}</small>` : ""}</a>`;

  $("#nav").innerHTML = `
    ${link("#/", "หน้าโฮม", "", "home")}
    ${link("#/plan", "แบบแปลน", "", "plan")}
    <div class="nav-group">
      <div class="nav-group-title">ห้องและโซน</div>
      ${ROOMS.map(r => link(`#/room/${r.id}`, r.name, r.floor, "room/" + r.id)).join("")}
    </div>`;
}

/* ---------- Pages ---------- */
function pageHome() {
  document.title = "Private Residence | แบบแปลนบ้านพักอาศัย 2 ชั้น";
  view.innerHTML = `
    <section class="hero">
      <div>
        <h1>Private Residence</h1>
        <p>บ้านพักอาศัย 2 ชั้น โทนไม้โอ๊คและผนังสีขาวนวล เปิดรับแสงและวิวสวนทุกห้อง เลือกดูทีละห้อง หรือกดจากแบบแปลนโดยตรง</p>
        <a class="btn" href="#/plan">เปิดแบบแปลน</a>
      </div>
      <a class="hero-img" href="#/room/living" aria-label="ดูห้องนั่งเล่น">
        <img src="assets/living.jpg" alt="ห้องนั่งเล่นชั้น 1">
      </a>
    </section>

    <h2 class="section-title">ห้องและโซนทั้งหมด</h2>
    <div class="room-grid">
      ${ROOMS.map(r => `
        <a class="room-tile" href="#/room/${r.id}">
          <div class="thumb"><img src="${r.img}" alt="${r.name}" loading="lazy"></div>
          <h3>${r.name}</h3>
          <span>${r.floor}</span>
        </a>`).join("")}
    </div>
    ${footer()}`;
}

function pagePlan() {
  document.title = "แบบแปลน | Private Residence";
  view.innerHTML = `
    <div class="page-head">
      <h1>แบบแปลน</h1>
      <p>กดที่ห้องในแบบแปลนเพื่อดูภาพภายในห้องนั้น (ซ้าย = ชั้น 1, ขวา = ชั้น 2)</p>
    </div>
    <div class="sheet">
      <div class="sheet-inner">
        ${planBlock(null, false)}
        <div class="title-block">
          <div><b>Private Residence</b><span>บ้านพักอาศัย 2 ชั้น</span></div>
          <div><b>ผังพื้น</b><span>ชั้น 1 / ชั้น 2</span></div>
          <div><b>${ROOMS.length} โซน</b><span>กดเพื่อดูภาพ</span></div>
        </div>
      </div>
    </div>
    <div class="legend">
      ${ROOMS.map(r => `<a href="#/room/${r.id}"><span>${r.name}</span><small>${r.floor}</small></a>`).join("")}
    </div>
    ${footer()}`;
}

function pageRoom(id) {
  const i = ROOMS.findIndex(r => r.id === id);
  if (i < 0) return pageNotFound();
  const r = ROOMS[i];
  const prev = ROOMS[(i - 1 + ROOMS.length) % ROOMS.length];
  const next = ROOMS[(i + 1) % ROOMS.length];
  document.title = `${r.name} | Private Residence`;
  view.innerHTML = `
    <div class="crumb"><a href="#/">หน้าโฮม</a> / <a href="#/plan">แบบแปลน</a> / ${r.name}</div>
    <div class="page-head">
      <h1>${r.name}</h1>
      <p>${r.floor}</p>
    </div>
    <div class="room-layout">
      <div class="room-photo"><img src="${r.img}" alt="${r.name} ${r.floor}"></div>
      <div class="room-info">
        <div>
          <h2>รายละเอียด</h2>
          <p>${r.lead}</p>
          <ul>${r.points.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
        <div class="mini-sheet">
          ${planBlock(r.id, true)}
          <div class="cap">ตำแหน่งในแบบแปลน (กดห้องอื่นเพื่อเปลี่ยนได้)</div>
        </div>
      </div>
    </div>
    <div class="pager">
      <a href="#/room/${prev.id}"><small>ห้องก่อนหน้า</small><b>${prev.name}</b></a>
      <a class="next" href="#/room/${next.id}"><small>ห้องถัดไป</small><b>${next.name}</b></a>
    </div>
    ${footer()}`;
}

function pageNotFound() {
  document.title = "ไม่พบหน้า | Private Residence";
  view.innerHTML = `<div class="page-head"><h1>ไม่พบหน้านี้</h1><p>ลองกลับไปที่<a href="#/">หน้าโฮม</a>หรือเลือกห้องจากเมนูด้านข้าง</p></div>`;
}

function footer() {
  return `<div class="site-foot">ภาพประกอบเป็นภาพจำลองการออกแบบ (design visualization)</div>`;
}

/* ---------- Router ---------- */
function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const parts = hash.split("/");
  let key = "home";
  if (parts[0] === "plan") key = "plan";
  else if (parts[0] === "room" && parts[1]) key = "room/" + parts[1];
  else if (hash !== "") key = "404";

  renderNav(key);
  if (key === "home") pageHome();
  else if (key === "plan") pagePlan();
  else if (key.startsWith("room/")) pageRoom(parts[1]);
  else pageNotFound();

  document.body.classList.remove("nav-open");
  $("#menuBtn").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}

/* ---------- Mobile menu ---------- */
$("#menuBtn").addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  $("#menuBtn").setAttribute("aria-expanded", String(open));
});
$("#scrim").addEventListener("click", () => {
  document.body.classList.remove("nav-open");
  $("#menuBtn").setAttribute("aria-expanded", "false");
});

window.addEventListener("hashchange", route);
route();
