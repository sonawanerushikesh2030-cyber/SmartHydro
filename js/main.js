// SmartHydro: field-notebook edition
const IMG = "assets/images/";

const media = {
  build: [
    ["workshop_full_rig_assembled.jpg", "Fully assembled rig on campus"],
    ["workshop_frame_pipes_structure.jpg", "Frame with PVC channels mounted"],
    ["workshop_cutting_frame.jpg", "Cutting MS tube on the chop saw"],
    ["workshop_welding_frame.jpg", "Arc-welding the frame base"],
    ["workshop_welding_brackets.jpg", "Welding the saddle brackets"],
    ["workshop_marking_pvc_pipes.jpg", "Marking the 5-cup pitch"],
    ["workshop_cutting_pvc_slots.jpg", "Cutting slots, net cup fit test"],
    ["workshop_finished_pvc_pipes.jpg", "Four finished channels"],
    ["workshop_polishing_frame.jpg", "Polishing weld joints"],
    ["workshop_painting_frame.jpg", "Protective spray paint"]
  ],
  cad: [
    ["cad_assem_final_elevation.jpg", "Master assembly"],
    ["cad_hydroponic_stand_assembly.jpg", "Stand assembly"],
    ["cad_esp32_soil_moisture_assembly.jpg", "ESP32 + sensor sub-assembly"],
    ["cad_hydroponic_system_stand.jpg", "MS stand frame"],
    ["cad_bucket.jpg", "Reservoir bucket"],
    ["cad_pipe.jpg", "3″ slotted PVC channel"],
    ["cad_pipe_o2.jpg", "Transfer pipe"],
    ["cad_pipe_buttom.jpg", "Bottom channel with drain"],
    ["cad_12_elbow_fitting.jpg", "90° barbed elbow"],
    ["cad_straight_drain_fitting.jpg", "Straight drain fitting"],
    ["cad_drain_return_hose.jpg", "Drain return hose"],
    ["cad_riser_pipe_l1_supply.jpg", "Supply riser"],
    ["cad_submersible_pump.jpg", "Submersible pump"],
    ["cad_pump_power_cable.jpg", "Pump power cable"],
    ["cad_hydro_net_cup.jpg", "Net grow cup"],
    ["cad_ds18b20_temperature_probe.jpg", "DS18B20 probe"],
    ["cad_sensior_hydrophonic.jpg", "Sensor mount board"],
    ["cad_cup1_sensor_wiring.jpg", "Sensor wiring harness"]
  ],
  elec: [
    ["electronics/01_hw_esp32_microcontroller_board.jpg", "ESP32 controller"],
    ["electronics/02_hw_relay_module_5v.jpg", "5 V relay module"],
    ["electronics/03_hw_moisture_sensor_module.jpg", "Moisture probe + LM393"],
    ["electronics/04_hw_ds18b20_temperature_probe.jpg", "DS18B20 probe"],
    ["electronics/05_hw_submersible_water_pump.jpg", "18 W submersible pump"],
    ["electronics/06_hw_water_level_sensor_hw038.jpg", "HW-038 level sensor"]
  ],
  print: [
    ["3D_work/07_3d_printed_indian_bull_models.jpg", "Printed twin Zebu bull models"],
    ["3D_work/04_bambu_lab_active_print_bed.jpg", "First layer on the PEI bed"],
    ["3D_work/03_bambu_studio_workspace_setup.jpg", "Bambu Studio workspace"],
    ["3D_work/05_bambu_studio_slicer_small_pieces_p1s.jpg", "P1S batch plate, 0.12 mm"],
    ["3D_work/06_bambu_studio_slicer_rose_heart.jpg", "Organic geometry, Silk PLA+"],
    ["3D_work/02_bambu_printer_filament_feed_setup.jpg", "Spool mount & PTFE feed"],
    ["3D_work/01_numakers_pla_plus_filament_stock.jpg", "Numakers PLA+ stock"]
  ],
  laser: [
    ["Laser_work/01_laser_cut_sanjivani_goddess_memento_trophy.jpg", "Campus memento trophy"],
    ["Laser_work/02_laser_cut_lightbulb_network_prototype.jpg", "IoT lightbulb network art"],
    ["Laser_work/03_laser_cut_sanjivani_university_crest_keychain.jpg", "University crest keychain"],
    ["Laser_work/04_sil_laser_cutting_machine_closed_overview.jpg", "SIL CO₂ laser"],
    ["Laser_work/05_sil_laser_cutting_machine_open_honeycomb_bed.jpg", "1200 × 900 mm honeycomb bed"],
    ["Laser_work/06_lasercad_cam_software_ellipse_toolpath.png", "LaserCAD V8 toolpaths"],
    ["Laser_work/07_lasercad_workspace_bed_dimensions.png", "Workspace bounds"],
    ["Laser_work/08_sil_laser_speed_power_materials_chart.jpg", "Speed & power chart"],
    ["Laser_work/09_sil_laser_dsp_controller_console.jpg", "DSP controller console"]
  ]
};
const labels = { build: "Workshop", cad: "CAD", elec: "Electronics", print: "3D print", laser: "Laser" };

const fig = (src, cap, cat) =>
  `<figure data-cat="${cat}"><img loading="lazy" src="${IMG + src}" alt="${cap}"><figcaption>${cat ? `<i>${labels[cat]}</i>` : ""}${cap}</figcaption></figure>`;

// CAD parts grid (skip the master assembly, it is shown large)
document.getElementById("partsGrid").innerHTML =
  media.cad.slice(1).map(([s, c]) => fig(s, c, "")).join("");

// Makerspace mosaics (first 6 of each set: one large + five small tiles)
document.querySelectorAll(".mosaic").forEach(m => {
  m.innerHTML = media[m.dataset.set].slice(0, 6).map(([s, c]) => fig(s, c, "")).join("");
});

// Archive masonry
const masonry = document.getElementById("masonry");
masonry.innerHTML = Object.entries(media)
  .flatMap(([cat, list]) => list.map(([s, c]) => fig(s, c, cat))).join("");

document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("active", x === b));
  masonry.querySelectorAll("figure").forEach(f => {
    f.style.display = b.dataset.f === "all" || f.dataset.cat === b.dataset.f ? "" : "none";
  });
});

// Tabs
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + b.dataset.tab));
}));

// BOM hover preview
const bomImg = document.getElementById("bomImg");
document.querySelectorAll(".bom tbody tr").forEach(tr => {
  const show = () => {
    bomImg.src = tr.dataset.img;
    document.querySelectorAll(".bom tr").forEach(r => r.classList.toggle("sel", r === tr));
  };
  tr.addEventListener("mouseenter", show);
  tr.addEventListener("click", show);
});

// Pump simulator (same hysteresis as the firmware: ON ≤ 40 %, OFF ≥ 65 %, dry-run lock)
const moist = document.getElementById("moist");
const level = document.getElementById("level");
let pumpOn = false;
function simulate() {
  const m = +moist.value;
  const lvlOk = +level.value > 20;
  document.getElementById("mOut").textContent = m + "%";
  document.getElementById("lOut").textContent = lvlOk ? `OK (${level.value}%)` : `LOW (${level.value}%)`;
  let why;
  if (!lvlOk) { pumpOn = false; why = "Reservoir is too low. The dry-run interlock keeps the pump locked off."; }
  else if (m <= 40) { pumpOn = true; why = "Roots are dry (≤ 40 %), so the relay closes and the pump runs."; }
  else if (m >= 65) { pumpOn = false; why = "Target moisture reached (≥ 65 %). Pump off so the roots get air."; }
  else { why = `Moisture is in the hold band, so the pump stays ${pumpOn ? "ON" : "OFF"}.`; }
  const dial = document.getElementById("pumpDial");
  dial.className = "pump-dial " + (!lvlOk ? "lock" : pumpOn ? "on" : "");
  document.getElementById("pumpState").textContent = !lvlOk ? "LOCK" : pumpOn ? "ON" : "OFF";
  document.getElementById("pumpWhy").textContent = why;
  document.getElementById("gpio").textContent = pumpOn ? "HIGH" : "LOW";
}
moist.addEventListener("input", simulate);
level.addEventListener("input", simulate);
simulate();

// Timeline arrows
const tl = document.getElementById("timeline");
document.querySelectorAll(".timeline-nav button").forEach(b =>
  b.addEventListener("click", () => tl.scrollBy({ left: 322 * b.dataset.dir, behavior: "smooth" })));

// Lightbox for any gallery image
const lb = document.getElementById("lightbox");
document.addEventListener("click", e => {
  const img = e.target.closest(".timeline img, .parts-grid img, .mosaic img, .masonry img, .twin-hero img");
  if (img) {
    lb.querySelector("img").src = img.src;
    lb.querySelector("p").textContent = img.alt;
    lb.hidden = false;
  } else if (e.target === lb || e.target.classList.contains("lb-close")) {
    lb.hidden = true;
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

// Mobile menu
document.getElementById("menuBtn").addEventListener("click", () =>
  document.querySelector(".rail-nav").classList.toggle("open"));
document.querySelectorAll(".rail-nav a").forEach(a =>
  a.addEventListener("click", () => document.querySelector(".rail-nav").classList.remove("open")));

// Active rail link + reveal on scroll
const links = [...document.querySelectorAll(".rail-nav a")];
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) {
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll(".chapter").forEach(s => io.observe(s));

const rv = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); }
}), { threshold: .12 });
document.querySelectorAll(".chapter-head, .note, .flow-steps li, .bom, .sim, .video-block, .twin-hero, .skill-cols")
  .forEach(el => { el.classList.add("reveal"); rv.observe(el); });
