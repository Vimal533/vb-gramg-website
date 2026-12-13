
"use strict";

/* =========================================
   VB-G RAM G BY CHAUDHARY
   Independent Website JavaScript
   No automatic redirect to government website
========================================= */

const STORAGE_KEY = "vbg_ramg_demand_v3";

/* Uttar Pradesh districts */
const districtsUP = [
  "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha",
  "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich",
  "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly",
  "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr",
  "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah",
  "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar",
  "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur",
  "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi",
  "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj",
  "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur",
  "Lucknow", "Mahoba", "Maharajganj", "Mainpuri", "Mathura",
  "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar",
  "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur",
  "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur",
  "Shamli", "Shravasti", "Siddharthnagar", "Sitapur",
  "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"
];

/* Bijnor blocks */
const bijnorPanchayats = {
  "नूरपुर": [],
  "कोतवाली": [],
  "अफजलगढ": [],
  "आकू नहटौर": [],
  "किरातपुर": [],
  "मौ0पुर देवमल": [],
  "नजीबाबाद": [],
  "हल्दौर": [],
  "जलीलपुर": [],
  "स्योहारा": [],
  "अल्हैपुर धामपुर": []
};

let demandPeople = [];

/* Helper */
function getElement(id) {
  return document.getElementById(id);
}

/* Dropdown functions */
function fillDropdown(id, items, placeholder) {
  const select = getElement(id);
  if (!select) return;

  select.innerHTML = "";
  select.add(new Option(placeholder, ""));

  items.forEach(item => {
    select.add(new Option(item, item));
  });

  select.disabled = false;
}

function resetDropdown(id, placeholder) {
  const select = getElement(id);
  if (!select) return;

  select.innerHTML = "";
  select.add(new Option(placeholder, ""));
  select.disabled = true;
}

/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.showPage = showPage;

/* =========================================
   STATE / DISTRICT / BLOCK / PANCHAYAT
========================================= */

function loadDistricts() {
  const state = getElement("state").value;

  resetDropdown("block", "पहले जिला चुनें");
  resetDropdown("panchayat", "पहले ब्लॉक चुनें");

  if (state === "UP") {
    fillDropdown("district", districtsUP, "जिला चुनें");
  } else {
    resetDropdown("district", "पहले राज्य चुनें");
  }
}

function loadBlocks() {
  const district = getElement("district").value;

  resetDropdown("panchayat", "पहले ब्लॉक चुनें");

  if (district === "Bijnor") {
    fillDropdown(
      "block",
      Object.keys(bijnorPanchayats),
      "ब्लॉक चुनें"
    );
  } else {
    resetDropdown(
      "block",
      "इस जिले की ब्लॉक सूची अभी उपलब्ध नहीं है"
    );
  }
}

function loadPanchayats() {
  const block = getElement("block").value;
  const list = bijnorPanchayats[block] || [];

  if (list.length > 0) {
    fillDropdown("panchayat", list, "ग्राम पंचायत चुनें");
  } else {
    resetDropdown(
      "panchayat",
      "ग्राम पंचायत डेटा जोड़ना बाकी है"
    );
  }
}

/* =========================================
   JOB CARD SEARCH
   फिलहाल स्थानीय UI; सरकारी रिकॉर्ड का
   लाइव API कनेक्शन अभी सेट नहीं है।
========================================= */

function searchJobCard() {
  const district = getElement("district").value;
  const block = getElement("block").value;
  const panchayat = getElement("panchayat").value;
  const search = getElement("jobSearch").value.trim();
  const results = getElement("jobResults");

  if (!district || !block || !panchayat || !search) {
    results.textContent =
      "कृपया जिला, ब्लॉक, ग्राम पंचायत और नाम या Job Card Number भरें।";
    return;
  }

  results.textContent =
    "आपकी खोज तैयार है। सरकारी Job Card रिकॉर्ड दिखाने के लिए " +
    "अधिकृत लाइव डेटा/API कनेक्शन अभी जोड़ना बाकी है।";
}

/* =========================================
   DEMAND DATA STORAGE
========================================= */

function loadDemand() {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveDemand() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(demandPeople)
    );
  } catch (error) {
    alert("डेटा सेव नहीं हो पाया। ब्राउज़र की Storage जाँचें।");
  }
}

/* =========================================
   ADD DEMAND
========================================= */

function addDemand() {
  const card = getElement("demandCard").value.trim();
  const name = getElement("applicant").value.trim();
  const village = getElement("village").value.trim();
  const days = Number(getElement("days").value);

  if (!card || !name || !village) {
    alert("कृपया सभी जानकारी भरें।");
    return;
  }

  if (!Number.isInteger(days) || days < 1 || days > 365) {
    alert("काम के दिन 1 से 365 के बीच भरें।");
    return;
  }

  const record = {
    id: Date.now(),
    card: card,
    name: name,
    village: village,
    days: days,
    createdAt: new Date().toISOString()
  };

  demandPeople.push(record);

  saveDemand();
  renderDemand();

  getElement("applicant").value = "";
  getElement("days").value = "";

  alert(
    "रिकॉर्ड आपकी वेबसाइट के इस ब्राउज़र में सेव हो गया है। " +
    "यह सरकारी आवेदन के रूप में जमा नहीं हुआ है।"
  );
}

/* =========================================
   DISPLAY DEMAND LIST
========================================= */

function renderDemand() {
  const tbody = getElement("demandList");
  const count = getElement("demandCount");

  if (!tbody || !count) return;

  tbody.innerHTML = "";
  count.textContent = demandPeople.length + " रिकॉर्ड";

  if (demandPeople.length === 0) {
    const row = tbody.insertRow();
    const cell = row.insertCell();

    cell.colSpan = 6;
    cell.className = "empty-cell";
    cell.textContent = "अभी कोई रिकॉर्ड नहीं है।";
    return;
  }

  demandPeople.forEach((person, index) => {
    const row = tbody.insertRow();

    const values = [
      index + 1,
      person.name,
      person.card,
      person.village,
      
    ];

    values.forEach(value => {
      const cell = row.insertCell();
      cell.textContent = String(value);
    });

    const actionCell = row.insertCell();
    const button = document.createElement("button");

    button.type = "button";
    button.className = "remove-btn";
    button.textContent = "हटाएं";

    button.addEventListener("click", () => {
      removeDemand(person.id);
    });

    actionCell.appendChild(button);
  });
}

/* =========================================
   REMOVE ONE RECORD
========================================= */

function removeDemand(id) {
  demandPeople = demandPeople.filter(
    person => person.id !== id
  );

  saveDemand();
  renderDemand();
}

/* =========================================
   CLEAR ALL RECORDS
========================================= */

function clearDemand() {
  if (demandPeople.length === 0) {
    alert("Demand List खाली है।");
    return;
  }

  const confirmDelete = confirm(
    "क्या आप सभी Demand रिकॉर्ड हटाना चाहते हैं?"
  );

  if (!confirmDelete) return;

  demandPeople = [];
  saveDemand();
  renderDemand();
}

/* =========================================
   PRINT A4 / SAVE PDF
========================================= */

function printDemand() {
  if (demandPeople.length === 0) {
    alert("पहले Demand List में रिकॉर्ड जोड़ें।");
    return;
  }

  window.print();
}

/* =========================================
   PAYMENT STATUS
   No fake payment result.
========================================= */

function checkPayment() {
  const card = getElement("paymentCard");
  if (!card) return;

  const number = card.value.trim();
  const result = getElement("paymentResults");

  if (!number) {
    if (result) {
      result.textContent = "कृपया Job Card Number भरें।";
    }
    return;
  }

  if (result) {
    result.textContent =
      "Payment रिकॉर्ड का अधिकृत लाइव API कनेक्शन अभी उपलब्ध नहीं है। " +
      "इसलिए वास्तविक भुगतान स्थिति अभी नहीं दिखाई जा सकती।";
  }
}

/* =========================================
   START WEBSITE
========================================= */

function initApp() {
  /* Navigation buttons */
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  /* Home tiles */
  document.querySelectorAll("[data-open-page]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.openPage);
    });
  });

  /* Dropdown events */
  const state = getElement("state");
  const district = getElement("district");
  const block = getElement("block");

  if (state) state.addEventListener("change", loadDistricts);
  if (district) district.addEventListener("change", loadBlocks);
  if (block) block.addEventListener("change", loadPanchayats);

  /* Buttons */
  const searchButton = getElement("jobSearchBtn");
  const addButton = getElement("addDemandBtn");
  const printButton = getElement("printDemandBtn");
  const clearButton = getElement("clearDemandBtn");

  if (searchButton) {
    searchButton.addEventListener("click", searchJobCard);
  }

  if (addButton) {
    addButton.addEventListener("click", addDemand);
  }

  if (printButton) {
    printButton.addEventListener("click", printDemand);
  }

  if (clearButton) {
    clearButton.addEventListener("click", clearDemand);
  }

  const jobSearch = getElement("jobSearch");
  if (jobSearch) {
    jobSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") searchJobCard();
    });
  }

  /* Restore saved local demand records */
  demandPeople = loadDemand();
  renderDemand();

  console.log("VB-G RAM G website started successfully.");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
