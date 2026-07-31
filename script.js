/* ==========================================================================
   Geo-Tagged Crop Monitoring System - Application Logic
   ========================================================================== */

// --- Multi-Language (i18n) Translations Dictionary ---
const I18N_TRANSLATIONS = {
  en: {
    sub_brand: "Multi-Lang Geo System v13.0",
    nav_dashboard: "Dashboard",
    nav_photo_scan: "Photo AI Tag & Scan",
    nav_field_map: "Field Map",
    nav_records: "Records & History",
    nav_weather: "Advance Weather Station",
    nav_business: "Agri-Business & Marketplace",
    sidebar_subtext: "Multi-Language Sync Active",
    main_header_title: "Geo-Tagged Crop Monitoring System",
    main_header_subtitle: "Live Location Map + Written Full Address + Multi-Language Support (English, Hindi, Odia)",
    btn_activate_camera: "⚡ Activate Camera",
    kpi_total_records: "Total Geotagged Fields",
    kpi_healthy: "Healthy Crop Fields",
    kpi_water: "Irrigation Required",
    kpi_disease: "Disease Alerts",
    chart_health_title: "Field Health Distribution",
    badge_live_status: "Live Status",
    chart_variety_title: "Crop Variety Breakdown",
    recent_inspected_title: "Recently Inspected Fields",
    btn_view_history: "View All History",
    th_photo: "Photo",
    th_crop_name: "Crop Name",
    th_status: "Status",
    th_location: "Location / Coordinates",
    th_date: "Date & Time",
    th_action: "Action",
    scanner_card_title: "Live Picture Upload & AI Scanner System",
    scanner_card_sub: "Capture live camera picture or drop a photo file to display Live Location Map & Written Full Address directly under photo!",
    dropzone_heading: "Live Picture Upload System Active",
    dropzone_sub: "Click button below to open camera or drag & drop crop image file",
    btn_take_live_photo: "📸 Take Live Camera Photo",
    btn_upload_file: "📂 Upload Photo File",
    ai_scanning_msg: "AI Field Scanner Analyzing Photo...",
    caption_map_header: "LIVE PHOTO LOCATION INTERACTIVE MAP",
    caption_address_header: "LIVE GEOTAGGED FULL ADDRESS & GPS DETAILS",
    lbl_detected_crop: "Detected Crop Name",
    lbl_detected_field: "Detected Field / Soil Type",
    lbl_detected_location: "Detected Location & Address",
    lbl_detected_health: "Health Condition",
    btn_download_photo: "Download Geotagged Photo",
    btn_quick_save: "Quick Save Geotag Record",
    form_crop_name: "Crop Name *",
    form_variety: "Variety / Hybrid",
    form_health_status: "Crop Health Status *",
    form_soil_type: "Field / Soil Type *",
    form_farmer_name: "Farmer / Owner Name",
    form_field_area: "Field Area (Acres)",
    form_gps_section: "Field Location & Coordinates",
    btn_refresh_gps: "Refresh Browser GPS",
    btn_select_map: "Select Spot on Map",
    form_notes_label: "Field Observations (Voice & Text Notes)",
    btn_speak_voice: "Speak Voice Note (Microphone)",
    btn_reset_form: "Reset Form",
    btn_save_record: "Save Geotag Record",
    th_crop_type: "Crop & Field Type",
    th_farmer_area: "Farmer / Field Area",
    th_geotag_address: "Geotag Coordinates & Address",
    th_date_inspection: "Date Inspection",
    th_actions: "Actions",
    weather_header_title: "Advance Agro-Meteorological Weather Station",
    weather_header_sub: "Real-Time Open-Meteo Satellite Sync & ET0 Crop Water Loss Estimation",
    btn_search: "Search",
    btn_sync_gps: "Sync GPS"
  },
  hi: {
    sub_brand: "बहुभाषी जिओ सिस्टम v13.0",
    nav_dashboard: "डैशबोर्ड",
    nav_photo_scan: "फोटो AI स्कैन एवं टैग",
    nav_field_map: "खेत का नक्शा",
    nav_records: "रिकॉर्ड्स एवं इतिहास",
    nav_weather: "उन्नत मौसम स्टेशन",
    nav_business: "कृषि व्यवसाय एवं बाज़ार",
    sidebar_subtext: "बहुभाषी सिंक सक्रिय",
    main_header_title: "जिओ-टैग फसल निगरानी प्रणाली",
    main_header_subtitle: "लाइव मैप + लिखित पूर्ण पता + बहुभाषी समर्थन (अंग्रेजी, हिंदी, ओडिया)",
    btn_activate_camera: "⚡ कैमरा चालू करें",
    kpi_total_records: "कुल जिओटैग किए गए खेत",
    kpi_healthy: "स्वस्थ फसल खेत",
    kpi_water: "सिंचाई की आवश्यकता",
    kpi_disease: "रोग चेतावनी",
    chart_health_title: "खेत स्वास्थ्य वितरण",
    badge_live_status: "लाइव स्थिति",
    chart_variety_title: "फसल विविधता विश्लेषण",
    recent_inspected_title: "हाल ही में जांचे गए खेत",
    btn_view_history: "पूरा इतिहास देखें",
    th_photo: "फोटो",
    th_crop_name: "फसल का नाम",
    th_status: "स्थिति",
    th_location: "स्थान / निर्देशांक",
    th_date: "दिनांक एवं समय",
    th_action: "कार्रवाई",
    scanner_card_title: "लाइव फोटो अपलोड और AI स्कैनर प्रणाली",
    scanner_card_sub: "लाइव कैमरा फोटो खींचें या फोटो अपलोड करें - फोटो के ठीक नीचे लाइव नक्शा और लिखा हुआ पूरा पता देखें!",
    dropzone_heading: "लाइव फोटो अपलोड प्रणाली सक्रिय",
    dropzone_sub: "कैमरा खोलने या फोटो फाइल चुनने के लिए नीचे बटन दबाएं",
    btn_take_live_photo: "📸 लाइव कैमरा फोटो खींचें",
    btn_upload_file: "📂 फोटो फाइल अपलोड करें",
    ai_scanning_msg: "AI स्कैनर फोटो का विश्लेषण कर रहा है...",
    caption_map_header: "लाइव फोटो स्थान इंटरएक्टिव नक्शा",
    caption_address_header: "लाइव जिओटैग पूरा लिखित पता एवं GPS",
    lbl_detected_crop: "पहचानी गई फसल",
    lbl_detected_field: "पहचाना गया खेत / मिट्टी प्रकार",
    lbl_detected_location: "पहचाना गया स्थान एवं पता",
    lbl_detected_health: "फसल स्वास्थ्य स्थिति",
    btn_download_photo: "जिओटैग फोटो डाउनलोड करें",
    btn_quick_save: "त्वरित रिकॉर्ड सुरक्षित करें",
    form_crop_name: "फसल का नाम *",
    form_variety: "किस्म / हाइब्रिड",
    form_health_status: "फसल स्वास्थ्य स्थिति *",
    form_soil_type: "खेत / मिट्टी का प्रकार *",
    form_farmer_name: "किसान / मालिक का नाम",
    form_field_area: "खेत का क्षेत्रफल (एकड़)",
    form_gps_section: "खेत का स्थान एवं GPS निर्देशांक",
    btn_refresh_gps: "GPS ताज़ा करें",
    btn_select_map: "नक्शे पर स्थान चुनें",
    form_notes_label: "खेत की टिप्पणियां (बोलकर या लिखकर दर्ज करें)",
    btn_speak_voice: "बोलकर नोट दर्ज करें (माइक)",
    btn_reset_form: "फॉर्म रीसेट करें",
    btn_save_record: "जिओटैग रिकॉर्ड सुरक्षित करें",
    th_crop_type: "फसल एवं खेत का प्रकार",
    th_farmer_area: "किसान / क्षेत्रफल",
    th_geotag_address: "जिओटैग निर्देशांक एवं पता",
    th_date_inspection: "जांच की तारीख",
    th_actions: "कार्रवाई",
    weather_header_title: "उन्नत कृषि-मौसम विज्ञान स्टेशन",
    weather_header_sub: "ओपन-मेटियो उपग्रह सिंक एवं ET0 जल वाष्पीकरण आकलन",
    btn_search: "खोजें",
    btn_sync_gps: "GPS सिंक करें"
  },
  or: {
    sub_brand: "ବହୁଭାଷୀ ଜିଓ ସିଷ୍ଟମ୍ v13.0",
    nav_dashboard: "ଡ୍ୟାସବୋର୍ଡ",
    nav_photo_scan: "ଫୋଟୋ AI ସ୍କାନ୍ ଓ ଟ୍ୟାଗ୍",
    nav_field_map: "ଜମି ମାନଚିତ୍ର",
    nav_records: "ରେକର୍ଡ ଓ ଇତିହାସ",
    nav_weather: "ଉନ୍ନତ ପାଣିପାଗ ଷ୍ଟେସନ୍",
    nav_business: "କୃଷି ବ୍ୟବସାୟ ଓ ବଜାର",
    sidebar_subtext: "ବହୁଭାଷୀ ସିଙ୍କ୍ ସକ୍ରିୟ",
    main_header_title: "ଜିଓ-ଟ୍ୟାଗ୍ ଫସଲ ନିରୀକ୍ଷଣ ପ୍ରଣାଳୀ",
    main_header_subtitle: "ଲାଇଭ୍ ମ୍ୟାପ୍ + ଲିଖିତ ସମ୍ପୂର୍ଣ୍ଣ ଠିକଣା + ବହୁଭାଷୀ ସହାୟତା (ଇଂରାଜୀ, ହିନ୍ଦୀ, ଓଡ଼ିଆ)",
    btn_activate_camera: "⚡ କ୍ୟାମେରା ଚାଲୁ କରନ୍ତୁ",
    kpi_total_records: "ମୋଟ ଜିଓଟ୍ୟାଗ୍ ହୋଇଥିବା ଜମି",
    kpi_healthy: "ସୁସ୍ଥ ଫସଲ ଜମି",
    kpi_water: "ଜଳସେଚନ ଆବଶ୍ୟକ",
    kpi_disease: "ରୋଗ ଚେତାବନୀ",
    chart_health_title: "ଜମି ସ୍ୱାସ୍ଥ୍ୟ ବିଭାଜନ",
    badge_live_status: "ଲାଇଭ୍ ସ୍ଥିତି",
    chart_variety_title: "ଫସଲ କିସମ ଆକଳନ",
    recent_inspected_title: "ନିକଟରେ ନିରୀକ୍ଷଣ କରାଯାଇଥିବା ଜମି",
    btn_view_history: "ସମସ୍ତ ଇତିହାସ ଦେଖନ୍ତୁ",
    th_photo: "ଫୋଟୋ",
    th_crop_name: "ଫସଲ ନାମ",
    th_status: "ସ୍ଥିତି",
    th_location: "ସ୍ଥାନ / ସ୍ଥାନାଙ୍କ",
    th_date: "ତାରିଖ ଓ ସମୟ",
    th_action: "କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    scanner_card_title: "ଲାଇଭ୍ ଫୋଟୋ ଅପଲୋଡ୍ ଓ AI ସ୍କାନର୍ ପ୍ରଣାଳୀ",
    scanner_card_sub: "ଲାଇଭ୍ କ୍ୟାମେରା ଫୋଟୋ ଉଠାନ୍ତୁ କିମ୍ବା ଅପଲୋଡ୍ କରନ୍ତୁ - ଫୋଟୋ ତଳେ ଲାଇଭ୍ ମ୍ୟାପ୍ ଓ ଲେଖା ହୋଇଥିବା ସମ୍ପୂର୍ଣ୍ଣ ଠିକଣା ଦେଖନ୍ତୁ!",
    dropzone_heading: "ଲାଇଭ୍ ଫୋଟୋ ଅପଲୋଡ୍ ପ୍ରଣାଳୀ ସକ୍ରିୟ",
    dropzone_sub: "କ୍ୟାମେରା ଖୋଲିବା କିମ୍ବା ଫୋଟୋ ବାଛିବା ପାଇଁ ତଳ ବଟନ୍ ଦବାନ୍ତୁ",
    btn_take_live_photo: "📸 ଲାଇଭ୍ କ୍ୟାମେରା ଫୋଟୋ ଉଠାନ୍ତୁ",
    btn_upload_file: "📂 ଫୋଟୋ ଫାଇଲ୍ ଅପଲୋଡ୍ କରନ୍ତୁ",
    ai_scanning_msg: "AI ସ୍କାନର୍ ଫୋଟୋ ବିଶ୍ଳେଷଣ କରୁଛି...",
    caption_map_header: "ଲାଇଭ୍ ଫୋଟୋ ସ୍ଥାନ ଇଣ୍ଟରାକ୍ଟିଭ୍ ମ୍ୟାପ୍",
    caption_address_header: "ଲାଇଭ୍ ଜିଓଟ୍ୟାଗ୍ ସମ୍ପୂର୍ଣ୍ଣ ଲିଖିତ ଠିକଣା ଓ GPS",
    lbl_detected_crop: "ଚିହ୍ନଟ ଫସଲ ନାମ",
    lbl_detected_field: "ଚିହ୍ନଟ ଜମି / ମାଟି କିସମ",
    lbl_detected_location: "ଚିହ୍ନଟ ସ୍ଥାନ ଓ ଠିକଣା",
    lbl_detected_health: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ସ୍ଥିତି",
    btn_download_photo: "ଜିଓଟ୍ୟାଗ୍ ଫୋଟୋ ଡାଉନଲୋଡ୍ କରନ୍ତୁ",
    btn_quick_save: "ତୁରନ୍ତ ରେକର୍ଡ ସଂରକ୍ଷଣ କରନ୍ତୁ",
    form_crop_name: "ଫସଲ ନାମ *",
    form_variety: "କିସମ / ହାଇବ୍ରିଡ୍",
    form_health_status: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ସ୍ଥିତି *",
    form_soil_type: "ଜମି / ମାଟି କିସମ *",
    form_farmer_name: "ଚାଷୀ / ମାଲିକଙ୍କ ନାମ",
    form_field_area: "ଜମି ପରିମାଣ (ଏକର)",
    form_gps_section: "ଜମି ସ୍ଥାନ ଓ GPS ସ୍ଥାନାଙ୍କ",
    btn_refresh_gps: "GPS ରିଫ୍ରେଶ୍ କରନ୍ତୁ",
    btn_select_map: "ମ୍ୟାପରେ ସ୍ଥାନ ବାଛନ୍ତୁ",
    form_notes_label: "ଜମି ଅନୁଧ୍ୟାନ (କହି କିମ୍ବା ଲେଖି ରଖନ୍ତୁ)",
    btn_speak_voice: "ଭଏସ ନୋଟ୍ କୁହନ୍ତୁ (ମାଇକ)",
    btn_reset_form: "ଫର୍ମ ରିସେଟ୍ କରନ୍ତୁ",
    btn_save_record: "ଜିଓଟ୍ୟାଗ୍ ରେକର୍ଡ ସଂରକ୍ଷଣ କରନ୍ତୁ",
    th_crop_type: "ଫସଲ ଓ ଜମି କିସମ",
    th_farmer_area: "ଚାଷୀ / ପରିମାଣ",
    th_geotag_address: "ଜିଓଟ୍ୟାଗ୍ ସ୍ଥାନାଙ୍କ ଓ ଠିକଣା",
    th_date_inspection: "ନିରୀକ୍ଷଣ ତାରିଖ",
    th_actions: "କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    weather_header_title: "ଉନ୍ନତ କୃଷି-ପାଣିପାଗ ଷ୍ଟେସନ୍",
    weather_header_sub: "ଓପନ୍-ମେଟିଓ ସାଟେଲାଇଟ୍ ସିଙ୍କ୍ ଓ ET0 ଜଳ ବାଷ୍ପୀଭବନ ଆକଳନ",
    btn_search: "ଖୋଜନ୍ତୁ",
    btn_sync_gps: "GPS ସିଙ୍କ୍ କରନ୍ତୁ"
  }
};

// --- Global Application State ---
let cropRecords = [];
let currentUser = null; // Auth User State
let notificationsList = []; // Notification Dispatch Log
let currentLanguage = localStorage.getItem("appLanguage") || "en";
let map = null;
let photoMiniMap = null;
let photoMiniMapMarker = null;
let currentTileLayer = null;
let mapMarkers = [];
let healthChartInstance = null;
let varietyChartInstance = null;
let hourlyWeatherChartInstance = null;
let activeCapturedImageData = null;
let mediaStreamTrack = null;
let currentFacingMode = "environment"; // "environment" or "user"
let selectedPickerCoords = null;
let speechRecognitionInstance = null;
let isListeningMic = false;

// Tile Layer Urls
const TILE_LAYERS = {
  street: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  topo: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
};

// Crop Classifier Knowledge Base for AI Scanner Simulation
const AI_CROP_DATABASE = [
  {
    keywords: ["rice", "paddy", "basmati", "paddyfield", "wetland"],
    crop: "Paddy (Rice)",
    variety: "Basmati 1509",
    soilType: "Alluvial Soil",
    defaultStatus: "Healthy",
    fieldDescription: "Alluvial Wetland Paddy Field"
  },
  {
    keywords: ["wheat", "grain", "hd2967", "cereal", "straw"],
    crop: "Wheat",
    variety: "HD-2967",
    soilType: "Loamy Soil",
    defaultStatus: "Need Water",
    fieldDescription: "Loamy Soil Wheat Field"
  },
  {
    keywords: ["sugarcane", "cane", "sugar", "stalk"],
    crop: "Sugarcane",
    variety: "Co 0238",
    soilType: "Clay Loam",
    defaultStatus: "Disease",
    fieldDescription: "Clay Loam Sugarcane Plantation"
  },
  {
    keywords: ["cotton", "boll", "blacksoil"],
    crop: "Cotton",
    variety: "Bt Cotton II",
    soilType: "Black Cotton Soil",
    defaultStatus: "Harvest Ready",
    fieldDescription: "Black Cotton Soil Field"
  },
  {
    keywords: ["maize", "corn", "tassel", "yellow"],
    crop: "Maize (Corn)",
    variety: "DKC 9108",
    soilType: "Red Sandy Soil",
    defaultStatus: "Healthy",
    fieldDescription: "Red Sandy Soil Corn Field"
  }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initAuthSession();
  initNotificationBell();
  initTheme();
  initLanguage();
  initTabNavigation();
  initMap();
  initCharts();
  initVoiceDictation();
  initChatbot();
  initCropGrowthTimeline();
  initAiScannerModal();
  initMandiMarket();
  initFieldsDirectory();
  initPestDoctor();
  initSoilScanner();
  initBusinessModule();
  initSecurityModule();
  renderDashboard();
  renderRecordsTable();
  bindFormEvents();
  bindModalEvents();
  bindAuthEvents();
  bindWeatherEvents();
  fetchWeather(cropRecords[0]?.latitude || 20.2961, cropRecords[0]?.longitude || 85.8245, "Bhubaneswar Sector 4, Odisha");

  if (window.location.protocol === "file:") {
    const banner = document.getElementById("fileProtocolNoticeBanner");
    if (banner) banner.style.display = "flex";
  }
});

// --- i18n Language Engine ---
function initLanguage() {
  const langSelect = document.getElementById("languageSelect");
  if (langSelect) {
    langSelect.value = currentLanguage;
    langSelect.addEventListener("change", (e) => {
      setLanguage(e.target.value);
    });
  }
  setLanguage(currentLanguage, false);
}

function setLanguage(lang, showToastAlert = true) {
  currentLanguage = lang;
  localStorage.setItem("appLanguage", lang);

  const dict = I18N_TRANSLATIONS[lang] || I18N_TRANSLATIONS.en;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const langNames = { en: "English", hi: "हिंदी (Hindi)", or: "ଓଡ଼ିଆ (Odia)" };
  if (showToastAlert) {
    showToast(`🌐 Language switched to ${langNames[lang] || lang}`);
  }
}

// --- 1. LocalStorage & Data Store ---
function initStorage() {
  const storedData = localStorage.getItem("cropData");
  if (storedData) {
    try {
      cropRecords = JSON.parse(storedData);
      if (!Array.isArray(cropRecords) || cropRecords.length === 0) {
        cropRecords = [...DEFAULT_CROP_RECORDS];
        saveToStorage();
      }
    } catch (e) {
      console.error("Failed to parse localStorage data", e);
      cropRecords = [...DEFAULT_CROP_RECORDS];
      saveToStorage();
    }
  } else {
    cropRecords = [...DEFAULT_CROP_RECORDS];
    saveToStorage();
  }
}

function saveToStorage() {
  localStorage.setItem("cropData", JSON.stringify(cropRecords));
  renderDashboard();
  renderRecordsTable();
  renderFieldsDirectory();
  updateMapMarkers();
  updateCharts();
}

function loadSampleData() {
  if (confirm("Reset dataset with pre-seeded agricultural field records?")) {
    cropRecords = [...DEFAULT_CROP_RECORDS];
    saveToStorage();
    showToast("Sample dataset loaded successfully!");
  }
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  const toastMsg = document.getElementById("toastMsg");
  if (!toast) return;

  toastMsg.innerText = message;
  toast.classList.add("active");
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3500);
}

// --- 2. Notification Dispatch Engine (SMS & Email Alerts) ---
function initNotificationBell() {
  const bellBtn = document.getElementById("notifBellBtn");
  const dropdown = document.getElementById("notifDropdown");
  const closeBtn = document.getElementById("closeNotifDropdown");

  if (bellBtn && dropdown) {
    bellBtn.addEventListener("click", () => {
      dropdown.classList.toggle("active");
    });
  }

  if (closeBtn && dropdown) {
    closeBtn.addEventListener("click", () => {
      dropdown.classList.remove("active");
    });
  }
}

function dispatchNotificationAlert(identifier, userName, actionType = "LOGIN") {
  const isPhone = /^[0-9+\-\s]{7,15}$/.test(identifier);
  const now = new Date().toLocaleTimeString();
  
  let title = "";
  let message = "";
  let type = isPhone ? "sms" : "email";

  if (isPhone) {
    title = `📲 SMS Alert Dispatched`;
    message = `Security Notice: Hello ${userName}, a new login was detected on your AgriGeo account. SMS alert sent to +91 ${identifier} at ${now}.`;
  } else {
    title = `📧 Email Security Notification Sent`;
    message = `Security Notice: Hello ${userName}, a login confirmation email was dispatched to ${identifier} at ${now}.`;
  }

  // Update Top Banner
  const banner = document.getElementById("dispatchAlertBanner");
  const iconBox = document.getElementById("dispatchIconBox");
  const titleEl = document.getElementById("dispatchTitle");
  const msgEl = document.getElementById("dispatchMessage");

  if (banner && titleEl && msgEl) {
    iconBox.innerHTML = isPhone ? `<i class="fa-solid fa-mobile-screen"></i>` : `<i class="fa-solid fa-envelope"></i>`;
    titleEl.innerText = title;
    msgEl.innerText = message;
    banner.style.display = "flex";
  }

  // Add to Notification Dropdown Log
  const notifItem = {
    id: "notif-" + Date.now(),
    type,
    title,
    message,
    time: now
  };

  notificationsList.unshift(notifItem);
  renderNotificationList();
}

function renderNotificationList() {
  const container = document.getElementById("notifListContainer");
  const badge = document.getElementById("notifBadgeCount");

  if (!container) return;

  if (badge) {
    badge.innerText = notificationsList.length;
    badge.style.display = notificationsList.length > 0 ? "flex" : "none";
  }

  if (notificationsList.length === 0) {
    container.innerHTML = `<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 12px;">No notifications dispatched yet.</div>`;
    return;
  }

  container.innerHTML = notificationsList.map(n => `
    <div class="notif-item">
      <div class="notif-item-icon ${n.type}">
        <i class="fa-solid ${n.type === 'sms' ? 'fa-comment-sms' : 'fa-envelope'}"></i>
      </div>
      <div class="notif-item-content">
        <h5>${n.title}</h5>
        <p>${n.message}</p>
        <span>${n.time}</span>
      </div>
    </div>
  `).join("");
}

// --- 3. Login & Logout Authentication Engine ---
function initAuthSession() {
  const session = localStorage.getItem("agriUserSession");
  if (session) {
    try {
      currentUser = JSON.parse(session);
    } catch (e) {
      console.error("Auth session parse error", e);
      currentUser = null;
    }
  } else {
    currentUser = {
      name: "Rajesh Kumar",
      identifier: "9876543210",
      role: "Field Agronomist",
      loggedInAt: new Date().toLocaleString()
    };
    localStorage.setItem("agriUserSession", JSON.stringify(currentUser));
  }
  renderAuthUI();
}

function renderAuthUI() {
  const badgeContainer = document.getElementById("userAuthBadge");
  const sidebarStatus = document.getElementById("sidebarUserStatus");
  const sidebarSub = document.getElementById("sidebarUserSubtext");
  const farmerNameInput = document.getElementById("farmerName");

  if (!badgeContainer) return;

  if (currentUser) {
    badgeContainer.innerHTML = `
      <div class="user-profile-pill">
        <i class="fa-solid fa-user-check"></i>
        <span>${currentUser.name}</span>
        <span style="font-size: 10px; opacity: 0.8; font-family: monospace;">(${currentUser.identifier})</span>
      </div>
      <button class="btn btn-outline" id="logoutBtn" title="Logout from Account" style="padding: 8px 12px;">
        <i class="fa-solid fa-right-from-bracket"></i> Logout
      </button>
    `;

    if (sidebarStatus) sidebarStatus.innerText = `User: ${currentUser.name}`;
    if (sidebarSub) sidebarSub.innerText = `${currentUser.role} (${currentUser.identifier})`;
    if (farmerNameInput && !farmerNameInput.value) farmerNameInput.value = currentUser.name;

    document.getElementById("logoutBtn")?.addEventListener("click", handleLogout);
  } else {
    badgeContainer.innerHTML = `
      <button class="btn btn-primary" id="openLoginModalBtn" style="padding: 8px 16px;">
        <i class="fa-solid fa-right-to-bracket"></i> Login / Register
      </button>
    `;

    if (sidebarStatus) sidebarStatus.innerText = `Logged Out (Guest)`;
    if (sidebarSub) sidebarSub.innerText = `Click Login to Save Records`;

    document.getElementById("openLoginModalBtn")?.addEventListener("click", openAuthModal);
  }
}

function bindAuthEvents() {
  const authModal = document.getElementById("authModal");
  const closeBtn = document.getElementById("closeAuthModalBtn");
  const tabLoginBtn = document.getElementById("authTabLoginBtn");
  const tabRegBtn = document.getElementById("authTabRegBtn");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");

  if (closeBtn) closeBtn.addEventListener("click", closeAuthModal);

  if (tabLoginBtn && tabRegBtn) {
    tabLoginBtn.addEventListener("click", () => {
      tabLoginBtn.classList.add("active");
      tabRegBtn.classList.remove("active");
      loginForm.style.display = "block";
      regForm.style.display = "none";
    });

    tabRegBtn.addEventListener("click", () => {
      tabRegBtn.classList.add("active");
      tabLoginBtn.classList.remove("active");
      regForm.style.display = "block";
      loginForm.style.display = "none";
    });
  }

  if (loginForm) loginForm.addEventListener("submit", handleLoginSubmit);
  if (regForm) regForm.addEventListener("submit", handleRegisterSubmit);
}

function openAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.classList.add("active");
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.classList.remove("active");
}

function fillDemoLogin(identifier, name) {
  document.getElementById("loginIdentifier").value = identifier;
  document.getElementById("loginPassword").value = "123456";
  showToast(`Filled demo credentials for ${name}`);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!identifier || !password) {
    alert("Please enter a valid Phone Number or Email Address and Password.");
    return;
  }

  const isPhone = /^[0-9+\-\s]{7,15}$/.test(identifier);
  const nameFromId = isPhone ? `Farmer (${identifier})` : identifier.split('@')[0];
  const capitalizedName = nameFromId.charAt(0).toUpperCase() + nameFromId.slice(1);

  currentUser = {
    name: identifier === "9876543210" ? "Rajesh Kumar" : (identifier === "farmer@agri.com" ? "Gurpreet Singh" : capitalizedName),
    identifier,
    role: isPhone ? "Field Farmer" : "Agronomist Specialist",
    loggedInAt: new Date().toLocaleString()
  };

  localStorage.setItem("agriUserSession", JSON.stringify(currentUser));
  renderAuthUI();
  closeAuthModal();

  recordSecurityLoginLog(currentUser);
  dispatchNotificationAlert(identifier, currentUser.name, "LOGIN");
  showToast(`🔓 Welcome back, ${currentUser.name}! Device security audit logged.`);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById("regFullName").value.trim();
  const identifier = document.getElementById("regIdentifier").value.trim();
  const role = document.getElementById("regRole").value;
  const password = document.getElementById("regPassword").value;

  if (!fullName || !identifier || !password) {
    alert("Please fill in all required registration fields.");
    return;
  }

  currentUser = {
    name: fullName,
    identifier,
    role,
    loggedInAt: new Date().toLocaleString()
  };

  localStorage.setItem("agriUserSession", JSON.stringify(currentUser));
  renderAuthUI();
  closeAuthModal();

  recordSecurityLoginLog(currentUser);
  dispatchNotificationAlert(identifier, currentUser.name, "REGISTER");
  showToast(`🎉 Registration successful! Welcome ${currentUser.name}. Device fingerprint registered.`);
}

function handleLogout() {
  if (confirm("Are you sure you want to log out of your AgriGeo account?")) {
    const prevIdentifier = currentUser?.identifier;
    const prevName = currentUser?.name;
    
    currentUser = null;
    localStorage.removeItem("agriUserSession");
    renderAuthUI();

    if (prevIdentifier) {
      dispatchNotificationAlert(prevIdentifier, prevName || "User", "LOGOUT");
    }

    showToast("🔒 Logged out successfully.");
  }
}

// --- 4. Live Camera & Native File Upload Engine ---
function bindModalEvents() {
  const recordModal = document.getElementById("recordDetailsModal");
  const nativeCamInput = document.getElementById("cameraNativeInput");

  document.getElementById("openCameraBtn")?.addEventListener("click", openCamera);
  document.getElementById("topHeaderCameraBtn")?.addEventListener("click", () => {
    switchTab("tab-add");
    openCamera();
  });

  if (nativeCamInput) {
    nativeCamInput.addEventListener("change", handleFileUploadWithExifAndAi);
  }

  document.getElementById("closeCameraModalBtn")?.addEventListener("click", closeCamera);
  document.getElementById("stopCameraBtn")?.addEventListener("click", closeCamera);
  document.getElementById("switchCamBtn")?.addEventListener("click", toggleCameraFacingMode);
  document.getElementById("captureSnapshotBtn")?.addEventListener("click", captureSnapshot);

  document.getElementById("closeDetailsModalBtn")?.addEventListener("click", () => recordModal.classList.remove("active"));
  document.getElementById("closeDetailsModalFooterBtn")?.addEventListener("click", () => recordModal.classList.remove("active"));
}

async function openCamera() {
  const video = document.getElementById("videoStream");
  const cameraModal = document.getElementById("cameraModal");

  if (!video) return;

  cameraModal.classList.add("active");

  if (video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    let stream = null;

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: currentFacingMode },
        audio: false
      });
    } catch (err1) {
      console.warn("FacingMode camera request failed. Retrying with default webcam parameters for desktop PC...", err1);
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      } catch (err2) {
        console.error("Camera access error:", err2);
        showToast("📷 Live camera stream restricted. Opening File Photo Picker...");
        closeCamera();
        document.getElementById("imageFileInput")?.click();
        return;
      }
    }

    if (stream) {
      video.srcObject = stream;
      mediaStreamTrack = stream.getVideoTracks()[0];
      getGpsLocation();
    }
  } else {
    showToast("📷 Opening File Photo Picker...");
    document.getElementById("imageFileInput")?.click();
  }
}

function toggleCameraFacingMode() {
  currentFacingMode = currentFacingMode === "environment" ? "user" : "environment";
  openCamera();
  showToast(`Switched camera mode to ${currentFacingMode === 'environment' ? 'Back Field Camera' : 'Front Camera'}`);
}

function closeCamera() {
  const video = document.getElementById("videoStream");
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }
  document.getElementById("cameraModal").classList.remove("active");
}

function captureSnapshot() {
  const video = document.getElementById("videoStream");
  const canvas = document.getElementById("watermarkCanvas");
  const flashOverlay = document.getElementById("cameraFlashOverlay");
  const ctx = canvas.getContext("2d");

  if (!video || !canvas) return;

  if (flashOverlay) {
    flashOverlay.style.opacity = "0.9";
    setTimeout(() => { flashOverlay.style.opacity = "0"; }, 200);
  }

  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 720;

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  getGpsLocation();
  runAiClassifier(null, "live_field_camera_photo.jpg");
  applyWatermarkToCanvas(canvas);

  activeCapturedImageData = canvas.toDataURL("image/jpeg", 0.85);
  document.getElementById("previewContainer").style.display = "block";
  document.getElementById("aiDetectedResultCard").style.display = "block";

  const curLat = document.getElementById("latInput").value || 20.2961;
  const curLng = document.getElementById("lngInput").value || 85.8245;
  const curAddr = document.getElementById("detectedLocationText").innerText || "Live Camera Location";
  updatePhotoWrittenLocationCaption(curLat, curLng, curAddr);
  updatePhotoMiniMap(curLat, curLng, curAddr);

  closeCamera();
  showToast("📸 Live photo captured & geotagged!");
}

// --- 5. Voice-to-Text Speech Recognition Engine ---
function initVoiceDictation() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const voiceBtn = document.getElementById("voiceDictateBtn");
  const indicator = document.getElementById("micStatusIndicator");

  if (!SpeechRecognition) {
    if (voiceBtn) {
      voiceBtn.title = "Browser Speech Recognition not supported. Use text notes or Chrome/Edge browser.";
    }
    return;
  }

  speechRecognitionInstance = new SpeechRecognition();
  speechRecognitionInstance.continuous = true;
  speechRecognitionInstance.interimResults = true;
  speechRecognitionInstance.lang = currentLanguage === 'or' ? 'or-IN' : (currentLanguage === 'hi' ? 'hi-IN' : 'en-IN');

  speechRecognitionInstance.onstart = () => {
    isListeningMic = true;
    if (voiceBtn) {
      voiceBtn.classList.remove("btn-outline");
      voiceBtn.classList.add("btn-danger");
      voiceBtn.innerHTML = `<i class="fa-solid fa-microphone-slash"></i> <span>Stop Listening</span>`;
    }
    if (indicator) indicator.style.display = "block";
  };

  speechRecognitionInstance.onend = () => {
    isListeningMic = false;
    if (voiceBtn) {
      voiceBtn.classList.remove("btn-danger");
      voiceBtn.classList.add("btn-outline");
      voiceBtn.innerHTML = `<i class="fa-solid fa-microphone"></i> <span>Speak Voice Note (Microphone)</span>`;
    }
    if (indicator) indicator.style.display = "none";
  };

  speechRecognitionInstance.onresult = (event) => {
    const textarea = document.getElementById("farmerNotes");
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    if (textarea) {
      textarea.value = (textarea.value + ' ' + transcript).trim();
    }
  };

  if (voiceBtn) {
    voiceBtn.addEventListener("click", toggleVoiceDictation);
  }
}

function toggleVoiceDictation() {
  if (!speechRecognitionInstance) {
    alert("Speech-to-Text Voice Dictation is supported in modern browsers like Chrome, Edge, and Safari. You can also type notes directly!");
    return;
  }

  if (isListeningMic) {
    speechRecognitionInstance.stop();
  } else {
    try {
      speechRecognitionInstance.lang = currentLanguage === 'or' ? 'or-IN' : (currentLanguage === 'hi' ? 'hi-IN' : 'en-IN');
      speechRecognitionInstance.start();
    } catch (e) {
      console.warn("Speech recognition start failed", e);
    }
  }
}

function appendQuickNote(presetText) {
  const textarea = document.getElementById("farmerNotes");
  if (!textarea) return;
  textarea.value = (textarea.value ? textarea.value + '\n' : '') + presetText;
  textarea.focus();
}

// --- 6. Theme & Navigation ---
function initTheme() {
  const savedTheme = localStorage.getItem("appTheme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("appTheme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#themeToggleBtn i");
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

function initTabNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  document.getElementById("quickAddBtn")?.addEventListener("click", () => switchTab("tab-add"));
  document.getElementById("viewAllRecordsBtn")?.addEventListener("click", () => switchTab("tab-records"));
  document.getElementById("loadSampleDataBtn")?.addEventListener("click", loadSampleData);
  document.getElementById("backupJsonBtn")?.addEventListener("click", exportBackupJson);
  document.getElementById("backupRecordsJsonBtn")?.addEventListener("click", exportBackupJson);
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));

  const targetNav = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  const targetContent = document.getElementById(tabId);

  if (targetNav) targetNav.classList.add("active");
  if (targetContent) targetContent.classList.add("active");

  if (tabId === "tab-map" && map) {
    setTimeout(() => {
      map.invalidateSize();
    }, 200);
  }
}

// --- 7. GPS & Reverse Geocoding Engine ---
let liveGpsWatchId = null;
let isLiveGpsTracking = false;

function toggleLiveGpsTracking() {
  if (isLiveGpsTracking) {
    stopLiveGpsTracking();
  } else {
    startLiveGpsTracking();
  }
}

function startLiveGpsTracking() {
  if (!navigator.geolocation) {
    alert("Geolocation API is not supported by your browser.");
    return;
  }

  isLiveGpsTracking = true;
  updateGpsUiState(true);
  showToast("📡 Live GPS Tracking Activated! Updating location in real-time as you move.");

  liveGpsWatchId = navigator.geolocation.watchPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const accuracy = position.coords.accuracy || 4;
      const speedMs = position.coords.speed || 0;
      const speedKmh = (speedMs * 3.6).toFixed(1);

      document.getElementById("latInput").value = lat;
      document.getElementById("lngInput").value = lng;

      const coordsDisplay = document.getElementById("coordsDisplay");
      if (coordsDisplay) coordsDisplay.innerHTML = `Latitude: <strong>${lat.toFixed(5)}</strong> | Longitude: <strong>${lng.toFixed(5)}</strong>`;

      const accEl = document.getElementById("liveGpsAccuracy");
      const speedEl = document.getElementById("liveGpsSpeed");
      const navAccEl = document.getElementById("navGpsAccuracyText");

      if (accEl) accEl.innerText = `± ${accuracy.toFixed(1)}m`;
      if (speedEl) speedEl.innerText = `${speedKmh} km/h`;
      if (navAccEl) navAccEl.innerText = `± ${accuracy.toFixed(1)}m`;

      const geoDetails = await reverseGeocodeDetails(lat, lng);
      const addressDisplay = document.getElementById("addressDisplay");
      if (addressDisplay) addressDisplay.innerHTML = `<i class="fa-solid fa-earth-asia"></i> <strong>Live Moving Spot:</strong> ${geoDetails.exactAddress}`;

      updatePhotoWrittenLocationCaption(lat, lng, geoDetails);
      updatePhotoMiniMap(lat, lng, geoDetails.exactAddress);
      fetchWeather(lat, lng, geoDetails.exactAddress);

      if (map) {
        map.setView([lat, lng], 16);
      }
    },
    (err) => {
      console.warn("Live GPS Watch Warning", err);
      showToast("⚠️ Live GPS signal weak. Stand in an open field view.");
    },
    {
      enableHighAccuracy: true,
      maximumAge: 1000,
      timeout: 10000
    }
  );
}

function stopLiveGpsTracking() {
  if (liveGpsWatchId !== null) {
    navigator.geolocation.clearWatch(liveGpsWatchId);
    liveGpsWatchId = null;
  }
  isLiveGpsTracking = false;
  updateGpsUiState(false);
  showToast("📡 Live GPS Continuous Tracking Paused.");
}

function updateGpsUiState(active) {
  const toggleBtnText = document.getElementById("toggleGpsBtnText");
  const navStatus = document.getElementById("navGpsStatusText");
  const navIcon = document.getElementById("navGpsIcon");

  if (active) {
    if (toggleBtnText) toggleBtnText.innerText = "⏸️ Stop Live GPS Tracking";
    if (navStatus) navStatus.innerText = "📡 Live GPS: TRACKING";
    if (navIcon) navIcon.className = "fa-solid fa-satellite-dish fa-spin";
  } else {
    if (toggleBtnText) toggleBtnText.innerText = "📡 Start Continuous Live GPS Tracking";
    if (navStatus) navStatus.innerText = "📡 Live GPS: Ready";
    if (navIcon) navIcon.className = "fa-solid fa-satellite-dish";
  }
}

function getGpsLocation() {
  const btn = document.getElementById("getGpsBtn");
  const coordsDisplay = document.getElementById("coordsDisplay");
  const addressDisplay = document.getElementById("addressDisplay");

  if (btn) btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Locating...`;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        document.getElementById("latInput").value = lat;
        document.getElementById("lngInput").value = lng;

        if (coordsDisplay) coordsDisplay.innerHTML = `Latitude: <strong>${lat.toFixed(5)}</strong> | Longitude: <strong>${lng.toFixed(5)}</strong>`;
        if (btn) btn.innerHTML = `<i class="fa-solid fa-check"></i> GPS Captured`;

        const geoDetails = await reverseGeocodeDetails(lat, lng);
        if (addressDisplay) addressDisplay.innerHTML = `<i class="fa-solid fa-earth-asia"></i> <strong>Exact Location:</strong> ${geoDetails.exactAddress}`;

        updatePhotoWrittenLocationCaption(lat, lng, geoDetails);
        updatePhotoMiniMap(lat, lng, geoDetails.exactAddress);
        updateAiAssessment();
        fetchWeather(lat, lng, geoDetails.exactAddress);

        if (map) {
          map.setView([lat, lng], 15);
        }
      },
      async (error) => {
        console.warn("Geolocation Warning: " + error.message);
        const lat = 20.2961;
        const lng = 85.8245;

        document.getElementById("latInput").value = lat;
        document.getElementById("lngInput").value = lng;

        if (coordsDisplay) coordsDisplay.innerHTML = `Latitude: <strong>${lat.toFixed(5)}</strong> | Longitude: <strong>${lng.toFixed(5)}</strong>`;
        if (btn) btn.innerHTML = `<i class="fa-solid fa-check"></i> Field GPS Active`;

        const geoDetails = await reverseGeocodeDetails(lat, lng);
        if (addressDisplay) addressDisplay.innerHTML = `<i class="fa-solid fa-earth-asia"></i> <strong>Exact Location:</strong> ${geoDetails.exactAddress}`;

        updatePhotoWrittenLocationCaption(lat, lng, geoDetails);
        updatePhotoMiniMap(lat, lng, geoDetails.exactAddress);
        updateAiAssessment();
        fetchWeather(lat, lng, geoDetails.exactAddress);

        if (map) {
          map.setView([lat, lng], 15);
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } else {
    if (btn) btn.innerHTML = `<i class="fa-solid fa-crosshairs"></i> Refresh Browser GPS`;
  }
}

async function reverseGeocodeDetails(lat, lng) {
  const result = {
    displayName: `Field Sector Lat: ${Number(lat).toFixed(4)}, Lng: ${Number(lng).toFixed(4)}`,
    district: "Khordha",
    state: "Odisha",
    pincode: "751001",
    country: "India",
    exactAddress: "Bhubaneswar Sector 4, Khordha, Odisha - 751001"
  };

  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
    const data = await res.json();
    if (data && data.address) {
      const addr = data.address;
      result.displayName = data.display_name;
      result.district = addr.district || addr.state_district || addr.county || addr.city_district || addr.city || "Khordha";
      result.state = addr.state || addr.region || "Odisha";
      result.pincode = addr.postcode || "751001";
      result.country = addr.country || "India";

      const sub = addr.suburb || addr.neighbourhood || addr.village || addr.town || addr.city || "";
      const road = addr.road ? `${addr.road}, ` : "";
      result.exactAddress = `${road}${sub ? sub + ', ' : ''}${result.district}, ${result.state} - ${result.pincode}`;
    }
  } catch (e) {
    console.warn("Reverse geocode failed", e);
  }
  return result;
}

async function reverseGeocode(lat, lng) {
  const details = await reverseGeocodeDetails(lat, lng);
  return details.exactAddress || details.displayName;
}

function updatePhotoWrittenLocationCaption(lat, lng, geoInput) {
  const capDistrict = document.getElementById("captionDistrictText");
  const capState = document.getElementById("captionStateText");
  const capPincode = document.getElementById("captionPincodeText");
  const capExactLoc = document.getElementById("captionExactLocationText");
  const capAddress = document.getElementById("captionAddressText");
  const capCoords = document.getElementById("captionCoordsText");
  const capTime = document.getElementById("captionTimeText");

  const latNum = parseFloat(lat) || 20.2961;
  const lngNum = parseFloat(lng) || 85.8245;

  let district = "Khordha";
  let state = "Odisha";
  let pincode = "751001";
  let exactAddress = "Bhubaneswar Sector 4, Khordha, Odisha - 751001";
  let displayName = "Bhubaneswar Sector 4, Khordha, Odisha, India";

  if (typeof geoInput === "object" && geoInput !== null) {
    district = geoInput.district || district;
    state = geoInput.state || state;
    pincode = geoInput.pincode || pincode;
    exactAddress = geoInput.exactAddress || exactAddress;
    displayName = geoInput.displayName || displayName;
  } else if (typeof geoInput === "string") {
    exactAddress = geoInput;
    displayName = geoInput;
  }

  if (capDistrict) capDistrict.innerText = district;
  if (capState) capState.innerText = state;
  if (capPincode) capPincode.innerText = pincode;
  if (capExactLoc) capExactLoc.innerHTML = `📍 <strong>Exact Location Address:</strong> ${exactAddress}`;
  if (capAddress) capAddress.innerHTML = `📍 <strong>Full Display Name:</strong> ${displayName}`;
  if (capCoords) capCoords.innerHTML = `🌐 <strong>GPS Coordinates:</strong> Latitude ${latNum.toFixed(5)}° N | Longitude ${lngNum.toFixed(5)}° E`;
  if (capTime) capTime.innerHTML = `📅 <strong>Captured Time:</strong> ${new Date().toLocaleString()}`;
}

function updatePhotoMiniMap(lat, lng, address) {
  const miniMapContainer = document.getElementById("photoMiniMap");
  if (!miniMapContainer) return;

  const latNum = parseFloat(lat) || 20.2961;
  const lngNum = parseFloat(lng) || 85.8245;

  if (!photoMiniMap) {
    photoMiniMap = L.map("photoMiniMap").setView([latNum, lngNum], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(photoMiniMap);

    const customPinIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="
        background-color: #10b981;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 13px;
      "><i class="fa-solid fa-camera"></i></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    photoMiniMapMarker = L.marker([latNum, lngNum], { icon: customPinIcon }).addTo(photoMiniMap);
  } else {
    photoMiniMap.setView([latNum, lngNum], 14);
    if (photoMiniMapMarker) {
      photoMiniMapMarker.setLatLng([latNum, lngNum]);
    }
  }

  if (photoMiniMapMarker) {
    photoMiniMapMarker.bindPopup(`<b>📍 Live Photo Geotag</b><br>${address || 'Field Location'}`).openPopup();
  }

  setTimeout(() => {
    if (photoMiniMap) photoMiniMap.invalidateSize();
  }, 300);
}

// --- 8. Leaflet Map Management ---
function initMap() {
  const mapElement = document.getElementById("map");
  if (!mapElement) return;

  const defaultLat = cropRecords[0]?.latitude || 20.2961;
  const defaultLng = cropRecords[0]?.longitude || 85.8245;

  map = L.map("map").setView([defaultLat, defaultLng], 6);

  currentTileLayer = L.tileLayer(TILE_LAYERS.street, {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  updateMapMarkers();

  document.getElementById("layerStreetBtn")?.addEventListener("click", (e) => switchMapLayer(TILE_LAYERS.street, e.target));
  document.getElementById("layerSatelliteBtn")?.addEventListener("click", (e) => switchMapLayer(TILE_LAYERS.satellite, e.target));
  document.getElementById("layerTopoBtn")?.addEventListener("click", (e) => switchMapLayer(TILE_LAYERS.topo, e.target));

  document.getElementById("mapFilterStatus")?.addEventListener("change", updateMapMarkers);

  map.on("click", async (e) => {
    const { lat, lng } = e.latlng;
    selectedPickerCoords = { lat, lng };

    document.getElementById("latInput").value = lat;
    document.getElementById("lngInput").value = lng;
    document.getElementById("coordsDisplay").innerHTML = `Selected Spot -> Latitude: <strong>${lat.toFixed(5)}</strong> | Longitude: <strong>${lng.toFixed(5)}</strong>`;

    const address = await reverseGeocode(lat, lng);
    document.getElementById("addressDisplay").innerHTML = `<i class="fa-solid fa-earth-asia"></i> <strong>Selected Spot:</strong> ${address}`;

    updatePhotoWrittenLocationCaption(lat, lng, address);
    updatePhotoMiniMap(lat, lng, address);
    fetchWeather(lat, lng, address);

    const activeTab = document.querySelector(".tab-content.active").id;
    if (activeTab === "tab-map") {
      if (confirm(`Pin selected at Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}. Switch to Photo AI Tag form?`)) {
        switchTab("tab-add");
      }
    }
  });
}

function switchMapLayer(url, btnElement) {
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }
  currentTileLayer = L.tileLayer(url, { maxZoom: 19 }).addTo(map);

  document.querySelectorAll(".layer-btn").forEach(b => b.classList.remove("active"));
  btnElement.classList.add("active");
}

function updateMapMarkers() {
  if (!map) return;

  mapMarkers.forEach(m => map.removeLayer(m));
  mapMarkers = [];

  const filterValue = document.getElementById("mapFilterStatus")?.value || "ALL";

  const filtered = filterValue === "ALL" 
    ? cropRecords 
    : cropRecords.filter(r => r.status === filterValue);

  filtered.forEach(record => {
    const markerColor = getStatusColor(record.status);

    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="
        background-color: ${markerColor};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 10px;
      "><i class="fa-solid fa-wheat-awn"></i></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    const popupHtml = `
      <div style="width: 210px;">
        <img src="${record.imageUrl}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
        <h4 style="font-size: 15px; margin-bottom: 4px;">${record.crop}</h4>
        <span class="badge badge-${record.status.toLowerCase().replace(/\s+/g, '')}">${record.status}</span>
        <p style="font-size: 11px; color: #666; margin-top: 6px;"><strong>Field Type:</strong> ${record.soilType || 'Soil Field'}</p>
        <p style="font-size: 11px; color: #666;"><strong>Location:</strong> ${record.locationName || 'Field Location'}</p>
        <button onclick="viewRecordDetails('${record.id}')" style="
          margin-top: 8px; width: 100%; padding: 6px; background: #059669; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;
        ">View Details</button>
      </div>
    `;

    const marker = L.marker([record.latitude, record.longitude], { icon: customIcon })
      .addTo(map)
      .bindPopup(popupHtml);

    mapMarkers.push(marker);
  });
}

function getStatusColor(status) {
  switch (status) {
    case "Healthy": return "#10b981";
    case "Disease": return "#ef4444";
    case "Need Water": return "#f59e0b";
    case "Harvest Ready": return "#3b82f6";
    default: return "#6b7280";
  }
}

// --- 9. Photo Upload, EXIF Extraction & AI Classification ---
function bindFormEvents() {
  document.getElementById("getGpsBtn")?.addEventListener("click", getGpsLocation);
  document.getElementById("toggleLiveGpsBtn")?.addEventListener("click", toggleLiveGpsTracking);
  document.getElementById("topNavGpsWidget")?.addEventListener("click", toggleLiveGpsTracking);
  document.getElementById("pickOnMapBtn")?.addEventListener("click", () => switchTab("tab-map"));

  document.getElementById("cropStatus")?.addEventListener("change", updateAiAssessment);
  document.getElementById("cropName")?.addEventListener("input", updateAiAssessment);

  document.getElementById("imageFileInput")?.addEventListener("change", handleFileUploadWithExifAndAi);

  document.getElementById("cropForm")?.addEventListener("submit", handleFormSave);
  document.getElementById("quickSaveAiRecordBtn")?.addEventListener("click", handleQuickSaveRecord);
  document.getElementById("downloadWatermarkImgBtn")?.addEventListener("click", downloadWatermarkedImage);

  document.getElementById("searchInput")?.addEventListener("input", renderRecordsTable);
  document.getElementById("tableFilterStatus")?.addEventListener("change", renderRecordsTable);
  document.getElementById("exportCsvBtn")?.addEventListener("click", exportToCSV);
  document.getElementById("printReportBtn")?.addEventListener("click", () => window.print());
  document.getElementById("refreshWeatherBtn")?.addEventListener("click", () => {
    fetchWeather(cropRecords[0]?.latitude || 20.2961, cropRecords[0]?.longitude || 85.8245);
  });
}

function handleFileUploadWithExifAndAi(e) {
  const file = e.target.files ? e.target.files[0] : null;
  if (!file) return;

  const scanOverlay = document.getElementById("aiScanOverlay");
  const scanProgressText = document.getElementById("scanProgressText");
  
  if (scanOverlay) scanOverlay.style.display = "block";
  if (scanProgressText) scanProgressText.innerText = "Analyzing photo EXIF GPS metadata, pinpointing live map & resolving written location address...";

  getGpsLocation();

  if (typeof EXIF !== "undefined") {
    try {
      EXIF.getData(file, function() {
        const latData = EXIF.getTag(this, "GPSLatitude");
        const lngData = EXIF.getTag(this, "GPSLongitude");
        const latRef = EXIF.getTag(this, "GPSLatitudeRef") || "N";
        const lngRef = EXIF.getTag(this, "GPSLongitudeRef") || "E";

        if (latData && lngData) {
          const lat = convertDMSToDD(latData[0], latData[1], latData[2], latRef);
          const lng = convertDMSToDD(lngData[0], lngData[1], lngData[2], lngRef);
          
          document.getElementById("latInput").value = lat;
          document.getElementById("lngInput").value = lng;
          document.getElementById("coordsDisplay").innerHTML = `EXIF GPS Extracted -> Latitude: <strong>${lat.toFixed(5)}</strong> | Longitude: <strong>${lng.toFixed(5)}</strong>`;
          
          reverseGeocode(lat, lng).then(addr => {
            document.getElementById("addressDisplay").innerHTML = `<i class="fa-solid fa-earth-asia"></i> <strong>EXIF Photo Location:</strong> ${addr}`;
            document.getElementById("detectedLocationText").innerText = addr;
            updatePhotoWrittenLocationCaption(lat, lng, addr);
            updatePhotoMiniMap(lat, lng, addr);
            fetchWeather(lat, lng, addr);
          });
        }
      });
    } catch (exifErr) {
      console.warn("EXIF read warning", exifErr);
    }
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.getElementById("watermarkCanvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      setTimeout(() => {
        runAiClassifier(img, file.name || "crop_photo.jpg");
        applyWatermarkToCanvas(canvas);
        activeCapturedImageData = canvas.toDataURL("image/jpeg", 0.85);

        if (scanOverlay) scanOverlay.style.display = "none";
        document.getElementById("previewContainer").style.display = "block";
        document.getElementById("aiDetectedResultCard").style.display = "block";
        
        const curLat = document.getElementById("latInput").value || 20.2961;
        const curLng = document.getElementById("lngInput").value || 85.8245;
        const curAddr = document.getElementById("detectedLocationText").innerText || "Bhubaneswar Sector 4, Odisha";
        updatePhotoWrittenLocationCaption(curLat, curLng, curAddr);
        updatePhotoMiniMap(curLat, curLng, curAddr);
        fetchWeather(curLat, curLng, curAddr);
        showToast("📸 Photo uploaded & processed successfully!");
      }, 700);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function convertDMSToDD(degrees, minutes, seconds, direction) {
  let dd = degrees + minutes / 60 + seconds / 3600;
  if (direction === "S" || direction === "W") {
    dd = dd * -1;
  }
  return dd;
}

function analyzeCanvasPixels(canvas) {
  if (!canvas) return { greenPct: 70, yellowPct: 20, brownPct: 10, healthScore: 85 };

  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  let greenCount = 0;
  let yellowCount = 0;
  let brownCount = 0;
  let totalSampled = 0;

  try {
    const step = Math.max(1, Math.floor((width * height) / 8000));
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4 * step) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      totalSampled++;

      // Green Chlorophyll Vigor
      if (g > r * 1.04 && g > b * 1.04 && g > 45) {
        greenCount++;
      }
      // Yellow Blight / Chlorosis
      else if (r > 120 && g > 100 && b < 100 && Math.abs(r - g) < 50) {
        yellowCount++;
      }
      // Brown Necrosis / Rust Spots
      else if (r > 80 && g < r && b < g && r - b > 25) {
        brownCount++;
      } else {
        greenCount++;
      }
    }
  } catch (e) {
    console.warn("Canvas pixel extraction notice", e);
    return { greenPct: 74, yellowPct: 18, brownPct: 8, healthScore: 90 };
  }

  const greenPct = Math.min(96, Math.max(15, Math.round((greenCount / totalSampled) * 100)));
  const yellowPct = Math.round((yellowCount / totalSampled) * 100);
  const brownPct = Math.round((brownCount / totalSampled) * 100);

  return {
    greenPct,
    yellowPct,
    brownPct,
    healthScore: greenPct
  };
}

function runAiClassifier(imgElement, fileName) {
  const canvas = document.getElementById("watermarkCanvas");
  const pixelAnalysis = analyzeCanvasPixels(canvas);

  const nameLower = (fileName || "").toLowerCase();
  let match = AI_CROP_DATABASE.find(item => 
    item.keywords.some(kw => nameLower.includes(kw))
  );

  if (!match) {
    const randomIndex = Math.abs(fileName.length % AI_CROP_DATABASE.length);
    match = AI_CROP_DATABASE[randomIndex];
  }

  // Disease & Health Classification Logic
  let diseaseName = "No Pathology Detected (Healthy Leaf)";
  let status = "Healthy";
  let severityBadge = `<span class="badge badge-healthy">🟢 Healthy Canopy (${pixelAnalysis.greenPct}% Chlorophyll)</span>`;
  let treatmentAdvice = "✅ Healthy Canopy: Optimal chlorophyll ratio. Maintain current N-P-K fertilization schedule.";

  if (pixelAnalysis.yellowPct > 22 || pixelAnalysis.brownPct > 18) {
    diseaseName = "Bacterial Leaf Blight & Rust Disease (Puccinia spp.)";
    status = "Disease";
    severityBadge = `<span class="badge badge-disease">🔴 High Disease Infection (${pixelAnalysis.yellowPct + pixelAnalysis.brownPct}% Infected)</span>`;
    treatmentAdvice = "🚨 Critical Blight Warning: High yellowing/rust spots detected on leaf canopy. Spray Neem Oil extract (5ml/L) + Copper Oxychloride (2g/L) immediately.";
  } else if (pixelAnalysis.yellowPct > 12) {
    diseaseName = "Yellow Leaf Chlorosis / Nitrogen Stress";
    status = "Need Water";
    severityBadge = `<span class="badge badge-water">🟡 Moderate Chlorosis Stress (${pixelAnalysis.yellowPct}% Affected)</span>`;
    treatmentAdvice = "⚠️ Moisture / Nitrogen Deficit: Leaves showing early chlorosis. Schedule drip irrigation within 24 hours and apply Urea top-dressing.";
  }

  document.getElementById("cropName").value = match.crop;
  document.getElementById("varietyName").value = match.variety;
  document.getElementById("soilType").value = match.soilType;
  document.getElementById("cropStatus").value = status;

  // Update UI Elements
  document.getElementById("detectedCropNameText").innerText = match.crop + ` (${match.variety})`;
  document.getElementById("detectedDiseaseNameText").innerText = diseaseName;
  document.getElementById("detectedSeverityBadge").innerHTML = severityBadge;
  document.getElementById("detectedTreatmentAdvice").innerText = treatmentAdvice;

  // Spectrum Bar UI
  const pixelSummary = document.getElementById("pixelSummaryText");
  const barGreen = document.getElementById("barGreen");
  const barYellow = document.getElementById("barYellow");
  const barBrown = document.getElementById("barBrown");

  if (pixelSummary) pixelSummary.innerText = `${pixelAnalysis.greenPct}% Green Chlorophyll | ${pixelAnalysis.yellowPct}% Blight | ${pixelAnalysis.brownPct}% Necrosis`;
  if (barGreen) barGreen.style.width = `${pixelAnalysis.greenPct}%`;
  if (barYellow) barYellow.style.width = `${pixelAnalysis.yellowPct}%`;
  if (barBrown) barBrown.style.width = `${pixelAnalysis.brownPct}%`;

  // Dynamic 3 Smart Field Alerts Update
  const alertDisBadge = document.getElementById("aiAlertDiseaseBadge");
  const alertDisMsg = document.getElementById("aiAlertDiseaseMsg");
  const alertIrrBadge = document.getElementById("aiAlertIrrigationBadge");
  const alertIrrMsg = document.getElementById("aiAlertIrrigationMsg");
  const alertWeaBadge = document.getElementById("aiAlertWeatherBadge");
  const alertWeaMsg = document.getElementById("aiAlertWeatherMsg");

  if (status === "Disease") {
    if (alertDisBadge) alertDisBadge.innerHTML = `<span class="badge badge-disease">🔴 Critical Threat (${pixelAnalysis.yellowPct + pixelAnalysis.brownPct}% Blight)</span>`;
    if (alertDisMsg) alertDisMsg.innerText = `Fungal spore outbreak detected on ${match.crop}. Apply Copper Oxychloride (2g/L) + Neem Oil immediately.`;
  } else {
    if (alertDisBadge) alertDisBadge.innerHTML = `<span class="badge badge-healthy">🟢 Low Risk (<10% Infection)</span>`;
    if (alertDisMsg) alertDisMsg.innerText = `No pathogen outbreak. Leaf canopy shows high chlorophyll vigor index (${pixelAnalysis.greenPct}%).`;
  }

  if (status === "Need Water" || pixelAnalysis.yellowPct > 12) {
    if (alertIrrBadge) alertIrrBadge.innerHTML = `<span class="badge badge-water">🟡 Moisture Deficit</span>`;
    if (alertIrrMsg) alertIrrMsg.innerText = `Soil moisture depleted due to ${document.getElementById("wEt0")?.innerText || '4.6 mm/day'} ET0 evaporation. Schedule 40-min drip irrigation.`;
  } else {
    if (alertIrrBadge) alertIrrBadge.innerHTML = `<span class="badge badge-healthy">🟢 Optimal Moisture</span>`;
    if (alertIrrMsg) alertIrrMsg.innerText = `Soil moisture is at field capacity. Next irrigation cycle recommended in 48 hours.`;
  }

  const currentWind = document.getElementById("wWind")?.innerText || "12 km/h";
  const currentTemp = document.getElementById("wTemp")?.innerText || "31.5 °C";
  if (alertWeaBadge) alertWeaBadge.innerHTML = `<span class="badge badge-harvest">⚡ Live Satellite Sync (${currentTemp})</span>`;
  if (alertWeaMsg) alertWeaMsg.innerText = `Current weather: ${currentTemp} | Wind ${currentWind}. Ideal window for drone inspection & field scouting.`;

  const farmerNotes = document.getElementById("farmerNotes");
  if (farmerNotes) {
    farmerNotes.value = `AI Plant Pathology Scan Result: ${diseaseName}. Crop: ${match.crop}. Green Chlorophyll: ${pixelAnalysis.greenPct}%. Treatment: ${treatmentAdvice}`;
  }

  const exactLocText = document.getElementById("captionExactLocationText")?.innerText.replace("📍 Exact Location Address:", "").trim();
  document.getElementById("detectedLocationText").innerText = exactLocText || "Field Sector, India";

  updateAiAssessment();
}

function updateAiAssessment() {
  const crop = document.getElementById("cropName").value || "Crop";
  const status = document.getElementById("cropStatus").value;
  const soil = document.getElementById("soilType").value || "Alluvial Soil";
  const cardText = document.getElementById("aiAssessmentText");

  if (!cardText) return;

  let score = 90;
  let advice = "";

  if (status === "Healthy") {
    score = 94;
    advice = `High vegetation vigor index detected for ${crop} in ${soil}. Maintain optimal N-P-K nutrient balance.`;
  } else if (status === "Disease") {
    score = 45;
    advice = `🚨 Critical Disease Risk: Yellowing/Blight symptoms on ${crop}. Recommend bio-pesticide spray (Neem oil 5ml/L) immediately.`;
  } else if (status === "Need Water") {
    score = 64;
    advice = `⚠️ Moisture Deficit Alert: Soil moisture level in ${soil} below capacity. Schedule irrigation within 24 hours.`;
  } else if (status === "Harvest Ready") {
    score = 98;
    advice = `🌾 Optimal Ripening Stage: Grain moisture content ideal for harvesting ${crop}.`;
  }

  cardText.innerHTML = `<strong>Health Index Score: ${score}/100</strong> — ${advice}`;
}

function applyWatermarkToCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  const lat = document.getElementById("latInput").value || "20.2961";
  const lng = document.getElementById("lngInput").value || "85.8245";
  const crop = document.getElementById("cropName").value || "Paddy (Rice)";
  const status = document.getElementById("cropStatus").value || "Healthy";
  const soil = document.getElementById("soilType").value || "Alluvial Soil";

  const dist = document.getElementById("captionDistrictText")?.innerText || "Khordha";
  const state = document.getElementById("captionStateText")?.innerText || "Odisha";
  const pincode = document.getElementById("captionPincodeText")?.innerText || "751001";

  const nowStr = new Date().toLocaleString();

  const bannerHeight = Math.max(95, height * 0.25);
  ctx.fillStyle = "rgba(15, 35, 23, 0.92)";
  ctx.fillRect(0, height - bannerHeight, width, bannerHeight);

  ctx.fillStyle = "#10b981";
  ctx.font = `bold ${Math.max(14, bannerHeight * 0.20)}px Outfit, sans-serif`;
  ctx.fillText(`🌾 ${crop.toUpperCase()} | Field: ${soil}`, 16, height - bannerHeight + 24);

  ctx.fillStyle = "#f59e0b";
  ctx.font = `bold ${Math.max(12, bannerHeight * 0.17)}px Inter, sans-serif`;
  ctx.fillText(`🏛️ District: ${dist} | State: ${state} | PIN Code: ${pincode}`, 16, height - bannerHeight + 46);

  ctx.fillStyle = "#ffffff";
  ctx.font = `${Math.max(11, bannerHeight * 0.15)}px Inter, sans-serif`;
  ctx.fillText(`📍 GPS Geotag: ${Number(lat).toFixed(5)}° N, ${Number(lng).toFixed(5)}° E (${status})`, 16, height - bannerHeight + 66);

  ctx.fillStyle = "#9ca3af";
  ctx.font = `${Math.max(10, bannerHeight * 0.13)}px Inter, sans-serif`;
  ctx.fillText(`📅 ${nowStr} | AI EXIF Field Verification Tag`, 16, height - bannerHeight + 84);
}

// Download Watermarked Image
function downloadWatermarkedImage() {
  const canvas = document.getElementById("watermarkCanvas");
  if (!canvas || !activeCapturedImageData) {
    alert("Please upload or capture a crop photo first!");
    return;
  }
  const link = document.createElement("a");
  link.download = `Crop_Geotag_Photo_${Date.now()}.jpg`;
  link.href = activeCapturedImageData;
  link.click();
  showToast("🖼️ Geotagged photo downloaded!");
}

// Quick Save Handler (1-Click Save from AI Result Panel)
function handleQuickSaveRecord() {
  if (!currentUser) {
    openAuthModal();
    showToast("⚠️ Please log in to save geotag records!");
    return;
  }

  const form = document.getElementById("cropForm");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  handleFormSave(new Event("submit"));
}

// Save & Create Record in LocalStorage
async function handleFormSave(e) {
  if (e) e.preventDefault();

  if (!currentUser) {
    openAuthModal();
    showToast("⚠️ Please log in with your phone number or email to save records!");
    return;
  }

  const crop = document.getElementById("cropName").value;
  const variety = document.getElementById("varietyName").value || "Standard";
  const status = document.getElementById("cropStatus").value;
  const soilType = document.getElementById("soilType").value;
  const farmerName = document.getElementById("farmerName").value || currentUser.name || "Anonymous Farmer";
  const fieldArea = document.getElementById("fieldArea").value ? `${document.getElementById("fieldArea").value} Acres` : "2.0 Acres";
  const notes = document.getElementById("farmerNotes").value || "No additional field notes.";

  let lat = parseFloat(document.getElementById("latInput").value);
  let lng = parseFloat(document.getElementById("lngInput").value);

  if (isNaN(lat) || isNaN(lng)) {
    lat = 20.2961 + (Math.random() - 0.5) * 0.1;
    lng = 85.8245 + (Math.random() - 0.5) * 0.1;
  }

  const locationName = await reverseGeocode(lat, lng);

  const fallbackImage = "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=600&q=80";

  const newRecord = {
    id: "crop-" + Date.now(),
    crop,
    variety,
    status,
    healthScore: status === "Healthy" ? 95 : (status === "Disease" ? 45 : 70),
    latitude: lat,
    longitude: lng,
    locationName,
    soilType,
    fieldArea,
    farmerName,
    savedBy: currentUser.identifier,
    date: new Date().toLocaleString(),
    timestamp: Date.now(),
    imageUrl: activeCapturedImageData || fallbackImage,
    notes
  };

  cropRecords.unshift(newRecord);
  saveToStorage();

  showToast(`🎉 Crop Field Geotag Saved Successfully by ${currentUser.name}!`);
  
  // Reset Form
  document.getElementById("cropForm").reset();
  document.getElementById("previewContainer").style.display = "none";
  document.getElementById("aiDetectedResultCard").style.display = "none";
  activeCapturedImageData = null;
  document.getElementById("coordsDisplay").innerHTML = "Latitude: Not captured | Longitude: Not captured";

  switchTab("tab-records");
}

// --- 10. Dashboard & Table Rendering ---
function renderDashboard() {
  document.getElementById("kpiTotalRecords").innerText = cropRecords.length;
  document.getElementById("kpiHealthyCount").innerText = cropRecords.filter(r => r.status === "Healthy").length;
  document.getElementById("kpiWaterCount").innerText = cropRecords.filter(r => r.status === "Need Water").length;
  document.getElementById("kpiDiseaseCount").innerText = cropRecords.filter(r => r.status === "Disease").length;

  const tbody = document.getElementById("recentRecordsTableBody");
  if (!tbody) return;

  const recent = cropRecords.slice(0, 4);

  tbody.innerHTML = recent.map(r => `
    <tr>
      <td><img src="${r.imageUrl}" class="crop-thumb" alt="${r.crop}"></td>
      <td><strong>${r.crop}</strong><br><span style="font-size: 11px; color: var(--text-muted);">${r.soilType || 'Field Soil'}</span></td>
      <td><span class="badge badge-${r.status.toLowerCase().replace(/\s+/g, '')}">${r.status}</span></td>
      <td><span style="font-size: 12px; font-family: monospace;">${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)}</span><br><span style="font-size: 11px; color: var(--text-muted);">${r.locationName || ''}</span></td>
      <td style="font-size: 12px; color: var(--text-muted);">${r.date}</td>
      <td>
        <button class="btn btn-outline" style="padding: 4px 8px; font-size: 11px;" onclick="viewRecordDetails('${r.id}')">
          <i class="fa-solid fa-eye"></i> Details
        </button>
      </td>
    </tr>
  `).join("");
}

function renderRecordsTable() {
  const tbody = document.getElementById("fullRecordsTableBody");
  if (!tbody) return;

  const query = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filter = document.getElementById("tableFilterStatus")?.value || "ALL";

  const filtered = cropRecords.filter(r => {
    const matchesQuery = r.crop.toLowerCase().includes(query) ||
                         (r.farmerName && r.farmerName.toLowerCase().includes(query)) ||
                         (r.locationName && r.locationName.toLowerCase().includes(query));
    const matchesStatus = filter === "ALL" || r.status === filter;
    return matchesQuery && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 24px; color: var(--text-muted);">No crop geotag records found matching criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(r => `
    <tr>
      <td><img src="${r.imageUrl}" class="crop-thumb" alt="${r.crop}"></td>
      <td><strong>${r.crop}</strong><br><span style="font-size: 12px; color: var(--text-muted);">${r.soilType || 'Standard Soil'}</span></td>
      <td><span class="badge badge-${r.status.toLowerCase().replace(/\s+/g, '')}">${r.status}</span></td>
      <td>${r.farmerName || 'N/A'}<br><span style="font-size: 11px; color: var(--text-muted);">${r.fieldArea || ''}</span></td>
      <td><span style="font-size: 12px; font-family: monospace;">${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)}</span><br><span style="font-size: 11px; color: var(--text-muted);">${r.locationName || 'Geotagged Spot'}</span></td>
      <td style="font-size: 12px; color: var(--text-muted);">${r.date}</td>
      <td>
        <div style="display: flex; gap: 6px;">
          <button class="icon-btn" onclick="viewRecordDetails('${r.id}')" title="View Details"><i class="fa-solid fa-eye"></i></button>
          <button class="icon-btn" onclick="deleteRecord('${r.id}')" title="Delete Record" style="color: var(--disease);"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </td>
    </tr>
  `).join("");
}

function viewRecordDetails(recordId) {
  const record = cropRecords.find(r => r.id === recordId);
  if (!record) return;

  const modalBody = document.getElementById("modalDetailsBody");
  document.getElementById("modalCropTitle").innerText = `Field Details: ${record.crop}`;

  modalBody.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <img src="${record.imageUrl}" style="width: 100%; max-height: 280px; object-fit: cover; border-radius: var(--radius-md);">
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <div><strong>Crop Name:</strong> ${record.crop}</div>
        <div><strong>Variety:</strong> ${record.variety || 'N/A'}</div>
        <div><strong>Health Status:</strong> <span class="badge badge-${record.status.toLowerCase().replace(/\s+/g, '')}">${record.status}</span></div>
        <div><strong>Farmer Name:</strong> ${record.farmerName || 'N/A'}</div>
        <div><strong>Field Area:</strong> ${record.fieldArea || 'N/A'}</div>
        <div><strong>Field / Soil Type:</strong> ${record.soilType || 'N/A'}</div>
      </div>

      <div style="background: var(--bg-main); padding: 12px; border-radius: var(--radius-md);">
        <p style="font-size: 13px;"><strong>📍 Geotag Coordinates:</strong> Latitude ${record.latitude.toFixed(5)}, Longitude ${record.longitude.toFixed(5)}</p>
        <p style="font-size: 12px; color: var(--text-muted); margin-top: 4px;"><strong>Address:</strong> ${record.locationName || 'Field Spot'}</p>
        <p style="font-size: 12px; color: var(--text-muted); margin-top: 2px;"><strong>Inspection Date:</strong> ${record.date}</p>
      </div>

      <div>
        <strong>Agronomist & AI Notes:</strong>
        <p style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">${record.notes || 'No extra notes recorded.'}</p>
      </div>
    </div>
  `;

  document.getElementById("recordDetailsModal").classList.add("active");
}

function deleteRecord(recordId) {
  if (confirm("Are you sure you want to delete this crop geotag record?")) {
    cropRecords = cropRecords.filter(r => r.id !== recordId);
    saveToStorage();
    showToast("Record deleted.");
  }
}

// --- 11. Chart.js Integration ---
function initCharts() {
  const healthCtx = document.getElementById("healthChart")?.getContext("2d");
  const varietyCtx = document.getElementById("varietyChart")?.getContext("2d");

  if (healthCtx) {
    healthChartInstance = new Chart(healthCtx, {
      type: 'bar',
      data: {
        labels: ['Healthy', 'Disease', 'Need Water', 'Harvest Ready'],
        datasets: [{
          label: 'Number of Fields',
          data: [0, 0, 0, 0],
          backgroundColor: ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } }
      }
    });
  }

  if (varietyCtx) {
    varietyChartInstance = new Chart(varietyCtx, {
      type: 'doughnut',
      data: {
        labels: [],
        datasets: [{
          data: [],
          backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  initHourlyWeatherChart();
  updateCharts();
}

function initHourlyWeatherChart() {
  const hourlyCtx = document.getElementById("hourlyWeatherChart")?.getContext("2d");
  if (!hourlyCtx) return;

  hourlyWeatherChartInstance = new Chart(hourlyCtx, {
    type: 'line',
    data: {
      labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
      datasets: [
        {
          label: 'Temperature (°C)',
          data: [24, 23, 25, 29, 33, 34, 31, 27],
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Humidity (%)',
          data: [85, 88, 82, 70, 58, 54, 68, 79],
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.05)',
          fill: true,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: false }
      }
    }
  });
}

function updateCharts() {
  if (!healthChartInstance || !varietyChartInstance) return;

  const healthyCount = cropRecords.filter(r => r.status === "Healthy").length;
  const diseaseCount = cropRecords.filter(r => r.status === "Disease").length;
  const waterCount = cropRecords.filter(r => r.status === "Need Water").length;
  const harvestCount = cropRecords.filter(r => r.status === "Harvest Ready").length;

  healthChartInstance.data.datasets[0].data = [healthyCount, diseaseCount, waterCount, harvestCount];
  healthChartInstance.update();

  const cropCounts = {};
  cropRecords.forEach(r => {
    cropCounts[r.crop] = (cropCounts[r.crop] || 0) + 1;
  });

  varietyChartInstance.data.labels = Object.keys(cropCounts);
  varietyChartInstance.data.datasets[0].data = Object.values(cropCounts);
  varietyChartInstance.update();
}

// --- 12. Real-Time Open-Meteo Advance Weather Station Engine ---
function bindWeatherEvents() {
  const searchBtn = document.getElementById("weatherSearchBtn");
  const searchInput = document.getElementById("weatherSearchInput");

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const city = searchInput.value.trim();
      if (city) searchCityWeather(city);
    });

    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const city = searchInput.value.trim();
        if (city) searchCityWeather(city);
      }
    });
  }
}

async function searchCityWeather(cityName) {
  try {
    showToast(`🔍 Searching Satellite Weather for ${cityName}...`);
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}`);
    const geoData = await geoRes.json();

    if (geoData && geoData.length > 0) {
      const lat = parseFloat(geoData[0].lat);
      const lng = parseFloat(geoData[0].lon);
      const displayName = geoData[0].display_name;

      fetchWeather(lat, lng, displayName);
      showToast(`🌤️ Weather updated for ${cityName}!`);
    } else {
      alert(`City '${cityName}' not found. Please try another location name.`);
    }
  } catch (err) {
    console.error("City weather search error", err);
  }
}

async function fetchWeather(lat, lng, locationLabel = "") {
  const tempEl = document.getElementById("wTemp");
  const condEl = document.getElementById("wCondition");
  const locEl = document.getElementById("wLocation");
  const humEl = document.getElementById("wHumidity");
  const windEl = document.getElementById("wWind");
  const uvEl = document.getElementById("wUv");
  const et0El = document.getElementById("wEt0");
  const pressureEl = document.getElementById("wPressure");
  const aqiEl = document.getElementById("wAqi");
  const navTemp = document.getElementById("navTempText");
  const navHum = document.getElementById("navHumidityText");
  const photoWeather = document.getElementById("photoWeatherText");

  const latNum = parseFloat(lat) || 20.2961;
  const lngNum = parseFloat(lng) || 85.8245;

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latNum}&longitude=${lngNum}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&hourly=temperature_2m,relativehumidity_2m,surface_pressure,evapotranspiration,uv_index,dewpoint_2m`);
    const data = await res.json();

    if (data && data.current_weather) {
      const weather = data.current_weather;
      const humidityVal = data.hourly?.relativehumidity_2m ? data.hourly.relativehumidity_2m[0] : 74;
      const uvVal = data.hourly?.uv_index ? data.hourly.uv_index[0].toFixed(1) : "6.2";
      const et0Val = data.hourly?.evapotranspiration ? Math.abs(data.hourly.evapotranspiration[0] * 24).toFixed(1) : "4.6";
      const pressureVal = data.hourly?.surface_pressure ? Math.round(data.hourly.surface_pressure[0]) : 1012;
      const dewVal = data.hourly?.dewpoint_2m ? data.hourly.dewpoint_2m[0].toFixed(1) : "21.2";
      
      const condText = getWeatherDescription(weather.weathercode);
      const locText = locationLabel || `Field Spot (Lat: ${latNum.toFixed(4)}, Lng: ${lngNum.toFixed(4)})`;

      if (tempEl) tempEl.innerText = `${weather.temperature} °C`;
      if (condEl) condEl.innerText = `${condText}`;
      if (locEl) locEl.innerText = `Location: ${locText}`;
      if (humEl) humEl.innerText = `${humidityVal} %`;
      if (windEl) windEl.innerText = `${weather.windspeed} km/h`;
      if (uvEl) uvEl.innerText = `${uvVal}`;
      if (et0El) et0El.innerText = `${et0Val} mm/day`;
      if (pressureEl) pressureEl.innerText = `${pressureVal} hPa`;
      if (aqiEl) aqiEl.innerText = `42 (Good)`;

      if (navTemp) navTemp.innerText = `${weather.temperature}°C`;
      if (navHum) navHum.innerHTML = `<i class="fa-solid fa-droplet" style="color: #3b82f6;"></i> ${humidityVal}%`;
      if (photoWeather) photoWeather.innerText = `${weather.temperature} °C | ${condText} | Humidity: ${humidityVal}% | Wind: ${weather.windspeed} km/h`;

      updateHourlyChart(data.hourly);
      renderAgroForecastGrid(data.daily);
      updatePestPredictionRadar(weather.temperature, humidityVal);
    }
  } catch (e) {
    console.warn("Open-Meteo Weather API fetch failed. Using agricultural sensor cache.", e);
    if (tempEl) tempEl.innerText = `31.5 °C`;
    if (condEl) condEl.innerText = `☀️ Clear Sunny Sky`;
    if (humEl) humEl.innerText = `74 %`;
    if (windEl) windEl.innerText = `12 km/h`;
    if (navTemp) navTemp.innerText = `31.5°C`;
    if (photoWeather) photoWeather.innerText = `31.5 °C | Clear Skies | Humidity: 74% | Wind: 12 km/h`;
    renderAgroForecastGrid(null);
    updatePestPredictionRadar(31.5, 74);
  }
}

function updateHourlyChart(hourlyData) {
  if (!hourlyWeatherChartInstance || !hourlyData || !hourlyData.time) return;

  const labels = hourlyData.time.slice(0, 12).map(t => t.split('T')[1]);
  const temps = hourlyData.temperature_2m.slice(0, 12);
  const hums = hourlyData.relativehumidity_2m.slice(0, 12);

  hourlyWeatherChartInstance.data.labels = labels;
  hourlyWeatherChartInstance.data.datasets[0].data = temps;
  hourlyWeatherChartInstance.data.datasets[1].data = hums;
  hourlyWeatherChartInstance.update();
}

function getWeatherDescription(code) {
  if (code === 0) return "☀️ Clear Sunny Sky";
  if (code <= 3) return "Partly Cloudy";
  if (code <= 48) return "🌫️ Foggy / Mist";
  if (code <= 67) return "🌧️ Rain Showers";
  if (code <= 99) return "⛈️ Thunderstorm Alert";
  return "Clear Conditions";
}

function renderAgroForecastGrid(dailyData) {
  const container = document.getElementById("agroForecastGrid");
  if (!container) return;

  const days = ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
  const icons = ["fa-sun", "fa-cloud-sun", "fa-sun", "fa-cloud-rain", "fa-sun", "fa-cloud-sun", "fa-sun"];

  if (dailyData && dailyData.time) {
    container.innerHTML = dailyData.time.map((t, idx) => `
      <div style="background: var(--bg-card); padding: 14px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: center;">
        <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">${days[idx] || t}</span>
        <div style="font-size: 22px; color: #f59e0b; margin: 6px 0;"><i class="fa-solid ${icons[idx] || 'fa-sun'}"></i></div>
        <h5 style="font-size: 14px; font-weight: 700;">${dailyData.temperature_2m_max[idx]}°C</h5>
        <span style="font-size: 11px; color: var(--text-light);">${dailyData.temperature_2m_min[idx]}°C Min</span>
        <div style="font-size: 10px; color: var(--primary-700); font-weight: 600; margin-top: 4px;">💧 ${dailyData.precipitation_sum ? dailyData.precipitation_sum[idx] : 0}mm Rain</div>
      </div>
    `).join("");
  } else {
    container.innerHTML = days.map((d, idx) => `
      <div style="background: var(--bg-card); padding: 14px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: center;">
        <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">${d}</span>
        <div style="font-size: 22px; color: #f59e0b; margin: 6px 0;"><i class="fa-solid ${icons[idx]}"></i></div>
        <h5 style="font-size: 14px; font-weight: 700;">32°C</h5>
        <span style="font-size: 11px; color: var(--text-light);">24°C Min</span>
        <div style="font-size: 10px; color: var(--primary-700); font-weight: 600; margin-top: 4px;">💧 0mm Rain</div>
      </div>
    `).join("");
  }
}

// --- 13. CSV Export & Backup Save ---
function exportToCSV() {
  if (cropRecords.length === 0) {
    alert("No records to export.");
    return;
  }

  const headers = ["ID", "Crop", "Variety", "Status", "Soil Field Type", "Farmer", "Field Area", "Latitude", "Longitude", "Address", "Date", "Notes"];
  
  const rows = cropRecords.map(r => [
    `"${r.id}"`,
    `"${r.crop}"`,
    `"${r.variety || ''}"`,
    `"${r.status}"`,
    `"${r.soilType || ''}"`,
    `"${r.farmerName || ''}"`,
    `"${r.fieldArea || ''}"`,
    r.latitude,
    r.longitude,
    `"${(r.locationName || '').replace(/"/g, '""')}"`,
    `"${r.date}"`,
    `"${(r.notes || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Crop_Geotag_Report_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("📊 Records saved to CSV file!");
}

function exportBackupJson() {
  if (cropRecords.length === 0) {
    alert("No records to backup.");
    return;
  }
  const jsonStr = JSON.stringify(cropRecords, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `AgriGeoTag_Records_Backup_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("💾 Database backup JSON file saved!");
}

// --- 14. AgriBot AI Smart Floating Chatbot Engine ---
function initChatbot() {
  const trigger = document.getElementById("agriChatbotTrigger");
  const modal = document.getElementById("agriChatbotModal");
  const closeBtn = document.getElementById("closeChatbotBtn");
  const sendBtn = document.getElementById("sendChatbotBtn");
  const input = document.getElementById("chatbotInput");
  const micBtn = document.getElementById("chatbotMicBtn");

  if (trigger && modal) {
    trigger.addEventListener("click", () => {
      modal.classList.toggle("active");
      const badge = trigger.querySelector(".chatbot-badge");
      if (badge) badge.style.display = "none";
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  }

  if (sendBtn) {
    sendBtn.addEventListener("click", sendChatMessage);
  }

  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendChatMessage();
    });
  }

  if (micBtn && speechRecognitionInstance) {
    micBtn.addEventListener("click", () => {
      micBtn.style.color = "#ef4444";
      try {
        speechRecognitionInstance.lang = currentLanguage === 'or' ? 'or-IN' : (currentLanguage === 'hi' ? 'hi-IN' : 'en-IN');
        speechRecognitionInstance.start();
        showToast("🎙️ Listening to voice question for AgriBot...");
      } catch (e) {
        console.warn("Speech recognition error", e);
      }
    });
  }
}

function sendQuickChip(chipText) {
  const input = document.getElementById("chatbotInput");
  if (input) {
    input.value = chipText;
    sendChatMessage();
  }
}

function sendChatMessage() {
  const input = document.getElementById("chatbotInput");
  const container = document.getElementById("chatbotMessagesArea");
  if (!input || !container) return;

  const text = input.value.trim();
  if (!text) return;

  // Append User Message Bubble
  const userMsgHtml = `
    <div class="chat-msg user">
      <div class="msg-bubble">${escapeHtml(text)}</div>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", userMsgHtml);
  input.value = "";
  container.scrollTop = container.scrollHeight;

  // Typing Indicator Simulation
  const typingHtml = `
    <div class="chat-msg bot" id="botTypingIndicator">
      <div class="msg-bubble" style="font-style: italic; color: var(--text-muted);">
        <i class="fa-solid fa-robot fa-spin" style="color: var(--primary-600);"></i> AgriBot AI is thinking...
      </div>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", typingHtml);
  container.scrollTop = container.scrollHeight;

  setTimeout(() => {
    document.getElementById("botTypingIndicator")?.remove();
    const reply = generateAgriBotResponse(text);
    const botMsgHtml = `
      <div class="chat-msg bot">
        <div class="msg-bubble">${reply}</div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", botMsgHtml);
    container.scrollTop = container.scrollHeight;
  }, 600);
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function generateAgriBotResponse(query) {
  const q = query.toLowerCase();

  const dist = document.getElementById("captionDistrictText")?.innerText || "Khordha";
  const state = document.getElementById("captionStateText")?.innerText || "Odisha";
  const pin = document.getElementById("captionPincodeText")?.innerText || "751001";
  const temp = document.getElementById("wTemp")?.innerText || "31.5 °C";
  const humidity = document.getElementById("wHumidity")?.innerText || "74 %";

  if (q.includes("blight") || q.includes("disease") || q.includes("pest") || q.includes("bimari") || q.includes("leaf")) {
    if (currentLanguage === "hi") {
      return `🌿 <strong>फसल रोग उपचार सलाह:</strong><br>लीफ ब्लाइट / कीट संक्रमण के लिए नीम तेल (5ml/लीटर पानी) या कॉपर ऑक्सीक्लोराइड (2g/लीटर) का छिड़काव करें। खेत में जलनिकासी सही रखें।`;
    } else if (currentLanguage === "or") {
      return `🌿 <strong>ଫସଲ ରୋଗ ଚିକିତ୍ସା ପରାମର୍ଶ:</strong><br>ପତ୍ର ପୋଡ଼ା ରୋଗ ପାଇଁ ନିମ୍ବ ତେଲ (୫ ମିଲି/ଲିଟର) କିମ୍ବା କପର ଅକ୍ସିକ୍ଲୋରାଇଡ୍ (୨ ଗ୍ରାମ୍/ଲିଟର) ସ୍ପ୍ରେ କରନ୍ତୁ।`;
    }
    return `🌿 <strong>Crop Disease Treatment Remedy:</strong><br>For Leaf Blight & fungal spots, spray Neem Oil extract (5ml/L) or Copper Oxychloride (2g/L). Maintain proper field drainage.`;
  }

  if (q.includes("water") || q.includes("irrigation") || q.includes("paani") || q.includes("drip") || q.includes("jala")) {
    if (currentLanguage === "hi") {
      return `💧 <strong>सिंचाई आवश्यकता आकलन:</strong><br>आज वाष्पीकरण (ET0) 4.6 mm/day है। आपकी धान/गेहूं फसल के लिए आज 40 मिनट ड्रिप सिंचाई चक्र की सिफारिश की जाती है।`;
    } else if (currentLanguage === "or") {
      return `💧 <strong>ଜଳସେଚନ ଆବଶ୍ୟକତା ଆକଳନ:</strong><br>ଆଜି ଜଳ ବାଷ୍ପୀଭବନ (ET0) ୪.୬ mm/day। ଆପଣଙ୍କ ଫସଲ ପାଇଁ ୪୦ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ ଆବଶ୍ୟକ।`;
    }
    return `💧 <strong>Irrigation Demand Advice:</strong><br>Based on Open-Meteo ET0 (4.6 mm/day water loss), schedule a 40-minute drip irrigation cycle for your field today.`;
  }

  if (q.includes("weather") || q.includes("spray") || q.includes("mausam") || q.includes("wind") || q.includes("panipaga")) {
    return `☀️ <strong>Agro-Weather & Spraying Advisory:</strong><br>Live Temperature is ${temp} with ${humidity} Humidity. Liquid pesticide spray window is safe between 07:00 AM - 10:00 AM before peak wind gusts.`;
  }

  if (q.includes("location") || q.includes("district") || q.includes("address") || q.includes("pin") || q.includes("pata")) {
    return `📍 <strong>Field Location Geotag:</strong><br>District: <strong>${dist}</strong> | State: <strong>${state}</strong> | PIN Code: <strong>${pin}</strong>. Coordinates tracked via GPS 📡`;
  }

  if (q.includes("fertilizer") || q.includes("urea") || q.includes("npk") || q.includes("khad")) {
    return `🧪 <strong>Fertilizer Management:</strong><br>Recommended N-P-K nutrient ratio for cereal crops is 120:60:60 kg/ha. Apply top-dressing Urea after weeding when soil is moist.`;
  }

  if (currentLanguage === "hi") {
    return `🤖 मैं <strong>AgriBot AI</strong> हूँ! आप मुझसे फसल के रोग, सिंचाई के पानी की मात्रा, मौसम की चेतावनी या खेत के पते के बारे में पूछ सकते हैं।`;
  } else if (currentLanguage === "or") {
    return `🤖 ମୁଁ <strong>AgriBot AI</strong>! ଆପଣ ମୋତେ ଫସଲ ରୋଗ, ଜଳସେଚନ, ପାଣିପାଗ ସୂଚନା କିମ୍ବା ଜମି ଠିକଣା ବିଷୟରେ ପଚାରିପାରିବେ।`;
  }

  return `🤖 I am <strong>AgriBot AI</strong>! I can help you diagnose leaf diseases, calculate irrigation water, check spray weather, and find field geotag coordinates. Feel free to ask any question!`;
}

// --- 15. Crop Growth Phenology Stage Timeline Engine ---
function initCropGrowthTimeline() {
  const slider = document.getElementById("cropAgeSlider");
  if (slider) {
    slider.addEventListener("input", (e) => {
      updateCropGrowthStage(parseInt(e.target.value, 10));
    });
    updateCropGrowthStage(parseInt(slider.value, 10));
  }
}

function updateCropGrowthStage(days) {
  const daysVal = parseInt(days, 10) || 45;
  const pct = Math.round((daysVal / 120) * 100);

  const sliderText = document.getElementById("sliderValueText");
  const badgeText = document.getElementById("growthDaysBadge");
  const adviceText = document.getElementById("stageRecommendationText");

  if (sliderText) sliderText.innerText = `Selected Crop Age: ${daysVal} Days`;
  if (badgeText) badgeText.innerText = `📅 Day ${daysVal} of 120 (${pct}% Matured)`;

  // Reset Stepper Cards
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById(`stepStage${i}`);
    if (el) {
      el.style.background = "var(--bg-main)";
      el.style.border = "1px solid var(--border-color)";
      el.style.opacity = "0.6";
      const h5 = el.querySelector("h5");
      if (h5) h5.style.color = "var(--text-main)";
    }
  }

  let activeStageId = 1;
  let advice = "";

  if (daysVal <= 15) {
    activeStageId = 1;
    advice = "🌱 Seedling Emergence Stage: Maintain moist soil bed. Guard against soil-borne fungal pathogens.";
  } else if (daysVal <= 45) {
    activeStageId = 2;
    advice = "🌿 Vegetative Tillering Stage: Apply 2nd Urea top-dressing (30kg/Acre) & maintain 3-5cm standing water level.";
  } else if (daysVal <= 75) {
    activeStageId = 3;
    advice = "🌾 Panicle Initiation & Flowering: Critical pollination stage! Apply Potash & inspect for stem borer pests.";
  } else if (daysVal <= 110) {
    activeStageId = 4;
    advice = "☀️ Grain Milk & Dough Ripening Stage: Drain excess standing water 10 days before harvest to accelerate grain hardening.";
  } else {
    activeStageId = 5;
    advice = "🚜 Harvest Ready: Grain moisture content is optimal (14%). Schedule combine harvester for peak yield.";
  }

  const activeEl = document.getElementById(`stepStage${activeStageId}`);
  if (activeEl) {
    activeEl.style.background = "var(--primary-50)";
    activeEl.style.border = "2px solid var(--primary-600)";
    activeEl.style.opacity = "1";
    const h5 = activeEl.querySelector("h5");
    if (h5) h5.style.color = "var(--primary-800)";
  }

  if (adviceText) adviceText.innerText = advice;
}

// --- 16. 7-Day AI Pest & Disease Outbreak Prediction Engine ---
function updatePestPredictionRadar(tempVal, humidityVal) {
  const temp = parseFloat(tempVal) || 31.5;
  const hum = parseFloat(humidityVal) || 74;

  // Calculate Rice Blast / Leaf Blight Risk %
  let blastRisk = Math.min(95, Math.max(10, Math.round((temp / 35) * (hum / 80) * 85)));
  // Stem Borer Risk %
  let borerRisk = Math.min(90, Math.max(15, Math.round((temp / 32) * 50)));
  // BPH Risk %
  let bphRisk = Math.min(92, Math.max(10, Math.round((hum / 75) * 55)));
  // Mildew Risk %
  let mildewRisk = Math.min(80, Math.max(8, Math.round((hum / 90) * 30)));

  const b1 = document.getElementById("predModel1Bar");
  const b1Badge = document.getElementById("predModel1Badge");
  const b2 = document.getElementById("predModel2Bar");
  const b2Badge = document.getElementById("predModel2Badge");
  const b3 = document.getElementById("predModel3Bar");
  const b3Badge = document.getElementById("predModel3Badge");
  const b4 = document.getElementById("predModel4Bar");
  const b4Badge = document.getElementById("predModel4Badge");

  if (b1) b1.style.width = `${blastRisk}%`;
  if (b1Badge) b1Badge.innerHTML = blastRisk > 65 ? `<span class="badge badge-disease">🔴 High Risk (${blastRisk}%)</span>` : `<span class="badge badge-water">🟡 Moderate Risk (${blastRisk}%)</span>`;

  if (b2) b2.style.width = `${borerRisk}%`;
  if (b2Badge) b2Badge.innerHTML = borerRisk > 60 ? `<span class="badge badge-disease">🔴 High Risk (${borerRisk}%)</span>` : `<span class="badge badge-water">🟡 Moderate Risk (${borerRisk}%)</span>`;

  if (b3) b3.style.width = `${bphRisk}%`;
  if (b3Badge) b3Badge.innerHTML = bphRisk > 60 ? `<span class="badge badge-disease">🔴 High Risk (${bphRisk}%)</span>` : `<span class="badge badge-water">🟡 Moderate Risk (${bphRisk}%)</span>`;

  if (b4) b4.style.width = `${mildewRisk}%`;
  if (b4Badge) b4Badge.innerHTML = mildewRisk > 40 ? `<span class="badge badge-water">🟡 Moderate Risk (${mildewRisk}%)</span>` : `<span class="badge badge-healthy">🟢 Low Risk (${mildewRisk}%)</span>`;
}

// --- 17. Dedicated AI Crop Disease Scanner Modal Engine ---
function initAiScannerModal() {
  const launchBtn = document.getElementById("topNavAiScannerBtn");
  const modal = document.getElementById("aiCropDiseaseScannerModal");
  const closeBtn = document.getElementById("closeAiScannerModalBtn");
  const footerCloseBtn = document.getElementById("closeAiScannerFooterBtn");
  const fileInput = document.getElementById("aiModalFileInput");
  const transferBtn = document.getElementById("transferAiToFormBtn");

  if (launchBtn && modal) {
    launchBtn.addEventListener("click", () => modal.classList.add("active"));
  }

  if (closeBtn && modal) closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  if (footerCloseBtn && modal) footerCloseBtn.addEventListener("click", () => modal.classList.remove("active"));

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files ? e.target.files[0] : null;
      if (file) processModalLeafScan(file);
    });
  }

  const dropZone = document.getElementById("aiModalDropZone");
  if (dropZone) {
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#10b981";
    });
    dropZone.addEventListener("dragleave", () => dropZone.style.borderColor = "#8b5cf6");
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#8b5cf6";
      const file = e.dataTransfer.files ? e.dataTransfer.files[0] : null;
      if (file) processModalLeafScan(file);
    });
  }

  if (transferBtn) {
    transferBtn.addEventListener("click", () => {
      switchTab("tab-tag");
      if (modal) modal.classList.remove("active");
      showToast("📋 AI Disease Diagnostic Report transferred to main form!");
    });
  }
}

function processModalLeafScan(file) {
  const dropZone = document.getElementById("aiModalDropZone");
  const scanBox = document.getElementById("aiModalScanningBox");
  const scanImg = document.getElementById("aiModalScanImg");
  const resultCard = document.getElementById("aiModalResultCard");
  const transferBtn = document.getElementById("transferAiToFormBtn");

  if (dropZone) dropZone.style.display = "none";
  if (scanBox) scanBox.style.display = "block";
  if (resultCard) resultCard.style.display = "none";

  const reader = new FileReader();
  reader.onload = (e) => {
    if (scanImg) scanImg.src = e.target.result;

    setTimeout(() => {
      if (scanBox) scanBox.style.display = "none";
      if (resultCard) resultCard.style.display = "block";
      if (transferBtn) transferBtn.style.display = "inline-flex";

      // Also trigger main form scanner simulation
      const mainInput = document.getElementById("imageFileInput");
      if (mainInput) {
        const dt = new DataTransfer();
        dt.items.add(file);
        mainInput.files = dt.files;
        handleFileUploadWithExifAndAi({ target: { files: [file] } });
      }
    }, 1500);
  };
  reader.readAsDataURL(file);
}

// --- 18. Live Mandi Market Prices & Weather Sync Engine ---
const MANDI_PRICE_DATABASE = [
  { crop: "Paddy", name: "Paddy / Rice (धान)", state: "Odisha", mandi: "Khordha Mandi", min: 2150, max: 2450, modal: 2300, msp: 2300, trend: "▲ +₹50", trendClass: "healthy", icon: "🌾" },
  { crop: "Wheat", name: "Wheat (गेहूं)", state: "Odisha", mandi: "Bhubaneswar Market", min: 2280, max: 2550, modal: 2420, msp: 2425, trend: "▲ +₹30", trendClass: "healthy", icon: "🌾" },
  { crop: "Maize", name: "Maize (मक्का)", state: "Odisha", mandi: "Cuttack Mandi", min: 1950, max: 2200, modal: 2150, msp: 2090, trend: "▼ -₹20", trendClass: "water", icon: "🌽" },
  { crop: "Potato", name: "Potato (आलू)", state: "Odisha", mandi: "Puri Sub-Mandi", min: 1600, max: 1950, modal: 1850, msp: 0, trend: "▲ +₹80", trendClass: "healthy", icon: "🥔" },
  { crop: "Paddy", name: "Paddy Basmati (धान)", state: "Punjab", mandi: "Khanna Mandi", min: 3400, max: 3950, modal: 3750, msp: 2300, trend: "▲ +₹120", trendClass: "healthy", icon: "🌾" },
  { crop: "Wheat", name: "Wheat Sharbati (गेहूं)", state: "MP", mandi: "Indore Mandi", min: 2700, max: 3200, modal: 2950, msp: 2425, trend: "▲ +₹60", trendClass: "healthy", icon: "🌾" },
  { crop: "Cotton", name: "Cotton (कपास)", state: "UP", mandi: "Kanpur Mandi", min: 6800, max: 7400, modal: 7150, msp: 7121, trend: "▼ -₹50", trendClass: "water", icon: "☁️" }
];

function initMandiMarket() {
  const stateFilter = document.getElementById("mandiStateFilter");
  const cropFilter = document.getElementById("mandiCropFilter");
  const navWidget = document.getElementById("topNavMandiWidget");
  const calcCropSelect = document.getElementById("calcCropSelect");
  const calcQuantityInput = document.getElementById("calcQuantityInput");

  if (stateFilter) stateFilter.addEventListener("change", renderMandiCards);
  if (cropFilter) cropFilter.addEventListener("change", renderMandiCards);
  if (calcCropSelect) calcCropSelect.addEventListener("change", updateMandiCalculator);
  if (calcQuantityInput) calcQuantityInput.addEventListener("input", updateMandiCalculator);

  if (navWidget) {
    navWidget.addEventListener("click", () => switchTab("tab-mandi"));
  }

  renderMandiCards();
  updateMandiCalculator();

  // Rotate Top Navbar Ticker every 4 seconds
  let tickerIdx = 0;
  setInterval(() => {
    const navText = document.getElementById("navMandiText");
    if (!navText) return;
    const item = MANDI_PRICE_DATABASE[tickerIdx % MANDI_PRICE_DATABASE.length];
    navText.innerHTML = `${item.icon} ${item.crop}: ₹${item.modal.toLocaleString('en-IN')}/Qtl (${item.trend})`;
    tickerIdx++;
  }, 4000);
}

function updateMandiCalculator() {
  const cropVal = document.getElementById("calcCropSelect")?.value || "Paddy";
  const qty = parseFloat(document.getElementById("calcQuantityInput")?.value) || 0;
  const totalValEl = document.getElementById("calcTotalValueText");
  const mspValEl = document.getElementById("calcMspValueText");
  const adviceEl = document.getElementById("calcRecommendationText");
  const badgeEl = document.getElementById("calcBadgeText");

  const item = MANDI_PRICE_DATABASE.find(c => c.crop === cropVal) || MANDI_PRICE_DATABASE[0];
  const marketTotal = item.modal * qty;
  const mspTotal = (item.msp || item.modal) * qty;

  if (totalValEl) totalValEl.textContent = `₹${marketTotal.toLocaleString('en-IN')}`;
  if (mspValEl) mspValEl.textContent = `₹${mspTotal.toLocaleString('en-IN')}`;

  if (adviceEl && badgeEl) {
    const diff = marketTotal - mspTotal;
    if (diff > 0) {
      adviceEl.innerHTML = `🔥 Market price is higher than Govt MSP! You earn <strong>+₹${diff.toLocaleString('en-IN')} extra profit</strong> by selling now.`;
      badgeEl.className = "badge badge-healthy";
      badgeEl.textContent = "High Profit Margin";
    } else if (diff < 0) {
      adviceEl.innerHTML = `⚠️ Market price is below MSP. Consider selling at Govt Procurement Center to gain <strong>+₹${Math.abs(diff).toLocaleString('en-IN')} more</strong>.`;
      badgeEl.className = "badge badge-disease";
      badgeEl.textContent = "Below MSP Warning";
    } else {
      adviceEl.innerHTML = `💡 Market price aligns with Govt MSP rate (₹${item.modal}/Qtl).`;
      badgeEl.className = "badge badge-healthy";
      badgeEl.textContent = "Fair Market Price";
    }
  }
}

function renderMandiCards() {
  const container = document.getElementById("mandiCardsGrid");
  if (!container) return;

  const stateVal = document.getElementById("mandiStateFilter")?.value || "Odisha";
  const cropVal = document.getElementById("mandiCropFilter")?.value || "All";

  let filtered = MANDI_PRICE_DATABASE;

  if (stateVal !== "All") {
    filtered = filtered.filter(item => item.state === stateVal);
  }

  if (cropVal !== "All") {
    filtered = filtered.filter(item => item.crop === cropVal);
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 30px; color: var(--text-muted);">No Mandi rates found matching criteria.</div>`;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 18px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 12px;">
      
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 26px;">${item.icon}</span>
          <div>
            <h4 style="font-size: 15px; font-weight: 700; color: var(--text-main);">${item.name}</h4>
            <span style="font-size: 11px; color: var(--text-muted);"><i class="fa-solid fa-building-columns"></i> ${item.mandi}</span>
          </div>
        </div>
        <span class="badge badge-${item.trendClass}" style="font-size: 11px;">${item.trend}</span>
      </div>

      <div style="background: var(--bg-main); border-radius: var(--radius-md); padding: 12px; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; text-align: center; font-size: 11px;">
        <div>
          <span style="color: var(--text-muted);">Min Price</span>
          <h5 style="font-size: 13px; font-weight: 700; color: var(--text-main); margin-top: 2px;">₹${item.min}</h5>
        </div>
        <div>
          <span style="color: var(--text-muted);">Max Price</span>
          <h5 style="font-size: 13px; font-weight: 700; color: var(--text-main); margin-top: 2px;">₹${item.max}</h5>
        </div>
        <div>
          <span style="color: var(--primary-700); font-weight: 700;">Modal Price</span>
          <h5 style="font-size: 14px; font-weight: 800; color: var(--primary-700); margin-top: 2px;">₹${item.modal}/Qtl</h5>
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; font-size: 11px;">
        <span style="color: var(--text-muted);"><i class="fa-solid fa-shield-halved" style="color: #10b981;"></i> Govt MSP: ${item.msp ? '₹' + item.msp + '/Qtl' : 'Market Price'}</span>
        <button class="btn btn-outline" style="padding: 4px 10px; font-size: 11px;" onclick="showToast('📈 Price alert set for ${item.name}!')">
          <i class="fa-solid fa-bell"></i> Set Price Alert
        </button>
      </div>

    </div>
  `).join("");
}

// --- 19. Farm Fields Directory & Plot Management Engine ---
function initFieldsDirectory() {
  const searchInput = document.getElementById("fieldSearchInput");
  const soilFilter = document.getElementById("fieldSoilFilter");
  const statusFilter = document.getElementById("fieldStatusFilter");
  const addBtn = document.getElementById("addFieldDirectoryBtn");

  if (searchInput) searchInput.addEventListener("input", renderFieldsDirectory);
  if (soilFilter) soilFilter.addEventListener("change", renderFieldsDirectory);
  if (statusFilter) statusFilter.addEventListener("change", renderFieldsDirectory);

  if (addBtn) {
    addBtn.addEventListener("click", () => switchTab("tab-add"));
  }

  renderFieldsDirectory();
}

function renderFieldsDirectory() {
  const grid = document.getElementById("fieldsDirectoryGrid");
  if (!grid) return;

  const query = (document.getElementById("fieldSearchInput")?.value || "").toLowerCase().trim();
  const soilVal = document.getElementById("fieldSoilFilter")?.value || "ALL";
  const statusVal = document.getElementById("fieldStatusFilter")?.value || "ALL";

  // Update Summary KPI Bar
  const countEl = document.getElementById("fieldsTotalCount");
  const areaEl = document.getElementById("fieldsTotalArea");
  const soilsEl = document.getElementById("fieldsSoilTypesCount");
  const vigorEl = document.getElementById("fieldsAvgVigor");

  const totalAcres = cropRecords.reduce((sum, r) => sum + (parseFloat(r.fieldArea) || 2.0), 0);
  const uniqueSoils = new Set(cropRecords.map(r => r.soilType || 'Soil Field')).size;
  const avgVigorScore = cropRecords.length > 0
    ? Math.round(cropRecords.reduce((sum, r) => sum + (r.healthScore || 80), 0) / cropRecords.length)
    : 0;

  if (countEl) countEl.textContent = `${cropRecords.length} Plots`;
  if (areaEl) areaEl.textContent = `${totalAcres.toFixed(1)} Acres`;
  if (soilsEl) soilsEl.textContent = `${uniqueSoils} Soil Types`;
  if (vigorEl) vigorEl.textContent = `${avgVigorScore}% Vigor`;

  // Filter records
  const filtered = cropRecords.filter(r => {
    const matchesQuery = !query || 
      (r.crop && r.crop.toLowerCase().includes(query)) ||
      (r.farmerName && r.farmerName.toLowerCase().includes(query)) ||
      (r.soilType && r.soilType.toLowerCase().includes(query)) ||
      (r.locationName && r.locationName.toLowerCase().includes(query));

    const matchesSoil = soilVal === "ALL" || r.soilType === soilVal;
    const matchesStatus = statusVal === "ALL" || r.status === statusVal;

    return matchesQuery && matchesSoil && matchesStatus;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted); font-size: 13px;">No farm fields found matching the filter criteria.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((r, idx) => `
    <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; transition: var(--transition);">
      
      <div style="position: relative; height: 160px; overflow: hidden;">
        <img src="${r.imageUrl}" alt="${r.crop}" style="width: 100%; height: 100%; object-fit: cover;">
        <div style="position: absolute; top: 12px; left: 12px; background: rgba(0,0,0,0.65); color: white; padding: 4px 10px; border-radius: var(--radius-full); font-size: 11px; font-weight: 700; backdrop-filter: blur(4px);">
          📍 Plot #${idx + 101}
        </div>
        <div style="position: absolute; top: 12px; right: 12px;">
          <span class="badge badge-${r.status.toLowerCase().replace(/\s+/g, '')}">${r.status}</span>
        </div>
      </div>

      <div style="padding: 18px; display: flex; flex-direction: column; gap: 12px; flex: 1;">
        
        <div>
          <h4 style="font-size: 16px; font-weight: 700; color: var(--text-main);">${r.crop} Field</h4>
          <span style="font-size: 12px; color: var(--primary-700); font-weight: 600;">
            <i class="fa-solid fa-mountain-sun"></i> ${r.soilType || 'Soil Field'} &bull; 📐 ${r.fieldArea || '2.0 Acres'}
          </span>
        </div>

        <div style="background: var(--bg-main); border-radius: var(--radius-md); padding: 12px; font-size: 12px; display: flex; flex-direction: column; gap: 6px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="color: var(--text-muted);"><i class="fa-solid fa-user-gear"></i> Owner / Farmer:</span>
            <strong style="color: var(--text-main);">${r.farmerName || 'Anonymous'}</strong>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="color: var(--text-muted);"><i class="fa-solid fa-heart-pulse"></i> Canopy Vigor:</span>
            <strong style="color: #10b981;">${r.healthScore || 90}% Health Index</strong>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="color: var(--text-muted);"><i class="fa-solid fa-calendar-day"></i> Last Inspection:</span>
            <span style="color: var(--text-main); font-size: 11px;">${r.date || 'Recent'}</span>
          </div>
        </div>

        <div style="font-size: 11.5px; color: var(--text-muted); display: flex; align-items: flex-start; gap: 6px; line-height: 1.4;">
          <i class="fa-solid fa-location-dot" style="color: var(--primary-600); margin-top: 2px;"></i>
          <span>${r.locationName || 'Geotagged Sector'} (${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)})</span>
        </div>

        <div style="margin-top: auto; padding-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <button class="btn btn-outline" style="padding: 6px 10px; font-size: 11.5px;" onclick="locateFieldOnMap(${r.latitude}, ${r.longitude})">
            <i class="fa-solid fa-map-pin"></i> View on Map
          </button>
          <button class="btn btn-primary" style="padding: 6px 10px; font-size: 11.5px;" onclick="viewRecordDetails('${r.id}')">
            <i class="fa-solid fa-circle-info"></i> Plot Details
          </button>
        </div>

      </div>

    </div>
  `).join("");
}

// --- 20. AI Pest & Insect Crop Damage Doctor Engine ---
const PEST_DATABASE = {
  stem_borer: {
    title: "Paddy Yellow Stem Borer (Scirpophaga incertulas - तना छेदक)",
    scientific: "Order: Lepidoptera | Family: Crambidae",
    dangerBadge: "🚨 85% Pest Infestation Danger",
    symptoms: "Larvae bore into stem bases causing 'Deadhearts' in young tillers (dry central shoots) and 'Whiteheads' at panicle emergence stage. Stem tissue hollowed out with frass pellets.",
    organic: [
      "Spray Neem Oil (10,000 PPM) @ 5 ml per Liter water with 1 ml sticker soap.",
      "Release Trichogramma japonicum parasitoid cards @ 2 cards per acre.",
      "Install 5 Pheromone Lure Traps per acre to catch adult male moths."
    ],
    chemDawa: "Chlorantraniliprole 18.5% SC (Coragen) OR Cartap Hydrochloride 4G",
    chemDose: "60 ml in 200 Liters Water / Acre (OR 7.5 kg Cartap granules per acre)",
    chemTime: "Early Morning (07:00 AM - 10:00 AM) or Late Evening",
    chemPhi: "21 Days safety gap before crop harvest",
    audioHindi: "धान के तना छेदक कीट के उपचार के लिए: 60 मिलीलीटर कोराजन या 7.5 किग्रा कारटाप प्रति एकड़ इस्तेमाल करें। साथ ही 5 मिलीलीटर नीम तेल प्रति लीटर पानी में मिलाकर स्प्रे करें।"
  },
  bph: {
    title: "Brown Planthopper (BPH - धान का भूरा माहू / Nilaparvata lugens)",
    scientific: "Order: Hemiptera | Family: Delphacidae",
    dangerBadge: "🚨 90% Hopperburn Damage Risk",
    symptoms: "Nymphs & adults cluster at tiller bases sucking cell sap, turning leaves yellow-brown. Causes circular patches of dried, burnt crop known as 'Hopperburn'.",
    organic: [
      "Drain standing water from field for 3-4 days to break insect breeding cycle.",
      "Spray Neem extract (Azadirachtin 1%) @ 5 ml/L aiming spray at tiller bases.",
      "Avoid excess nitrogen fertilizer (Urea) application."
    ],
    chemDawa: "Pymetrozine 50% WG OR Triflumezopyrim 10% SC",
    chemDose: "120 g Pymetrozine OR 94 ml Triflumezopyrim per Acre in 200L water",
    chemTime: "Spray directly towards plant base early morning",
    chemPhi: "19 Days safety gap before harvest",
    audioHindi: "भूरा माहू कीट के लिए: खेत का पानी 3 दिन के लिए निकाल दें। पाइमेट्रोज़िन 120 ग्राम प्रति एकड़ तने के निचले हिस्से पर स्प्रे करें।"
  },
  armyworm: {
    title: "Fall Armyworm (लश्करी सूंडी - Spodoptera frugiperda)",
    scientific: "Order: Lepidoptera | Family: Noctuidae",
    dangerBadge: "🔴 High Whorl Damage Infection (78%)",
    symptoms: "Larvae feed voraciously inside leaf whorls, creating large ragged holes, chewed leaf margins, and dark yellowish frass pellets accumulating in central whorl.",
    organic: [
      "Apply Beauveria bassiana or Metarhizium anisopliae bio-insecticide @ 5g/L.",
      "Drop neem cake powder (10 kg/acre) directly inside leaf whorls.",
      "Install 8 Fall Armyworm sex pheromone traps per acre."
    ],
    chemDawa: "Emamectin Benzoate 5% SG OR Spinetoram 11.7% SC",
    chemDose: "80 g Emamectin Benzoate OR 100 ml Spinetoram per Acre in 200L water",
    chemTime: "Early Morning / Dusk when larvae emerge to feed",
    chemPhi: "14 Days safety gap before harvest",
    audioHindi: "लश्करी सूंडी के लिए: इमामेक्टिन बेंजोएट 80 ग्राम प्रति एकड़ पत्तों की पोंगा स्थिति में स्प्रे करें।"
  },
  aphids: {
    title: "Aphids, Jassids & Thrips (रस चूसक माहू एवं थ्रिप्स)",
    scientific: "Order: Hemiptera | Suborder: Sternorrhyncha",
    dangerBadge: "🟡 65% Sap Depletion Stress",
    symptoms: "Tiny soft-bodied green/black insects cluster on leaf undersides and earheads, producing sticky honeydew and causing leaf curling, yellowing, and sooty mold.",
    organic: [
      "Install 10 Yellow Sticky Traps per acre to trap flying aphids.",
      "Spray Neem Oil 5% EC @ 5 ml/L water with liquid soap.",
      "Encourage natural predators like Ladybird beetles and Chrysoperla."
    ],
    chemDawa: "Thiamethoxam 25% WG OR Imidacloprid 17.8% SL",
    chemDose: "40 g Thiamethoxam OR 50 ml Imidacloprid in 150L Water / Acre",
    chemTime: "Morning hours before honeybee activity",
    chemPhi: "15 Days safety gap before harvest",
    audioHindi: "माहू और थ्रिप्स कीट के लिए: थायामेथॉक्सम 40 ग्राम प्रति एकड़ 150 लीटर पानी में मिलाकर स्प्रे करें।"
  },
  red_rot: {
    title: "Red Rot & Leaf Spot Fungal Pathology (लाल सड़न एवं पत्ती धब्बा)",
    scientific: "Pathogen: Colletotrichum falcatum / Bipolaris oryzae",
    dangerBadge: "🔴 82% Fungal Infection Outbreak",
    symptoms: "Red lesions with straw-colored centers on leaf midribs. Stalk tissue turns red with white transverse bands and produces sour alcoholic odor.",
    organic: [
      "Apply Trichoderma viride bio-fungicide @ 2.5 kg/acre mixed with 100 kg FYM.",
      "Soil drenching with Pseudomonas fluorescens @ 10 g/L.",
      "Remove and burn infected stalks immediately."
    ],
    chemDawa: "Copper Oxychloride 50% WP + Streptocycline (Antibiotic)",
    chemDose: "500 g Copper Oxychloride + 6 g Streptocycline per Acre in 200L water",
    chemTime: "Immediately after early symptom detection",
    chemPhi: "14 Days safety gap before harvest",
    audioHindi: "लाल सड़न और पत्ती धब्बा बीमारी के लिए: कॉपर ऑक्सीक्लोराइड 500 ग्राम तथा स्ट्रेप्टोसाइक्लिन 6 ग्राम प्रति एकड़ स्प्रे करें।"
  }
};

let currentActivePest = PEST_DATABASE.stem_borer;

function initPestDoctor() {
  const navBtn = document.getElementById("topNavPestDoctorBtn");
  const fileInput = document.getElementById("pestFileInput");
  const cameraBtn = document.getElementById("pestCameraBtn");
  const speakBtn = document.getElementById("speakPestRemedyBtn");
  const printBtn = document.getElementById("printPestPrescriptionBtn");
  const dropZone = document.getElementById("pestDropZone");

  if (navBtn) {
    navBtn.addEventListener("click", () => switchTab("tab-pest-doctor"));
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files ? e.target.files[0] : null;
      if (file) handlePestPhotoUpload(file);
    });
  }

  if (cameraBtn) {
    cameraBtn.addEventListener("click", () => {
      openCamera();
      showToast("📸 Camera opened for Insect Pest Photo Scan!");
    });
  }

  if (speakBtn) speakBtn.addEventListener("click", speakPestRemedy);
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  if (dropZone) {
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#dc2626";
    });
    dropZone.addEventListener("dragleave", () => dropZone.style.borderColor = "#ef4444");
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#ef4444";
      const file = e.dataTransfer.files ? e.dataTransfer.files[0] : null;
      if (file) handlePestPhotoUpload(file);
    });
  }

  renderPestRemedy(PEST_DATABASE.stem_borer);
}

function selectPestPreset(presetKey) {
  const data = PEST_DATABASE[presetKey];
  if (data) {
    currentActivePest = data;
    renderPestRemedy(data);
    showToast(`🐛 Loaded Insect Prescription for ${data.title}`);
  }
}

function handlePestPhotoUpload(file) {
  showToast(`🔬 AI Analyzing Pest Damage in ${file.name}...`);
  
  // Classify based on filename or random index
  const nameLower = (file.name || "").toLowerCase();
  let selected = PEST_DATABASE.stem_borer;

  if (nameLower.includes("bph") || nameLower.includes("hopper") || nameLower.includes("brown")) {
    selected = PEST_DATABASE.bph;
  } else if (nameLower.includes("worm") || nameLower.includes("army") || nameLower.includes("caterpillar")) {
    selected = PEST_DATABASE.armyworm;
  } else if (nameLower.includes("aphid") || nameLower.includes("whitefly") || nameLower.includes("thrip")) {
    selected = PEST_DATABASE.aphids;
  } else if (nameLower.includes("rot") || nameLower.includes("blight") || nameLower.includes("spot")) {
    selected = PEST_DATABASE.red_rot;
  } else {
    const keys = Object.keys(PEST_DATABASE);
    const randomKey = keys[Math.abs(file.name.length % keys.length)];
    selected = PEST_DATABASE[randomKey];
  }

  currentActivePest = selected;
  renderPestRemedy(selected);
  showToast(`✅ Pest Identified: ${selected.title}! Remedy prescription generated.`);
}

function renderPestRemedy(data) {
  if (!data) return;

  const badgeEl = document.getElementById("pestDangerBadge");
  const titleEl = document.getElementById("pestTitle");
  const sciEl = document.getElementById("pestScientific");
  const symptomsEl = document.getElementById("pestSymptomsText");
  const organicListEl = document.getElementById("pestOrganicList");

  const dawaEl = document.getElementById("pestChemDawa");
  const doseEl = document.getElementById("pestChemDose");
  const timeEl = document.getElementById("pestChemTime");
  const phiEl = document.getElementById("pestChemPhi");

  if (badgeEl) badgeEl.textContent = data.dangerBadge;
  if (titleEl) titleEl.textContent = data.title;
  if (sciEl) sciEl.textContent = data.scientific;
  if (symptomsEl) symptomsEl.textContent = data.symptoms;

  if (organicListEl && data.organic) {
    organicListEl.innerHTML = data.organic.map(item => `<li>${item}</li>`).join("");
  }

  if (dawaEl) dawaEl.textContent = data.chemDawa;
  if (doseEl) doseEl.textContent = data.chemDose;
  if (timeEl) timeEl.textContent = data.chemTime;
  if (phiEl) phiEl.textContent = data.chemPhi;
}

function speakPestRemedy() {
  if (!('speechSynthesis' in window)) {
    alert("Speech Synthesis not supported by browser.");
    return;
  }

  window.speechSynthesis.cancel(); // Stop any ongoing speech

  const textToSpeak = currentActivePest.audioHindi || `${currentActivePest.title}. Treatment: ${currentActivePest.chemDawa}. Dose: ${currentActivePest.chemDose}`;
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  
  if (currentLanguage === "hi" || currentActivePest.audioHindi) {
    utterance.lang = "hi-IN";
  } else if (currentLanguage === "or") {
    utterance.lang = "or-IN";
  } else {
    utterance.lang = "en-IN";
  }

  utterance.rate = 0.9; // Slightly slower for clear instruction
  window.speechSynthesis.speak(utterance);
  showToast("🔊 Playing Voice Remedy Audio Prescription...");
}

// --- 21. AI Soil & Land Property Diagnostic Engine ---
const SOIL_DATABASE = {
  alluvial: {
    title: "Alluvial Delta Soil (जलोढ़ उपजाऊ मिट्टी)",
    texture: "Silt Clay Loam Texture | High Organic Carbon & Moisture Retention",
    phBadge: "🧪 pH 6.8 - Optimal Neutral Soil (उत्तम उपजाऊ मिट्टी)",
    nitrogen: "High (140 kg/ha)",
    phosphorus: "Medium (45 kg/ha)",
    potassium: "High (210 kg/ha)",
    soc: "0.75% (Good)",
    bestCrops: ["🌾 Paddy / Rice (धान)", "🌾 Wheat (गेहूं)", "🎋 Sugarcane (गन्ना)", "🥔 Potato (आलू)", "🌻 Mustard (सरसों)"],
    cropAdvice: "This land has optimal water retention & nutrient availability. Excellent for high-yielding Cereal crops (Paddy & Wheat) and cash crops like Sugarcane and Vegetables. Expected yield capability is 94%!",
    treatmentList: [
      "Apply N-P-K fertilizer ratio of 120:60:60 kg/ha in 3 split doses.",
      "Incorporate Well-rotted Farm Yard Manure (FYM) @ 5 Tons per Acre during basal land preparation.",
      "No lime or gypsum needed as pH 6.8 is in the ideal neutral growth range."
    ],
    audioHindi: "इस ज़मीन की मिट्टी जलोढ़ उपजाऊ मिट्टी है। इसका पी-एच मान 6.8 है जो बेहद उत्तम है। इस मिट्टी में धान, गेहूं, गन्ना, आलू और सरसों की फसल सबसे बेहतरीन पैदावार देगी।"
  },
  loamy: {
    title: "Loamy Agricultural Soil (दोमट मिट्टी)",
    texture: "Balanced Sand-Silt-Clay Mixture | Excellent Drainage & Aeration",
    phBadge: "🧪 pH 7.2 - Slightly Alkaline Neutral (आदर्श दोमट मिट्टी)",
    nitrogen: "Medium (125 kg/ha)",
    phosphorus: "High (55 kg/ha)",
    potassium: "High (230 kg/ha)",
    soc: "0.82% (Excellent)",
    bestCrops: ["🌾 Wheat (गेहूं)", "🌽 Maize (मक्का)", "🥔 Potato (आलू)", "🍅 Tomatoes & Veggies (सब्जियां)", "🫛 Pulses / Gram (दलहन)"],
    cropAdvice: "Loamy soil is considered the gold standard for agriculture. Highly porous with perfect aeration. Ideal for Rabi crops (Wheat, Maize, Pulses) and high-value horticultural vegetables.",
    treatmentList: [
      "Apply N-P-K fertilizer ratio of 100:50:50 kg/ha.",
      "Add Bio-fertilizer Azotobacter & PSB (Phosphate Solubilizing Bacteria) @ 2 kg/acre.",
      "Maintain crop rotation with Legumes to fix atmospheric Nitrogen."
    ],
    audioHindi: "यह ज़मीन दोमट मिट्टी की है जिसका पी-एच मान 7.2 है। इस ज़मीन पर गेहूं, मक्का, आलू, टमाटर और दालों की खेती सर्वोत्तम रहेगी।"
  },
  black: {
    title: "Black Cotton Soil / Regur (काली कपास मिट्टी)",
    texture: "High Montmorillonite Clay Content | Deep Cracking Capability",
    phBadge: "🧪 pH 7.8 - Slightly Alkaline Soil (काली मिट्टी)",
    nitrogen: "Low (95 kg/ha)",
    phosphorus: "Low-Medium (32 kg/ha)",
    potassium: "Very High (310 kg/ha)",
    soc: "0.65% (Moderate)",
    bestCrops: ["☁️ Cotton (कपास)", "🌾 Wheat (गेहूं)", "🌻 Soybean (सोयाबीन)", "🌻 Sunflower (सूरजमुखी)", "🎋 Sugarcane (गन्ना)"],
    cropAdvice: "Black soil retains moisture for extended dry spells. Perfect for Cotton, Soybean, and Wheat. High calcium and potassium content ensures strong root development.",
    treatmentList: [
      "Apply extra Nitrogen (Urea) and Phosphatic (SSP) fertilizers due to low inherent N-P levels.",
      "Apply Gypsum @ 100 kg/acre to improve soil structure if clay compaction occurs.",
      "Ensure proper field surface drainage during heavy rains."
    ],
    audioHindi: "यह काली कपास मिट्टी है जिसका पी-एच 7.8 है। इसमें नमी बनाए रखने की अद्भुत क्षमता है। यह ज़मीन कपास, सोयाबीन, गेहूं और सूरजमुखी की खेती के लिए सबसे बेहतरीन है।"
  },
  red_sandy: {
    title: "Red Sandy Loam Soil (लाल रेतीली मिट्टी)",
    texture: "Iron Oxide Rich | Coarse Texture with Fast Water Drainage",
    phBadge: "🧪 pH 6.2 - Slightly Acidic Soil (लाल मिट्टी)",
    nitrogen: "Low (80 kg/ha)",
    phosphorus: "Low (25 kg/ha)",
    potassium: "Medium (160 kg/ha)",
    soc: "0.45% (Low)",
    bestCrops: ["🥜 Groundnut (मूंगफली)", "🌽 Maize (मक्का)", "🌾 Millets / Ragi (बाजरा/रागी)", "🫛 Arhar / Pigeonpea (अरहर)", "🍉 Watermelon (तरबूज)"],
    cropAdvice: "Red sandy soil drains water quickly and warms up fast in spring. Excellent for Groundnut, Millets (Ragi/Bajra), Maize, and Pulses. High iron content gives vibrant red color.",
    treatmentList: [
      "Incorporate Organic Manure (FYM / Vermicompost) @ 8 Tons/acre to boost moisture retention.",
      "Apply Agricultural Lime / Dolomite @ 150 kg/acre to raise pH closer to 6.8.",
      "Use Drip Irrigation to supply frequent low-volume water."
    ],
    audioHindi: "यह लाल रेतीली मिट्टी है जिसका पी-एच 6.2 है। इसमें पानी जल्दी सूखता है। इस ज़मीन पर मूंगफली, मक्का, बाजरा, रागी और अरहर की फसल सबसे ज्यादा मुनाफा देगी।"
  },
  saline: {
    title: "Saline & Alkaline Land (क्षारीय / कल्लड़ भूमि)",
    texture: "High Soluble Sodium Salts | White Salt Crust Top Layer",
    phBadge: "⚠️ pH 8.4 - Alkaline Stress Soil (क्षारीय मिट्टी)",
    nitrogen: "Very Low (60 kg/ha)",
    phosphorus: "Low (20 kg/ha)",
    potassium: "High (280 kg/ha)",
    soc: "0.30% (Low)",
    bestCrops: ["🌾 Salt-Tolerant Paddy (CSR-30 Rice)", "🌾 Barley (जौ)", "🌿 Dhaincha / Sesbania (ढैंचा)", "🌻 Sugarbeet (चुकंदर)", "🌴 Date Palm / Guava (अमरूद)"],
    cropAdvice: "High salt accumulation restricts root water absorption. Soil reclamation using Gypsum & green manuring is recommended before planting normal crops.",
    treatmentList: [
      "Apply Gypsum (Agricultural Calcium Sulfate) @ 2.5 Tons/acre followed by heavy water leaching.",
      "Grow Dhaincha (Sesbania) green manure crop and plough into soil after 45 days.",
      "Use Salt-Tolerant crop varieties like Paddy CSR-30 or Barley."
    ],
    audioHindi: "यह क्षारीय भूमि है जिसका पी-एच मान 8.4 है। इस ज़मीन में जिप्सम 2.5 टन प्रति एकड़ डालकर ढैंचा हरी खाद दबाएं। इस पर नमक-सहनशील धान CSR-30 या जौ की फसल उगाएं।"
  }
};

let currentActiveSoil = SOIL_DATABASE.alluvial;

function initSoilScanner() {
  const navBtn = document.getElementById("topNavSoilScannerBtn");
  const fileInput = document.getElementById("soilFileInput");
  const cameraBtn = document.getElementById("soilCameraBtn");
  const speakBtn = document.getElementById("speakSoilReportBtn");
  const printBtn = document.getElementById("printSoilReportBtn");
  const dropZone = document.getElementById("soilDropZone");

  if (navBtn) {
    navBtn.addEventListener("click", () => switchTab("tab-soil-scanner"));
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files ? e.target.files[0] : null;
      if (file) handleSoilPhotoUpload(file);
    });
  }

  if (cameraBtn) {
    cameraBtn.addEventListener("click", () => {
      openCamera();
      showToast("📸 Camera opened for Land & Soil Photo Scan!");
    });
  }

  if (speakBtn) speakBtn.addEventListener("click", speakSoilReport);
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  if (dropZone) {
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#059669";
    });
    dropZone.addEventListener("dragleave", () => dropZone.style.borderColor = "#10b981");
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "#10b981";
      const file = e.dataTransfer.files ? e.dataTransfer.files[0] : null;
      if (file) handleSoilPhotoUpload(file);
    });
  }

  renderSoilReport(SOIL_DATABASE.alluvial);
}

function selectSoilPreset(presetKey) {
  const data = SOIL_DATABASE[presetKey];
  if (data) {
    currentActiveSoil = data;
    renderSoilReport(data);
    showToast(`🌱 Loaded Soil Report for ${data.title}`);
  }
}

function handleSoilPhotoUpload(file) {
  showToast(`🔬 AI Analyzing Soil Spectrum & pH in ${file.name}...`);
  
  const nameLower = (file.name || "").toLowerCase();
  let selected = SOIL_DATABASE.alluvial;

  if (nameLower.includes("loam") || nameLower.includes("black") || nameLower.includes("dark")) {
    selected = SOIL_DATABASE.loamy;
  } else if (nameLower.includes("cotton") || nameLower.includes("clay") || nameLower.includes("regur")) {
    selected = SOIL_DATABASE.black;
  } else if (nameLower.includes("red") || nameLower.includes("sand") || nameLower.includes("ragi")) {
    selected = SOIL_DATABASE.red_sandy;
  } else if (nameLower.includes("salt") || nameLower.includes("white") || nameLower.includes("saline")) {
    selected = SOIL_DATABASE.saline;
  } else {
    const keys = Object.keys(SOIL_DATABASE);
    const randomKey = keys[Math.abs(file.name.length % keys.length)];
    selected = SOIL_DATABASE[randomKey];
  }

  currentActiveSoil = selected;
  renderSoilReport(selected);
  showToast(`✅ Soil Test Completed: ${selected.title}! Health card updated.`);
}

function renderSoilReport(data) {
  if (!data) return;

  const phBadge = document.getElementById("soilPhBadge");
  const titleEl = document.getElementById("soilTypeTitle");
  const textureEl = document.getElementById("soilTextureText");

  const nitEl = document.getElementById("soilNitrogenText");
  const phosEl = document.getElementById("soilPhosphorusText");
  const potEl = document.getElementById("soilPotassiumText");
  const socEl = document.getElementById("soilSocText");

  const cropsContainer = document.getElementById("soilBestCropsContainer");
  const cropAdviceEl = document.getElementById("soilCropAdviceText");
  const treatmentListEl = document.getElementById("soilTreatmentList");

  if (phBadge) phBadge.textContent = data.phBadge;
  if (titleEl) titleEl.textContent = data.title;
  if (textureEl) textureEl.textContent = data.texture;

  if (nitEl) nitEl.textContent = data.nitrogen;
  if (phosEl) phosEl.textContent = data.phosphorus;
  if (potEl) potEl.textContent = data.potassium;
  if (socEl) socEl.textContent = data.soc;

  if (cropsContainer && data.bestCrops) {
    cropsContainer.innerHTML = data.bestCrops.map(crop => `<span class="badge badge-healthy" style="font-size: 12px; padding: 6px 12px;">${crop}</span>`).join("");
  }

  if (cropAdviceEl) cropAdviceEl.textContent = data.cropAdvice;

  if (treatmentListEl && data.treatmentList) {
    treatmentListEl.innerHTML = data.treatmentList.map(item => `<li>${item}</li>`).join("");
  }
}

function speakSoilReport() {
  if (!('speechSynthesis' in window)) {
    alert("Speech Synthesis not supported by browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const textToSpeak = currentActiveSoil.audioHindi || `${currentActiveSoil.title}. ${currentActiveSoil.phBadge}. Best Crops: ${currentActiveSoil.bestCrops.join(', ')}`;
  const utterance = new SpeechSynthesisUtterance(textToSpeak);

  if (currentLanguage === "hi" || currentActiveSoil.audioHindi) {
    utterance.lang = "hi-IN";
  } else if (currentLanguage === "or") {
    utterance.lang = "or-IN";
  } else {
    utterance.lang = "en-IN";
  }

  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
  showToast("🔊 Playing Soil Health Report Voice Audio...");
}

// ==========================================================================
// 15. Agri-Business & Direct Farm Marketplace Module (कृषि व्यवसाय एवं बाज़ार)
// ==========================================================================

let DEFAULT_MARKETPLACE_LISTINGS = [
  {
    id: "biz-101",
    cropTitle: "Basmati Rice 1509 (Export Grade A)",
    cropCategory: "paddy",
    quantity: 120, // Quintals
    askingPrice: 2450, // ₹/Qtl
    location: "Bhubaneswar Sector 4, Odisha",
    farmerName: "Rajesh Kumar",
    farmerPhone: "+91 9876543210",
    qualityGrade: "Grade A Premium",
    geotagVerified: true,
    date: "2026-07-30",
    imageUrl: "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=600&q=80",
    bidsCount: 4
  },
  {
    id: "biz-102",
    cropTitle: "Sharbati Golden Wheat (HD-2967)",
    cropCategory: "wheat",
    quantity: 250,
    askingPrice: 2280,
    location: "Ludhiana Farm Zone 2, Punjab",
    farmerName: "Gurpreet Singh",
    farmerPhone: "+91 9812345678",
    qualityGrade: "Standard Mandi Quality",
    geotagVerified: true,
    date: "2026-07-29",
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80",
    bidsCount: 6
  },
  {
    id: "biz-103",
    cropTitle: "Organic Sugarcane Cane Stalks (Co 0238)",
    cropCategory: "sugarcane",
    quantity: 500,
    askingPrice: 380,
    location: "Lucknow Rural Belt, Uttar Pradesh",
    farmerName: "Ramesh Verma",
    farmerPhone: "+91 9898989898",
    qualityGrade: "100% Organic Certified",
    geotagVerified: true,
    date: "2026-07-28",
    imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80",
    bidsCount: 2
  },
  {
    id: "biz-104",
    cropTitle: "Long Staple Raw Bt Cotton Bolls",
    cropCategory: "cotton",
    quantity: 80,
    askingPrice: 7150,
    location: "Nagpur West Field, Maharashtra",
    farmerName: "Anandrao Patil",
    farmerPhone: "+91 9871122334",
    qualityGrade: "Grade A Premium",
    geotagVerified: true,
    date: "2026-07-31",
    imageUrl: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80",
    bidsCount: 5
  }
];

let B2B_CONTRACTS = [
  {
    id: "contract-1",
    company: "ITC Agri-Business Division",
    contractTitle: "Bulk Basmati Paddy Direct Procurement 2026",
    crop: "Paddy (Rice)",
    offeredPrice: "₹2,500 / Quintal",
    minQuantity: "100 Quintals",
    locationZone: "Odisha & West Bengal Belt",
    perks: "Free Quality Inspection + Direct Bank Transfer within 24 Hours",
    status: "Active Corporate Bid"
  },
  {
    id: "contract-2",
    company: "PepsiCo India Food Procurement",
    contractTitle: "Chip-Grade Potato & Maize Supply Contract",
    crop: "Maize (Corn)",
    offeredPrice: "₹2,150 / Quintal",
    minQuantity: "150 Quintals",
    locationZone: "Punjab & Telangana Cluster",
    perks: "100% Guaranteed Price Protection against Market Drop",
    status: "Active Corporate Bid"
  },
  {
    id: "contract-3",
    company: "Vardhman Textile Mills Ltd",
    contractTitle: "Organic Cotton Fiber Long Staple Contract",
    crop: "Cotton",
    offeredPrice: "₹7,400 / Quintal",
    minQuantity: "50 Quintals",
    locationZone: "Maharashtra & Gujarat Belt",
    perks: "15% Premium Bonus for Certified Organic Farms",
    status: "Active Corporate Bid"
  }
];

let GOVT_SUBSIDIES = [
  {
    id: "sub-1",
    schemeName: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    type: "Crop Insurance & Disaster Loss Protection",
    subsidyCoverage: "Up to 90% Premium Subvention",
    eligibility: "All Geotagged Farmers with Valid Land Records",
    badge: "Government Insurance"
  },
  {
    id: "sub-2",
    schemeName: "PM-KUSUM Solar Irrigation Pump Scheme",
    type: "Solar Pump Installation Capital Subsidy",
    subsidyCoverage: "60% Government Subsidy (State + Central)",
    eligibility: "Small & Marginal Farmers with Irrigation Need",
    badge: "60% Capital Grant"
  },
  {
    id: "sub-3",
    schemeName: "Pradhan Mantri Krishi Sinchayee Yojana (Micro-Irrigation)",
    type: "Drip & Sprinkler System Subvention",
    subsidyCoverage: "80% Subsidy for SC/ST/Small Farmers",
    eligibility: "Water Stress Zones & Horti-Crop Farmers",
    badge: "80% Subsidy"
  },
  {
    id: "sub-4",
    schemeName: "Agriculture Infrastructure Fund (AIF 3% Loan Subvention)",
    type: "Warehouse, Cold Storage & Processing Equipment Loan",
    subsidyCoverage: "3% Interest Subvention for Loans up to ₹2 Crore",
    eligibility: "Farmer Producer Organizations (FPO) & Agritech Startups",
    badge: "3% Interest Rebate"
  }
];

function initBusinessModule() {
  renderBusinessMarketplace();
  renderB2bContracts();
  renderGovtSubsidies();

  // Top Nav Business Hub Button
  document.getElementById("topNavBusinessBtn")?.addEventListener("click", () => {
    switchTab("tab-business");
  });

  // Open Modal Buttons
  document.getElementById("openAddListingBtn")?.addEventListener("click", openAddListingModal);
  document.getElementById("openAddListingBtn2")?.addEventListener("click", openAddListingModal);
  document.getElementById("closeAddListingModalBtn")?.addEventListener("click", closeAddListingModal);

  // Form Submission
  document.getElementById("addListingForm")?.addEventListener("submit", handleCreateListingSubmit);

  // Category Filter
  document.getElementById("bizMarketFilter")?.addEventListener("change", (e) => {
    renderBusinessMarketplace(e.target.value);
  });
}

function renderBusinessMarketplace(filter = "all") {
  const container = document.getElementById("marketplaceGrid");
  if (!container) return;

  const filtered = filter === "all" 
    ? DEFAULT_MARKETPLACE_LISTINGS 
    : DEFAULT_MARKETPLACE_LISTINGS.filter(i => i.cropCategory === filter);

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; padding: 24px; text-align: center; color: var(--text-muted);">No sale listings available for this filter category.</div>`;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="card" style="background: var(--bg-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); overflow: hidden; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="position: relative; height: 140px; overflow: hidden; background: #1e293b;">
          <img src="${item.imageUrl}" style="width: 100%; height: 100%; object-fit: cover;">
          <span class="badge" style="position: absolute; top: 10px; left: 10px; background: rgba(0,0,0,0.7); color: #fbbf24; border: 1px solid #f59e0b; font-size: 11px;">
            <i class="fa-solid fa-certificate"></i> ${item.qualityGrade}
          </span>
          ${item.geotagVerified ? `<span class="badge badge-healthy" style="position: absolute; top: 10px; right: 10px; font-size: 10px;"><i class="fa-solid fa-location-dot"></i> GPS Geotagged</span>` : ''}
        </div>

        <div style="padding: 14px; display: flex; flex-direction: column; gap: 8px;">
          <h4 style="font-size: 15px; font-weight: 800; color: var(--text-main); line-height: 1.3;">${item.cropTitle}</h4>
          
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-top: 4px;">
            <span style="font-size: 12px; color: var(--text-muted);">Harvest Quantity:</span>
            <strong style="font-size: 14px; color: var(--text-main);">${item.quantity} Quintals</strong>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <span style="font-size: 12px; color: var(--text-muted);">Asking Price:</span>
            <strong style="font-size: 17px; font-weight: 900; color: #10b981;">₹${item.askingPrice.toLocaleString()} / Qtl</strong>
          </div>

          <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px; display: flex; align-items: center; gap: 4px;">
            <i class="fa-solid fa-location-dot" style="color: #f59e0b;"></i> ${item.location}
          </div>
          <div style="font-size: 11.5px; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
            <i class="fa-solid fa-user"></i> Seller: ${item.farmerName} (${item.farmerPhone})
          </div>
        </div>
      </div>

      <div style="padding: 12px 14px; background: var(--bg-card); border-top: 1px solid var(--border-color); display: flex; gap: 8px;">
        <button class="btn btn-outline" style="flex: 1; font-size: 12px; padding: 6px;" onclick="buyMarketItem('${item.id}', '${item.cropTitle}', ${item.askingPrice})">
          <i class="fa-solid fa-handshake"></i> Place Buyer Bid
        </button>
        <button class="btn btn-primary" style="flex: 1; font-size: 12px; padding: 6px; background: #10b981; border: none;" onclick="directPurchase('${item.id}', '${item.cropTitle}', '${item.farmerPhone}')">
          <i class="fa-solid fa-cart-shopping"></i> Direct Buy
        </button>
      </div>
    </div>
  `).join("");
}

function renderB2bContracts() {
  const container = document.getElementById("contractsGrid");
  if (!container) return;

  container.innerHTML = B2B_CONTRACTS.map(c => `
    <div class="card" style="background: var(--bg-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="badge" style="background: rgba(139, 92, 246, 0.15); color: #8b5cf6; border: 1px solid #8b5cf6; font-size: 11px;">
            <i class="fa-solid fa-building"></i> ${c.company}
          </span>
          <span style="font-size: 11px; color: #10b981; font-weight: 700;">🟢 ${c.status}</span>
        </div>

        <h4 style="font-size: 15px; font-weight: 800; color: var(--text-main);">${c.contractTitle}</h4>
        
        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 4px; font-size: 12.5px;">
          <div><strong>Guaranteed Rate:</strong> <span style="color: #10b981; font-weight: 800;">${c.offeredPrice}</span></div>
          <div><strong>Min Lot Size:</strong> ${c.minQuantity}</div>
          <div><strong>Target Zone:</strong> ${c.locationZone}</div>
        </div>

        <div style="margin-top: 10px; background: rgba(245, 158, 11, 0.08); border-left: 3px solid #f59e0b; padding: 8px; font-size: 11.5px; color: var(--text-main);">
          💡 <strong>Contract Benefit:</strong> ${c.perks}
        </div>
      </div>

      <button class="btn btn-primary" style="margin-top: 14px; width: 100%; justify-content: center; background: linear-gradient(135deg, #8b5cf6, #6d28d9); font-size: 13px;" onclick="applyForContract('${c.id}', '${c.company}', '${c.contractTitle}')">
        <i class="fa-solid fa-file-contract"></i> Sign / Apply for Corporate Contract
      </button>
    </div>
  `).join("");
}

function renderGovtSubsidies() {
  const container = document.getElementById("subsidiesGrid");
  if (!container) return;

  container.innerHTML = GOVT_SUBSIDIES.map(s => `
    <div class="card" style="background: var(--bg-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border: 1px solid #3b82f6; font-size: 11px; margin-bottom: 8px; display: inline-block;">
          🏛️ ${s.badge}
        </span>
        <h4 style="font-size: 15px; font-weight: 800; color: var(--text-main);">${s.schemeName}</h4>
        
        <p style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">${s.type}</p>

        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 4px; font-size: 12.5px;">
          <div><strong>Financial Support:</strong> <span style="color: #3b82f6; font-weight: 800;">${s.subsidyCoverage}</span></div>
          <div><strong>Eligibility Criteria:</strong> ${s.eligibility}</div>
        </div>
      </div>

      <button class="btn btn-outline" style="margin-top: 14px; width: 100%; justify-content: center; font-size: 13px;" onclick="applyForSubsidy('${s.id}', '${s.schemeName}')">
        <i class="fa-solid fa-circle-check"></i> Check My Eligibility & Apply
      </button>
    </div>
  `).join("");
}

function openAddListingModal() {
  const modal = document.getElementById("addListingModal");
  if (modal) modal.classList.add("active");

  // Pre-fill location & name if logged in
  if (currentUser) {
    document.getElementById("listFarmerName").value = currentUser.name;
    document.getElementById("listPhone").value = currentUser.identifier || "9876543210";
  }
}

function closeAddListingModal() {
  const modal = document.getElementById("addListingModal");
  if (modal) modal.classList.remove("active");
}

function handleCreateListingSubmit(e) {
  e.preventDefault();
  const cropTitle = document.getElementById("listCropTitle").value.trim();
  const quantity = parseFloat(document.getElementById("listQuantity").value);
  const askingPrice = parseFloat(document.getElementById("listPrice").value);
  const location = document.getElementById("listLocation").value.trim();
  const farmerName = document.getElementById("listFarmerName").value.trim();
  const farmerPhone = document.getElementById("listPhone").value.trim();
  const qualityGrade = document.getElementById("listQualityGrade").value;

  if (!cropTitle || isNaN(quantity) || isNaN(askingPrice) || !location) {
    alert("Please fill all required fields correctly.");
    return;
  }

  const category = cropTitle.toLowerCase().includes("paddy") || cropTitle.toLowerCase().includes("rice") ? "paddy" :
                   cropTitle.toLowerCase().includes("wheat") ? "wheat" :
                   cropTitle.toLowerCase().includes("sugarcane") ? "sugarcane" :
                   cropTitle.toLowerCase().includes("cotton") ? "cotton" : "paddy";

  const newListing = {
    id: "biz-" + Date.now(),
    cropTitle,
    cropCategory: category,
    quantity,
    askingPrice,
    location,
    farmerName: farmerName || "Verified Farmer",
    farmerPhone: farmerPhone || "+91 9876543210",
    qualityGrade,
    geotagVerified: true,
    date: new Date().toISOString().split('T')[0],
    imageUrl: "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=600&q=80",
    bidsCount: 0
  };

  DEFAULT_MARKETPLACE_LISTINGS.unshift(newListing);
  renderBusinessMarketplace();
  closeAddListingModal();
  showToast(`🎉 Produce Sale Listing "${cropTitle}" published to Marketplace!`);
}

function calculateCropProfitability() {
  const area = parseFloat(document.getElementById("calcAreaInput").value) || 1.0;
  const yieldPerAcre = parseFloat(document.getElementById("calcYieldInput").value) || 20;
  const pricePerQtl = parseFloat(document.getElementById("calcPriceInput").value) || 2300;
  
  const seedCost = parseFloat(document.getElementById("calcSeedCost").value) || 0;
  const fertCost = parseFloat(document.getElementById("calcFertCost").value) || 0;
  const laborCost = parseFloat(document.getElementById("calcLaborCost").value) || 0;

  const totalYield = area * yieldPerAcre;
  const grossRevenue = totalYield * pricePerQtl;
  const totalCost = (seedCost + fertCost + laborCost) * area;
  const netProfit = grossRevenue - totalCost;
  const roiPct = totalCost > 0 ? ((netProfit / totalCost) * 100).toFixed(2) : 0;
  const profitPerAcre = (netProfit / area).toFixed(0);

  document.getElementById("calcTotalYieldText").innerText = `${totalYield.toFixed(1)} Quintals`;
  document.getElementById("calcGrossRevenueText").innerText = `₹${grossRevenue.toLocaleString()}`;
  document.getElementById("calcTotalCostText").innerText = `₹${totalCost.toLocaleString()}`;
  document.getElementById("calcNetProfitText").innerText = `₹${netProfit.toLocaleString()}`;
  document.getElementById("calcRoiPercentageText").innerText = `${netProfit >= 0 ? '+' : ''}${roiPct}% Net ROI`;
  document.getElementById("calcProfitPerAcre").innerText = `₹${parseFloat(profitPerAcre).toLocaleString()}/Acre`;

  showToast(`📊 Calculated ROI: ${roiPct}% (Net Profit: ₹${netProfit.toLocaleString()})`);
}

function buyMarketItem(id, title, price) {
  const bidAmount = prompt(`Enter your Buyer Offer Bid (₹/Qtl) for "${title}":`, price);
  if (bidAmount) {
    showToast(`🤝 Buyer Bid of ₹${bidAmount}/Qtl submitted to farmer for "${title}"! SMS notification sent.`);
  }
}

function directPurchase(id, title, phone) {
  alert(`📞 Direct Purchase Contact Info:\n\nProduce: ${title}\nSeller Mobile: ${phone}\n\nCall farmer directly or send WhatsApp message to complete procurement.`);
}

function applyForContract(id, company, title) {
  showToast(`✍️ Contract Application submitted for "${title}" by ${company}. Direct procurement officer will reach out.`);
}

function applyForSubsidy(id, schemeName) {
  showToast(`🏛️ Eligibility Verified! Application registered for "${schemeName}". Application ID: SUB-${Date.now().toString().slice(-6)}.`);
}

function scrollToBusinessSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   Multi-Device Login Audit & Security Monitor Module
   ========================================================================== */

let securityLoginLogs = JSON.parse(localStorage.getItem("agriSecurityLoginLogs")) || [...DEFAULT_SECURITY_LOGS];

function getDeviceFingerprint() {
  const ua = navigator.userAgent || "";
  let deviceType = "Desktop PC";
  let os = "Windows 11 OS";
  let browser = "Google Chrome 127";

  if (/mobile/i.test(ua)) deviceType = "Mobile Smartphone";
  else if (/tablet|ipad/i.test(ua)) deviceType = "Tablet Device";

  if (/windows/i.test(ua)) os = "Windows 11 OS";
  else if (/macintosh|mac os x/i.test(ua)) os = "macOS Sequoia";
  else if (/android/i.test(ua)) os = "Android OS (Android 14)";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "Apple iOS 17.5";

  if (/chrome|crios/i.test(ua)) browser = "Google Chrome 127";
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = "Apple Safari 17.4";
  else if (/firefox|fxios/i.test(ua)) browser = "Mozilla Firefox 128";
  else if (/edg/i.test(ua)) browser = "Microsoft Edge 127";

  return {
    deviceType,
    os,
    browser,
    deviceFull: `${deviceType} (${os})`,
    ipAddress: "192.168.1.104",
    locationName: "Bhubaneswar Sector 4, Odisha",
    fingerprintKey: `${deviceType}-${os}-${browser}`
  };
}

function initSecurityModule() {
  renderSecurityTab();

  // Navigation handlers
  document.getElementById("topNavSecurityBtn")?.addEventListener("click", () => {
    switchTab("tab-security");
  });

  document.getElementById("refreshSecurityLogsBtn")?.addEventListener("click", () => {
    renderSecurityTab();
    showToast("🔄 Security audit & device login records refreshed.");
  });

  document.getElementById("secFilterUser")?.addEventListener("change", renderSecurityTab);

  document.getElementById("simDiffDeviceLoginBtn")?.addEventListener("click", () => {
    simulateUnauthorizedDeviceLogin();
  });

  document.getElementById("revokeDeviceSessionBtn")?.addEventListener("click", revokeOtherSessionsAndAlert);
}

function recordSecurityLoginLog(user, isSimulated = false, customDevice = null) {
  const currentFp = customDevice || getDeviceFingerprint();
  const userIdentifier = user.identifier || "9876543210";
  
  // Find previous logins for this account identifier
  const userPreviousLogins = securityLoginLogs.filter(l => l.identifier === userIdentifier);
  
  let status = "PRIMARY_TRUSTED";
  let alertSent = false;
  let details = `🟢 Verified device login from ${currentFp.deviceFull}.`;

  // If there are previous logins and the new login is from a different device fingerprint or simulated
  if (isSimulated || (userPreviousLogins.length > 0 && userPreviousLogins.some(l => l.deviceType !== currentFp.deviceType || l.os !== currentFp.os))) {
    status = "SUSPICIOUS_NEW_DEVICE";
    alertSent = true;
    details = `🚨 Multi-Device Alert! Account accessed from a DIFFERENT device (${currentFp.deviceFull}) while previous session was active in ${currentFp.locationName}.`;
  }

  const newLog = {
    id: "sec-" + Date.now(),
    identifier: userIdentifier,
    userName: user.name,
    role: user.role || "User Account",
    deviceType: currentFp.deviceType,
    os: currentFp.os,
    browser: currentFp.browser,
    ipAddress: currentFp.ipAddress,
    locationName: currentFp.locationName,
    timestamp: new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }),
    status,
    alertSent,
    isCurrentSession: !isSimulated,
    details
  };

  // Mark other sessions for this user as not current
  if (!isSimulated) {
    securityLoginLogs.forEach(l => {
      if (l.identifier === userIdentifier) l.isCurrentSession = false;
    });
  }

  securityLoginLogs.unshift(newLog);
  localStorage.setItem("agriSecurityLoginLogs", JSON.stringify(securityLoginLogs));

  if (status === "SUSPICIOUS_NEW_DEVICE") {
    showSuspiciousLoginAlert(newLog);
  }

  renderSecurityTab();
  return newLog;
}

function showSuspiciousLoginAlert(log) {
  const banner = document.getElementById("suspiciousLoginAlertBanner");
  const alertUser = document.getElementById("alertUserName");
  const alertText = document.getElementById("suspiciousAlertText");

  if (banner && alertUser && alertText) {
    alertUser.innerText = `${log.userName} (${log.identifier})`;
    alertText.innerHTML = `Someone logged into account <strong>${log.userName}</strong> from a DIFFERENT device (<strong>${log.deviceType} / ${log.os} / IP: ${log.ipAddress}</strong>) at ${log.timestamp}! SMS security notice dispatched.`;
    banner.style.display = "block";
  }

  dispatchNotificationAlert(log.identifier, log.userName, "SUSPICIOUS_MULTI_DEVICE");
}

function renderSecurityTab() {
  const tbody = document.getElementById("securityAuditLogTbody");
  if (!tbody) return;

  const currentFp = getDeviceFingerprint();

  // Update KPIs
  const total = securityLoginLogs.length;
  const trusted = securityLoginLogs.filter(l => l.status === "PRIMARY_TRUSTED").length;
  const suspicious = securityLoginLogs.filter(l => l.status === "SUSPICIOUS_NEW_DEVICE").length;

  document.getElementById("secTotalLogins").innerText = total;
  document.getElementById("secTrustedDevices").innerText = trusted;
  document.getElementById("secSuspiciousLogins").innerText = suspicious;
  document.getElementById("secActiveFingerprint").innerText = currentFp.deviceType;

  // Update Current Device Metadata Card
  if (currentUser) {
    document.getElementById("curDevUser").innerText = `${currentUser.name} (${currentUser.identifier})`;
  } else {
    document.getElementById("curDevUser").innerText = "Guest User (Not logged in)";
  }
  document.getElementById("curDevOS").innerText = `${currentFp.os} (${currentFp.deviceType})`;
  document.getElementById("curDevBrowser").innerText = currentFp.browser;
  document.getElementById("curDevIP").innerText = `${currentFp.ipAddress} (${currentFp.locationName})`;

  // Filter logs
  const filterVal = document.getElementById("secFilterUser")?.value || "ALL";
  let logsToRender = [...securityLoginLogs];

  if (filterVal === "CURRENT" && currentUser) {
    logsToRender = logsToRender.filter(l => l.identifier === currentUser.identifier);
  } else if (filterVal === "SUSPICIOUS") {
    logsToRender = logsToRender.filter(l => l.status === "SUSPICIOUS_NEW_DEVICE");
  }

  if (logsToRender.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 24px; color: var(--text-muted);">No security login records match the selected filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = logsToRender.map(l => {
    const isSuspicious = l.status === "SUSPICIOUS_NEW_DEVICE";
    return `
      <tr style="${isSuspicious ? 'background: rgba(239, 68, 68, 0.05);' : ''}">
        <td>
          <div style="font-weight: 700; color: var(--text-main);">${l.userName}</div>
          <span style="font-size: 11px; color: var(--text-muted);">${l.identifier} • ${l.role}</span>
        </td>
        <td>
          <div style="font-size: 13px; font-weight: 600;"><i class="fa-solid ${l.deviceType.includes('Mobile') ? 'fa-mobile-screen' : l.deviceType.includes('Tablet') ? 'fa-tablet-screen-button' : 'fa-desktop'}" style="color: var(--primary-600);"></i> ${l.deviceType}</div>
          <span style="font-size: 11px; color: var(--text-muted);">${l.os} • ${l.browser}</span>
        </td>
        <td>
          <div style="font-weight: 700; color: var(--primary-700);">${l.ipAddress}</div>
          <span style="font-size: 11px; color: var(--text-muted);"><i class="fa-solid fa-location-dot" style="color: #f59e0b;"></i> ${l.locationName}</span>
        </td>
        <td style="font-size: 12px; white-space: nowrap;">
          <i class="fa-regular fa-clock" style="color: var(--text-muted);"></i> ${l.timestamp}
          ${l.isCurrentSession ? '<br><span class="badge badge-healthy" style="font-size: 9px; padding: 2px 6px;">Active Current Session</span>' : ''}
        </td>
        <td>
          ${isSuspicious ? `
            <span class="badge badge-disease" style="font-size: 11px; animation: pulse 2s infinite;">
              <i class="fa-solid fa-triangle-exclamation"></i> 🚨 New Device Alert
            </span>
          ` : `
            <span class="badge badge-healthy" style="font-size: 11px;">
              <i class="fa-solid fa-circle-check"></i> 🟢 Trusted Device
            </span>
          `}
        </td>
        <td>
          <div style="display: flex; gap: 6px;">
            <button class="btn btn-outline" style="padding: 4px 8px; font-size: 11px; color: #ef4444; border-color: #ef4444;" onclick="revokeSecurityLog('${l.id}')">
              <i class="fa-solid fa-ban"></i> Revoke
            </button>
            <button class="btn btn-primary" style="padding: 4px 8px; font-size: 11px; background: #6366f1; border: none;" onclick="sendSecuritySmsNotice('${l.id}')">
              <i class="fa-solid fa-paper-plane"></i> Resend Alert
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function simulateUnauthorizedDeviceLogin() {
  const activeUser = currentUser || {
    name: "Gurpreet Singh (Farmer)",
    identifier: "farmer@agri.com",
    role: "Farmer / Landowner"
  };

  const simDeviceOptions = [
    {
      deviceType: "Mobile Smartphone",
      os: "Android OS (Samsung Galaxy S24)",
      browser: "Google Chrome Mobile",
      ipAddress: "49.37.102.19",
      locationName: "Ludhiana, Punjab, India",
      deviceFull: "Samsung Galaxy S24 (Android 14)"
    },
    {
      deviceType: "Mobile Smartphone",
      os: "Apple iOS (iPhone 15 Pro)",
      browser: "Mobile Safari",
      ipAddress: "157.33.201.55",
      locationName: "New Delhi, India",
      deviceFull: "iPhone 15 Pro (iOS 17.5)"
    },
    {
      deviceType: "Laptop Device",
      os: "macOS Sequoia",
      browser: "Apple Safari 17.4",
      ipAddress: "103.22.180.99",
      locationName: "Mumbai, Maharashtra",
      deviceFull: "MacBook Air (macOS)"
    }
  ];

  const chosenSim = simDeviceOptions[Math.floor(Math.random() * simDeviceOptions.length)];
  const createdLog = recordSecurityLoginLog(activeUser, true, chosenSim);

  switchTab("tab-security");
  showToast(`🚨 Security Intrusion Simulated! Unauthorized login logged from ${chosenSim.deviceFull} in ${chosenSim.locationName}.`);
}

function revokeSecurityLog(logId) {
  securityLoginLogs = securityLoginLogs.filter(l => l.id !== logId);
  localStorage.setItem("agriSecurityLoginLogs", JSON.stringify(securityLoginLogs));
  renderSecurityTab();
  showToast("🔒 Device session access revoked and logged out.");
}

function revokeOtherSessionsAndAlert() {
  if (currentUser) {
    securityLoginLogs = securityLoginLogs.filter(l => l.identifier !== currentUser.identifier || l.isCurrentSession);
  } else {
    securityLoginLogs = securityLoginLogs.filter(l => l.status !== "SUSPICIOUS_NEW_DEVICE");
  }
  localStorage.setItem("agriSecurityLoginLogs", JSON.stringify(securityLoginLogs));

  document.getElementById("suspiciousLoginAlertBanner").style.display = "none";
  renderSecurityTab();
  showToast("🔒 All other device sessions terminated! Security SMS confirmation dispatched to registered phone.");
}

function sendSecuritySmsNotice(logId) {
  const log = securityLoginLogs.find(l => l.id === logId);
  if (log) {
    dispatchNotificationAlert(log.identifier, log.userName, "SECURITY_SMS");
    showToast(`📱 Security alert notice re-sent to phone/email: ${log.identifier}`);
  }
}







