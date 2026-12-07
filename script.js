/* ================= 1. TRILINGUAL DICTIONARY (EN / OM / AM) ================= */
const translations = {
  en: {
    nav_categories: "Categories",
    nav_explore: "Explore",
    nav_how: "How It Works",
    btn_login: "Login / Register",
    btn_post: "Post Listing",
    hero_badge: "All-in-One Marketplace & Service Finder",
    hero_title: "Find Everything. Anywhere in Ethiopia.",
    hero_subtitle: "Connect directly with trusted sellers, electricians, plumbers, real estate, and job opportunities right from your phone or computer.",
    search_placeholder: "Search electrician, phone, house, job...",
    loc_all: "All Ethiopia",
    btn_search: "Search",
    modules_title: "Main System Modules",
    modules_sub: "Browse across eight integrated marketplace sectors",
    mod_all: "All Sectors",
    mod_all_desc: "View everything",
    mod_products: "Products",
    mod_products_desc: "Buy and sell items",
    mod_services: "Services",
    mod_services_desc: "Find skilled workers",
    mod_realestate: "Real Estate",
    mod_realestate_desc: "Rent & sell houses",
    mod_vehicles: "Vehicles",
    mod_vehicles_desc: "Buy & sell cars",
    mod_jobs: "Jobs",
    mod_jobs_desc: "Find job openings",
    mod_businesses: "Businesses",
    mod_businesses_desc: "Locate local shops",
    mod_education: "Education",
    mod_education_desc: "Books & courses",
    mod_delivery: "Delivery",
    mod_delivery_desc: "Arrange item delivery",
    listings_title: "Featured Products & Service Providers",
    workflow_title: "How ETHIO MARKET Works",
    step1: "Open Platform",
    step2: "Pick Language",
    step3: "Search Need",
    step4: "View Listings",
    step5: "Connect Directly",
    auth_title: "Account Login / Register",
    call_btn: "Call",
    wa_btn: "Message / Web",
    btn_messages: "Messages",
    btn_logout: "Logout",
    no_results: "No matching products or service providers found. Try another keyword or city."
  },
  om: {
    nav_categories: "Ramaddiiwwan",
    nav_explore: "Barbaadi",
    nav_how: "Akkamitti Hojjeta",
    btn_login: "Seeni / Galmaa'i",
    btn_post: "Beeksisa Maxxansi",
    hero_badge: "Gabaa fi Tajaajila Hunda Bakka Tokkotti",
    hero_title: "Waan Barbaaddu Hunda Argadhu. Bakka Jirtutti.",
    hero_subtitle: "Mana kee taa'ii bilbila keetiin daldaltoota, ogeessota elektirikii, plumber, mana kiraa fi carraa hojii kallattiin qunnami.",
    search_placeholder: "Electrician, bilbila, mana, hojii barbaadi...",
    loc_all: "Itoophiyaa Guutuu",
    btn_search: "Barbaadi",
    modules_title: "Kutaawwan Siistemichaa Gurguddoo",
    modules_sub: "Sekteroota gabaa saddeet keessaa filadhu",
    mod_all: "Hundumaa",
    mod_all_desc: "Waan hunda ilaali",
    mod_products: "Meeshaalee",
    mod_products_desc: "Bittaa fi gurgurtaa",
    mod_services: "Tajaajiloota",
    mod_services_desc: "Ogeessota ogummaa",
    mod_realestate: "Mana fi Lafa",
    mod_realestate_desc: "Mana kireessuu fi gurguruu",
    mod_vehicles: "Konkolaataa",
    mod_vehicles_desc: "Gurguruu fi kireessuu",
    mod_jobs: "Carraa Hojii",
    mod_jobs_desc: "Beeksisa hojii barbaadi",
    mod_businesses: "Daldala Naannoo",
    mod_businesses_desc: "Suuqiiwwan naannoo",
    mod_education: "Barnoota",
    mod_education_desc: "Kitaabotaa fi koorsoota",
    mod_delivery: "Geejjiba",
    mod_delivery_desc: "Meeshaa mana geessuu",
    listings_title: "Meeshaalee fi Ogeessota Tajaajilaa",
    workflow_title: "ETHIO MARKET Akkamitti Hojjeta?",
    step1: "Website Bani",
    step2: "Afaan Filadhu",
    step3: "Waan Barbaaddu Haxi",
    step4: "Tarreeffama Ilaali",
    step5: "Kallattiin Qunnami",
    auth_title: "Seeni ykn Galmaa'i",
    call_btn: "Bilbili",
    wa_btn: "Ergaa / Web",
    btn_messages: "Ergaawwan",
    btn_logout: "Ba'i",
    no_results: "Meeshaan ykn ogeessi walsimu hin argamne. Jecha biraa ykn magaalaa biraa yaali."
  },
  am: {
    nav_categories: "ዘርፎች",
    nav_explore: "ፈልግ",
    nav_how: "እንዴት ይሰራል",
    btn_login: "ግባ / ተመዝገብ",
    btn_post: "ማስታወቂያ ለጥፍ",
    hero_badge: "ሁሉን አቀፍ የገበያ እና የአገልግሎት መድረክ",
    hero_title: "የሚፈልጉትን ሁሉ በኢትዮጵያ ውስጥ ያግኙ።",
    hero_subtitle: "ቤትዎ ሆነው በስልክዎ ወይም በኮምፒውተርዎ ከሻጮች፣ ከኤሌክትሪክ ባለሙያዎች፣ ከቧንቧ ሰራተኞች እና ከስራ እድሎች ጋር በቀጥታ ይገናኙ።",
    search_placeholder: "ኤሌክትሪክ ባለሙያ፣ ስልክ፣ ቤት፣ ስራ ይፈልጉ...",
    loc_all: "መላው ኢትዮጵያ",
    btn_search: "ፈልግ",
    modules_title: "ዋና የሲስተም ክፍሎች",
    modules_sub: "ከስምንቱ የተቀናጁ የገበያ ዘርፎች ውስጥ ይምረጡ",
    mod_all: "ሁሉም ዘርፎች",
    mod_all_desc: "ሁሉንም ይመልከቱ",
    mod_products: "ምርቶች",
    mod_products_desc: "እቃዎችን ይግዙና ይሽጡ",
    mod_services: "አገልግሎቶች",
    mod_services_desc: "ባለሙያዎችን ያግኙ",
    mod_realestate: "ቤት እና ንብረት",
    mod_realestate_desc: "ቤት መከራየትና መሸጥ",
    mod_vehicles: "ተሽከርካሪዎች",
    mod_vehicles_desc: "መኪና መግዛትና መሸጥ",
    mod_jobs: "የስራ እድሎች",
    mod_jobs_desc: "ክፍት የስራ ቦታዎች",
    mod_businesses: "የአካባቢ ንግዶች",
    mod_businesses_desc: "ሱቆችን ያግኙ",
    mod_education: "ትምህርት",
    mod_education_desc: "መጽሐፍት እና ኮርሶች",
    mod_delivery: "ዴሊቨሪ",
    mod_delivery_desc: "የእቃ ማድረስ አገልግሎት",
    listings_title: "ተመራጭ ምርቶች እና አገልግሎት ሰጪዎች",
    workflow_title: "ETHIO MARKET እንዴት ይሰራል?",
    step1: "ድረ-ገጹን ይክፈቱ",
    step2: "ቋንቋ ይምረጡ",
    step3: "የሚፈልጉትን ይፈልጉ",
    step4: "ዝርዝሮችን ይመልከቱ",
    step5: "በቀጥታ ይገናኙ",
    auth_title: "መለያ ይግቡ / ይመዝገቡ",
    call_btn: "ይደውሉ",
    wa_btn: "መልዕክት / Web",
    btn_messages: "መልዕክቶች",
    btn_logout: "ውጣ",
    no_results: "ተመሳሳይ ምርት ወይም አገልግሎት አልተገኘም። ሌላ ቃል ወይም ከተማ ይሞክሩ።"
  }
};

/* ================= 2. INITIAL SAMPLE DATA (8 SECTORS) ================= */
let listingsData = [
  {
    id: 1,
    title: "Certified Home Electrician",
    category: "services",
    city: "Haramaya",
    price: "400 ETB / visit",
    provider: "Abebe Kebede",
    phone: "+251911223344",
    rating: "4.9",
    desc: "Fast electrical wiring, breaker repair, and lighting installation for homes and shops."
  },
  {
    id: 2,
    title: "Samsung Galaxy A54 5G (128GB)",
    category: "products",
    city: "Addis Ababa",
    price: "34,500 ETB",
    provider: "Bole Tech Store",
    phone: "+251922334455",
    rating: "4.8",
    desc: "Brand new boxed smartphone with 1-year warranty and free screen protector."
  },
  {
    id: 3,
    title: "Emergency Plumber & Water Tank Setup",
    category: "services",
    city: "Adama",
    price: "350 ETB / visit",
    provider: "Chala Tadesse",
    phone: "+251933445566",
    rating: "4.7",
    desc: "Pipe leak repairs, bathroom fittings, and Roto water tank installation."
  },
  {
    id: 4,
    title: "2-Bedroom Modern Apartment for Rent",
    category: "realestate",
    city: "Addis Ababa",
    price: "18,000 ETB / month",
    provider: "Summit Prime Homes",
    phone: "+251944556677",
    rating: "4.9",
    desc: "Spacious G+2 apartment with 24/7 water, parking space, and security."
  },
  {
    id: 5,
    title: "Toyota Vitz 2015 (Clean Condition)",
    category: "vehicles",
    city: "Dire Dawa",
    price: "1,350,000 ETB",
    provider: "East Auto Gallery",
    phone: "+251955667788",
    rating: "4.6",
    desc: "Low mileage, automatic transmission, fuel efficient, Code 2 plate."
  },
  {
    id: 6,
    title: "Junior Web Developer & IT Support",
    category: "jobs",
    city: "Haramaya",
    price: "12,000 ETB / month",
    provider: "Dilan Tech Solutions",
    phone: "+251966778899",
    rating: "5.0",
    desc: "Full-time role for IT graduates skilled in HTML, CSS, JavaScript, and networking."
  },
  {
    id: 7,
    title: "Fresh Roastery & Local Mini-Market",
    category: "businesses",
    city: "Hawassa",
    price: "Open 7 AM - 9 PM",
    provider: "Tabor General Shop",
    phone: "+251977889900",
    rating: "4.8",
    desc: "Daily groceries, roasted Ethiopian coffee, and household essentials."
  },
  {
    id: 8,
    title: "Discrete Mathematics & Coding Prep Kit",
    category: "education",
    city: "Haramaya",
    price: "650 ETB",
    provider: "Campus Book Hub",
    phone: "+251988990011",
    rating: "4.9",
    desc: "Complete university study guides, solved past exams, and programming handbooks."
  },
  {
    id: 9,
    title: "Same-Day Motorbike Parcel Delivery",
    category: "delivery",
    city: "Addis Ababa",
    price: "From 150 ETB",
    provider: "Swift Addis Express",
    phone: "+251999001122",
    rating: "4.7",
    desc: "Door-to-door package and document delivery across all sub-cities."
  }
];

/* ================= 3. STATE, STORAGE & HELPERS ================= */
const ADMIN_EMAIL = "duladagn@gmail.com";

const STORAGE_KEYS = {
  listings: "ethioMarketListings",
  messages: "ethioMarketMessages",
  user: "ethioMarketUser",
  email: "ethioMarketEmail",
  role: "ethioMarketRole",
  lang: "ethioMarketLang",
  accounts: "ethioMarketAccounts"
};

const defaultListings = listingsData;

function loadListings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.listings);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {
    // Fall back to bundled sample listings if localStorage is unavailable or invalid.
  }
  return [...defaultListings];
}

function saveListings() {
  try {
    localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listingsData));
  } catch (_) {
    // Ignore storage quota errors in demo mode.
  }
}

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.messages);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveMessages() {
  try {
    localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messagesData));
  } catch (_) {
    // Ignore storage quota errors in demo mode.
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizePhone(phone) {
  const trimmed = String(phone ?? "").trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/[^0-9]/g, "");
  return {
    tel: `${hasPlus ? "+" : ""}${digits}`,
    wa: digits
  };
}

function getSavedAccounts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.accounts);
    const parsed = raw ? JSON.parse(raw) : {};
    if (parsed[ADMIN_EMAIL]) {
      parsed[ADMIN_EMAIL].role = "admin";
    }
    Object.keys(parsed).forEach((key) => {
      if (key !== ADMIN_EMAIL && parsed[key] && parsed[key].role === "admin") {
        parsed[key].role = "customer";
      }
    });
    return parsed;
  } catch (_) {
    return {};
  }
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
  } catch (_) {
    // Ignore storage quota errors in demo mode.
  }
}

function isAdminSession() {
  return (
    localStorage.getItem(STORAGE_KEYS.role) === "admin" &&
    localStorage.getItem(STORAGE_KEYS.email) === ADMIN_EMAIL
  );
}

function setAuthMessage(text, isError = true) {
  authStatusMsg.style.color = isError ? "#dc2626" : "#0f7b3e";
  authStatusMsg.textContent = text;
}

listingsData = loadListings();
let messagesData = loadMessages();

let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
if (!translations[currentLang]) currentLang = "en";
let selectedCategory = "all";
let editingListingId = null;
let activeContactListingId = null;

const listingsGrid = document.getElementById("listingsGrid");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const langSwitcher = document.getElementById("langSwitcher");
const openAuthBtn = document.getElementById("openAuthBtn");
const openPostBtn = document.getElementById("openPostBtn");
const openInboxBtn = document.getElementById("openInboxBtn");
const inboxCountEl = document.getElementById("inboxCount");

/* ================= 4. RENDER LISTINGS ================= */
function renderListings() {
  const query = searchInput.value.trim().toLowerCase();
  const city = cityFilter.value;
  const adminActive = isAdminSession();

  const filtered = listingsData.filter((item) => {
    const matchesCat = selectedCategory === "all" || item.category === selectedCategory;
    const matchesCity = city === "all" || item.city === city;
    const matchesText =
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.provider.toLowerCase().includes(query);
    return matchesCat && matchesCity && matchesText;
  });

  resultsCount.textContent = `Showing ${filtered.length} listing(s)`;

  if (filtered.length === 0) {
    listingsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6b7280;">${escapeHtml(translations[currentLang].no_results)}</p>`;
    return;
  }

  const callLabel = escapeHtml(translations[currentLang].call_btn);
  const waLabel = escapeHtml(translations[currentLang].wa_btn);

  listingsGrid.innerHTML = filtered
    .map((item) => {
      const phoneLinks = sanitizePhone(item.phone);
      const waText = encodeURIComponent(`Hello ${item.provider}, I found "${item.title}" on ETHIO MARKET.`);
      const adminControls = adminActive
        ? `
          <div class="admin-card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-edit-id="${escapeHtml(item.id)}">
              <i class="fa-solid fa-pen"></i> Edit
            </button>
            <button type="button" class="btn btn-danger btn-sm" data-delete-id="${escapeHtml(item.id)}">
              <i class="fa-solid fa-trash"></i> Delete
            </button>
          </div>
        `
        : "";

      return `
        <article class="listing-card">
          <div>
            <div class="card-banner">
              <span class="category-tag">${escapeHtml(item.category)}</span>
              <span class="rating"><i class="fa-solid fa-star"></i> ${escapeHtml(item.rating)}</span>
            </div>
            <div class="card-body">
              <h3>${escapeHtml(item.title)}</h3>
              <div class="card-meta">
                <span><i class="fa-solid fa-user"></i> ${escapeHtml(item.provider)}</span>
                <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.city)}</span>
              </div>
              <div class="card-price">${escapeHtml(item.price)}</div>
              <p class="card-desc">${escapeHtml(item.desc)}</p>
            </div>
          </div>
          <div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline" data-contact-id="${escapeHtml(item.id)}" data-contact-mode="call">
                <i class="fa-solid fa-phone"></i> ${callLabel}
              </button>
              <button type="button" class="btn btn-whatsapp" data-contact-id="${escapeHtml(item.id)}" data-contact-mode="message">
                <i class="fa-brands fa-whatsapp"></i> ${waLabel}
              </button>
            </div>
            ${adminControls}
          </div>
        </article>
      `;
    })
    .join("");
}

/* ================= 5. LANGUAGE & AUTH UI SYNC ================= */
function updateAuthUI() {
  const user = localStorage.getItem(STORAGE_KEYS.user);
  const email = localStorage.getItem(STORAGE_KEYS.email);
  const role = localStorage.getItem(STORAGE_KEYS.role);

  if (user && role && email) {
    openAuthBtn.textContent = `${user} (${role})`;
  } else {
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.email);
    localStorage.removeItem(STORAGE_KEYS.role);
    openAuthBtn.textContent = translations[currentLang].btn_login;
  }

  openPostBtn.classList.toggle("hidden", !isAdminSession());
  updateInboxCount();
}

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : "en";
  localStorage.setItem(STORAGE_KEYS.lang, currentLang);
  langSwitcher.value = currentLang;
  const dict = translations[currentLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  updateAuthUI();
  renderListings();
}

langSwitcher.addEventListener("change", (e) => applyLanguage(e.target.value));

/* ================= 6. MODULE & SEARCH EVENTS ================= */
document.querySelectorAll(".module-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".module-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    selectedCategory = card.getAttribute("data-category");
    renderListings();
  });
});

document.getElementById("searchBtn").addEventListener("click", () => {
  renderListings();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderListings);
cityFilter.addEventListener("change", renderListings);

/* ================= 7. MODALS, ADMIN CONTROLS & AUTH ================= */
const authModal = document.getElementById("authModal");
const postModal = document.getElementById("postModal");
const contactModal = document.getElementById("contactModal");
const inboxModal = document.getElementById("inboxModal");
const authForm = document.getElementById("authForm");
const postForm = document.getElementById("postForm");
const chatForm = document.getElementById("chatForm");
const postModalTitle = document.getElementById("postModalTitle");
const postSubmitBtn = document.getElementById("postSubmitBtn");
const contactModalTitle = document.getElementById("contactModalTitle");
const contactSummary = document.getElementById("contactSummary");
const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const waWebLink = document.getElementById("waWebLink");
const chatThread = document.getElementById("chatThread");
const chatSenderInput = document.getElementById("chatSender");
const chatMessageInput = document.getElementById("chatMessage");
const inboxList = document.getElementById("inboxList");
const authEmailInput = document.getElementById("authEmail");
const authRoleSelect = document.getElementById("authRole");
const authModalBox = authModal.querySelector(".modal-box");

const authSessionBox = document.createElement("div");
authSessionBox.id = "authSessionBox";
authSessionBox.className = "auth-session-card hidden";
authModalBox.insertBefore(authSessionBox, authForm);

const authStatusMsg = document.createElement("p");
authStatusMsg.id = "authStatusMsg";
authStatusMsg.style.fontSize = "0.85rem";
authStatusMsg.style.marginTop = "0.65rem";
authForm.appendChild(authStatusMsg);

authEmailInput.addEventListener("input", () => {
  if (authEmailInput.value.trim().toLowerCase() === ADMIN_EMAIL) {
    authRoleSelect.value = "admin";
  }
});

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
  localStorage.removeItem(STORAGE_KEYS.email);
  localStorage.removeItem(STORAGE_KEYS.role);
  updateAuthUI();
  renderListings();
  refreshAuthModalState();
  authModal.classList.add("hidden");
}

function refreshAuthModalState() {
  const user = localStorage.getItem(STORAGE_KEYS.user);
  const email = localStorage.getItem(STORAGE_KEYS.email);
  const role = localStorage.getItem(STORAGE_KEYS.role);
  setAuthMessage("");

  if (user && role && email) {
    authForm.classList.add("hidden");
    authSessionBox.classList.remove("hidden");

    const adminActive = isAdminSession();
    const roleNote = adminActive
      ? `<p style="font-size:0.85rem; color:#0f7b3e; margin-bottom:0.75rem;">Administrator access verified (${escapeHtml(ADMIN_EMAIL)}). You can add, edit, and delete listings.</p>`
      : `<p style="font-size:0.85rem; color:#6b7280; margin-bottom:0.75rem;">Customers and sellers cannot add listings or change passwords.</p>`;

    const adminPasswordHtml = adminActive
      ? `
        <hr class="auth-divider" />
        <form id="adminPassForm">
          <label for="adminNewPassword">Change Admin Password</label>
          <input type="password" id="adminNewPassword" required minlength="4" placeholder="Enter new admin password" />
          <button type="submit" class="btn btn-primary full-width">Update Password</button>
          <p id="adminPassMsg" style="font-size:0.85rem; margin-top:0.5rem;"></p>
        </form>
      `
      : "";

    authSessionBox.innerHTML = `
      <p style="margin-bottom:0.4rem;">Signed in as <strong>${escapeHtml(user)}</strong> (${escapeHtml(role)})</p>
      <p style="font-size:0.82rem; color:#6b7280; margin-bottom:0.65rem;">${escapeHtml(email)}</p>
      ${roleNote}
      <button type="button" id="logoutBtn" class="btn btn-outline full-width">${escapeHtml(translations[currentLang].btn_logout)}</button>
      ${adminPasswordHtml}
    `;

    document.getElementById("logoutBtn").addEventListener("click", logoutUser);

    const adminPassForm = document.getElementById("adminPassForm");
    if (adminPassForm) {
      adminPassForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!isAdminSession()) return;
        const newPassword = document.getElementById("adminNewPassword").value;
        const accounts = getSavedAccounts();
        if (accounts[ADMIN_EMAIL]) {
          accounts[ADMIN_EMAIL].password = newPassword;
          saveAccounts(accounts);
          const msgEl = document.getElementById("adminPassMsg");
          msgEl.style.color = "#0f7b3e";
          msgEl.textContent = "Administrator password updated.";
          adminPassForm.reset();
        }
      });
    }
  } else {
    authSessionBox.classList.add("hidden");
    authSessionBox.innerHTML = "";
    authForm.classList.remove("hidden");
  }
}

function openPostModal(listing = null) {
  if (!isAdminSession()) {
    refreshAuthModalState();
    setAuthMessage(`Only the Administrator (${ADMIN_EMAIL}) can add or control listings.`);
    authModal.classList.remove("hidden");
    return;
  }

  if (listing) {
    editingListingId = listing.id;
    postModalTitle.textContent = "Edit Listing";
    postSubmitBtn.textContent = "Save Changes";
    document.getElementById("itemTitle").value = listing.title;
    document.getElementById("itemCategory").value = listing.category;
    document.getElementById("itemCity").value = listing.city;
    document.getElementById("itemPrice").value = listing.price;
    document.getElementById("itemPhone").value = listing.phone;
    document.getElementById("itemDesc").value = listing.desc;
  } else {
    editingListingId = null;
    postForm.reset();
    postModalTitle.textContent = "Post New Product or Service";
    postSubmitBtn.textContent = "Publish Listing";
  }

  postModal.classList.remove("hidden");
}

openAuthBtn.addEventListener("click", () => {
  refreshAuthModalState();
  authModal.classList.remove("hidden");
});

openPostBtn.addEventListener("click", () => openPostModal());

function getVisibleMessages() {
  if (isAdminSession()) return messagesData;
  const email = localStorage.getItem(STORAGE_KEYS.email);
  const user = localStorage.getItem(STORAGE_KEYS.user);
  const myListingIds = new Set(
    messagesData
      .filter((msg) => (!email && !user ? !msg.senderEmail : msg.senderEmail === email || (!msg.senderEmail && msg.sender === user)))
      .map((msg) => msg.listingId)
  );
  return messagesData.filter((msg) => myListingIds.has(msg.listingId));
}

function updateInboxCount() {
  inboxCountEl.textContent = String(getVisibleMessages().length);
}

function renderChatThread(listingId) {
  const threadMsgs = messagesData.filter((msg) => msg.listingId === listingId);
  if (threadMsgs.length === 0) {
    chatThread.innerHTML = `<p style="color:#6b7280; font-size:0.85rem; text-align:center;">No messages yet. Start a conversation inside the web app.</p>`;
    return;
  }

  chatThread.innerHTML = threadMsgs
    .map((msg) => {
      const bubbleClass = msg.role === "admin" ? "chat-bubble admin" : "chat-bubble";
      return `
        <div class="${bubbleClass}">
          <div class="chat-meta">
            <strong>${escapeHtml(msg.sender)} (${escapeHtml(msg.role)})</strong>
            <span>${escapeHtml(msg.time)}</span>
          </div>
          <p>${escapeHtml(msg.text)}</p>
        </div>
      `;
    })
    .join("");
  chatThread.scrollTop = chatThread.scrollHeight;
}

function openContactModal(listing, mode = "message") {
  activeContactListingId = listing.id;
  const phoneLinks = sanitizePhone(listing.phone);
  const waText = encodeURIComponent(`Hello ${listing.provider}, I found "${listing.title}" on ETHIO MARKET.`);

  contactModalTitle.textContent = mode === "call" ? `Call / Contact: ${listing.provider}` : `Message: ${listing.provider}`;
  contactSummary.innerHTML = `
    <strong>${escapeHtml(listing.title)}</strong>
    <p><i class="fa-solid fa-user"></i> ${escapeHtml(listing.provider)} &bull; <i class="fa-solid fa-location-dot"></i> ${escapeHtml(listing.city)}</p>
    <p><i class="fa-solid fa-phone"></i> <strong>${escapeHtml(listing.phone)}</strong> &bull; ${escapeHtml(listing.price)}</p>
  `;

  copyPhoneBtn.dataset.phone = listing.phone;
  copyPhoneBtn.innerHTML = `<i class="fa-solid fa-copy"></i> Copy Phone (${escapeHtml(listing.phone)})`;
  waWebLink.href = `https://web.whatsapp.com/send?phone=${phoneLinks.wa}&text=${waText}`;

  const loggedUser = localStorage.getItem(STORAGE_KEYS.user);
  chatSenderInput.value = loggedUser || "";
  chatMessageInput.value = "";
  renderChatThread(listing.id);
  contactModal.classList.remove("hidden");
  if (mode === "message") {
    setTimeout(() => chatMessageInput.focus(), 50);
  }
}

function renderInboxModal() {
  const adminActive = isAdminSession();
  const visible = getVisibleMessages();

  if (visible.length === 0) {
    inboxList.innerHTML = `<p style="color:#6b7280; text-align:center;">No web app messages yet. Click "Message / Web" on any listing to send one.</p>`;
    return;
  }

  inboxList.innerHTML = visible
    .slice()
    .reverse()
    .map((msg) => {
      const deleteAction = adminActive
        ? `<button type="button" class="btn btn-danger btn-sm" data-delete-msg-id="${escapeHtml(msg.id)}"><i class="fa-solid fa-trash"></i> Delete</button>`
        : "";
      return `
        <div class="inbox-item">
          <div class="chat-meta">
            <strong>${escapeHtml(msg.listingTitle)}</strong>
            <span>${escapeHtml(msg.time)}</span>
          </div>
          <p><strong>${escapeHtml(msg.sender)}</strong> (${escapeHtml(msg.role)}): ${escapeHtml(msg.text)}</p>
          <div class="inbox-item-actions">
            <button type="button" class="btn btn-outline btn-sm" data-reply-listing-id="${escapeHtml(msg.listingId)}">
              <i class="fa-solid fa-reply"></i> Open Chat
            </button>
            ${deleteAction}
          </div>
        </div>
      `;
    })
    .join("");
}

openInboxBtn.addEventListener("click", () => {
  renderInboxModal();
  inboxModal.classList.remove("hidden");
});

copyPhoneBtn.addEventListener("click", async () => {
  const phone = copyPhoneBtn.dataset.phone || "";
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(phone);
    }
    copyPhoneBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied ${escapeHtml(phone)}`;
  } catch (_) {
    copyPhoneBtn.innerHTML = `<i class="fa-solid fa-phone"></i> ${escapeHtml(phone)}`;
  }
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (activeContactListingId === null) return;
  const listing = listingsData.find((entry) => entry.id === activeContactListingId);
  if (!listing) return;

  const sender = chatSenderInput.value.trim() || localStorage.getItem(STORAGE_KEYS.user) || "Guest";
  const text = chatMessageInput.value.trim();
  if (!text) return;

  const role = isAdminSession() ? "admin" : (localStorage.getItem(STORAGE_KEYS.role) || "guest");
  const senderEmail = localStorage.getItem(STORAGE_KEYS.email) || "";

  messagesData.push({
    id: Date.now(),
    listingId: listing.id,
    listingTitle: listing.title,
    sender,
    senderEmail,
    role,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });

  saveMessages();
  updateInboxCount();
  renderChatThread(listing.id);
  chatMessageInput.value = "";
});

inboxList.addEventListener("click", (e) => {
  const replyBtn = e.target.closest("[data-reply-listing-id]");
  const deleteMsgBtn = e.target.closest("[data-delete-msg-id]");

  if (replyBtn) {
    const listingId = Number(replyBtn.getAttribute("data-reply-listing-id"));
    const listing = listingsData.find((entry) => entry.id === listingId);
    if (listing) {
      inboxModal.classList.add("hidden");
      openContactModal(listing, "message");
    }
    return;
  }

  if (deleteMsgBtn && isAdminSession()) {
    const msgId = Number(deleteMsgBtn.getAttribute("data-delete-msg-id"));
    messagesData = messagesData.filter((entry) => entry.id !== msgId);
    saveMessages();
    updateInboxCount();
    renderInboxModal();
  }
});

listingsGrid.addEventListener("click", (e) => {
  const contactBtn = e.target.closest("[data-contact-id]");
  if (contactBtn) {
    const id = Number(contactBtn.getAttribute("data-contact-id"));
    const mode = contactBtn.getAttribute("data-contact-mode") || "message";
    const listing = listingsData.find((entry) => entry.id === id);
    if (listing) openContactModal(listing, mode);
    return;
  }

  const editBtn = e.target.closest("[data-edit-id]");
  const deleteBtn = e.target.closest("[data-delete-id]");

  if (!editBtn && !deleteBtn) return;
  if (!isAdminSession()) return;

  if (editBtn) {
    const id = Number(editBtn.getAttribute("data-edit-id"));
    const item = listingsData.find((entry) => entry.id === id);
    if (item) openPostModal(item);
    return;
  }

  if (deleteBtn) {
    const id = Number(deleteBtn.getAttribute("data-delete-id"));
    listingsData = listingsData.filter((entry) => entry.id !== id);
    saveListings();
    renderListings();
  }
});

document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.getAttribute("data-close")).classList.add("hidden");
  });
});

[authModal, postModal, contactModal, inboxModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    authModal.classList.add("hidden");
    postModal.classList.add("hidden");
    contactModal.classList.add("hidden");
    inboxModal.classList.add("hidden");
  }
});

// Publish or update listing (Administrator only)
postForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isAdminSession()) {
    postModal.classList.add("hidden");
    return;
  }

  const payload = {
    title: document.getElementById("itemTitle").value.trim(),
    category: document.getElementById("itemCategory").value,
    city: document.getElementById("itemCity").value,
    price: document.getElementById("itemPrice").value.trim(),
    phone: document.getElementById("itemPhone").value.trim(),
    desc: document.getElementById("itemDesc").value.trim()
  };

  if (editingListingId !== null) {
    listingsData = listingsData.map((item) =>
      item.id === editingListingId ? { ...item, ...payload } : item
    );
  } else {
    listingsData.unshift({
      id: Date.now(),
      ...payload,
      provider: localStorage.getItem(STORAGE_KEYS.user) || "Administrator",
      rating: "5.0"
    });
  }

  editingListingId = null;
  saveListings();
  renderListings();
  postForm.reset();
  postModal.classList.add("hidden");
});

// Auth form handler (Exact admin Gmail check & password-change lock for customers/sellers)
authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const action = e.submitter ? e.submitter.getAttribute("data-action") : "login";
  const email = authEmailInput.value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const rawName = document.getElementById("authName").value.trim();
  const role = authRoleSelect.value;
  const accounts = getSavedAccounts();

  if (role === "admin" && email !== ADMIN_EMAIL) {
    setAuthMessage(`Only ${ADMIN_EMAIL} is authorized for Administrator access.`);
    return;
  }

  if (email === ADMIN_EMAIL && role !== "admin") {
    setAuthMessage(`${ADMIN_EMAIL} must use the Administrator role.`);
    return;
  }

  if (action === "register") {
    if (accounts[email]) {
      setAuthMessage(
        email === ADMIN_EMAIL
          ? "Administrator account already exists. Please use Login."
          : "This account already exists. Customers and sellers cannot change their password."
      );
      return;
    }

    const name = rawName || (email === ADMIN_EMAIL ? "Administrator" : email.split("@")[0]);
    accounts[email] = { name, password, role };
    saveAccounts(accounts);
    localStorage.setItem(STORAGE_KEYS.user, name);
    localStorage.setItem(STORAGE_KEYS.email, email);
    localStorage.setItem(STORAGE_KEYS.role, role);
  } else {
    const existing = accounts[email];
    if (!existing) {
      setAuthMessage("Account not found. Please click Register to create your account first.");
      return;
    }
    if (existing.password !== password) {
      setAuthMessage(
        email === ADMIN_EMAIL
          ? "Incorrect administrator password."
          : "Incorrect password. Customers and sellers cannot change passwords."
      );
      return;
    }

    const finalRole = email === ADMIN_EMAIL ? "admin" : existing.role;
    localStorage.setItem(STORAGE_KEYS.user, existing.name);
    localStorage.setItem(STORAGE_KEYS.email, email);
    localStorage.setItem(STORAGE_KEYS.role, finalRole);
  }

  updateAuthUI();
  renderListings();
  authForm.reset();
  authModal.classList.add("hidden");
});

// Initial render
applyLanguage(currentLang);