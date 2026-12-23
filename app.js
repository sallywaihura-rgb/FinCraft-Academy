// State & Storage Keys
const USERS_KEY = "fincraft_users_v1";
const SESSION_KEY = "fincraft_session_v1";

let authMode = "login";
let currentUser = null;
let currentView = "dashboard";
let activeModuleId = "t1-m1";
let activeTestId = null;

// --- AUTHENTICATION ---
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById("tab-login").classList.toggle("active", mode === "login");
  document.getElementById("tab-register").classList.toggle("active", mode === "register");
  document.getElementById("fullname-group").style.display = mode === "register" ? "block" : "none";
  document.getElementById("auth-submit-btn").textContent =
    mode === "login" ? "Log In to My Classes" : "Create Account & Start Learning";
  document.getElementById("auth-error").textContent = "";
}

function handleAuth(e) {
  e.preventDefault();
  const username = document.getElementById("auth-username").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  const fullName = document.getElementById("auth-fullname").value.trim();
  const errorEl = document.getElementById("auth-error");

  const users = getUsers();

  if (authMode === "register") {
    if (users[username]) {
      errorEl.textContent = "Account already exists. Please Sign In.";
      return;
    }
    users[username] = {
      username,
      fullName: fullName || username,
      password,
      completedModules: [],
      testScores: {},
      notes: {}
    };
    saveUsers(users);
  } else {
    if (!users[username] || users[username].password !== password) {
      errorEl.textContent = "Invalid username or password. (New here? Click 'Create Account' above.)";
      return;
    }
  }

  localStorage.setItem(SESSION_KEY, username);
  loadSession();
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  currentUser = null;
  document.getElementById("app-shell").style.display = "none";
  document.getElementById("auth-screen").style.display = "flex";
}

function loadSession() {
  const username = localStorage.getItem(SESSION_KEY);
  const users = getUsers();
  if (!username || !users[username]) {
    document.getElementById("auth-screen").style.display = "flex";
    document.getElementById("app-shell").style.display = "none";
    return;
  }
  currentUser = users[username];
  document.getElementById("auth-screen").style.display = "none";
  document.getElementById("app-shell").style.display = "flex";
  document.getElementById("user-display-name").textContent = currentUser.fullName;
  renderSidebarTiers();
  updateOverallProgress();
  navigate("dashboard");
}

function saveCurrentUser() {
  const users = getUsers();
  users[currentUser.username] = currentUser;
  saveUsers(users);
  updateOverallProgress();
  renderSidebarTiers();
}

// --- PROGRESS & NAVIGATION ---
function getAllModules() {
  return window.CURRICULUM.flatMap(t => t.modules.map(m => ({ ...m, tierId: t.tierId, tierName: t.tierName, badgeClass: t.badgeClass })));
}

function updateOverallProgress() {
  const total = getAllModules().length;
  const done = currentUser.completedModules.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("overall-pct").textContent = `${pct}% (${done}/${total})`;
  document.getElementById("overall-bar").style.width = `${pct}%`;
}

function renderSidebarTiers() {
  const container = document.getElementById("sidebar-tiers");
  container.innerHTML = window.CURRICULUM.map(tier => `
    <div class="tier-mini">
      <div class="tier-mini-title">${tier.tierName.split("—")[0].trim()}</div>
      ${tier.modules.map(m => {
        const done = currentUser.completedModules.includes(m.id);
        return `
          <button class="module-mini-btn" onclick="openModule('${m.id}')">
            <span>${m.title.slice(0, 28)}${m.title.length > 28 ? "…" : ""}</span>
            <span>${done ? "✅" : "○"}</span>
          </button>
        `;
      }).join("")}
    </div>
  `).join("");
}

function navigate(view) {
  currentView = view;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  const titles = {
    dashboard: "Dashboard & Learning Roadmap",
    handbook: "Interactive Accountant's Handbook",
    tests: "Planned Tests & Capstone Exams",
    labs: "Practice Labs (Excel, SAP vs. Sage, Grants & Power BI)",
    sources: "Verifiable Primary Sources & Self-Paced Courses"
  };
  document.getElementById("view-title").textContent = titles[view] || "FinCraft Academy";

  if (view === "dashboard") renderDashboard();
  else if (view === "handbook") renderHandbook(activeModuleId);
  else if (view === "tests") renderTestsView();
  else if (view === "labs") renderLabsView();
  else if (view === "sources") renderSourcesView();
}

function openModule(moduleId) {
  activeModuleId = moduleId;
  navigate("handbook");
}

// --- DASHBOARD ---
function renderDashboard() {
  const area = document.getElementById("content-area");
  const allMods = getAllModules();
  const nextMod = allMods.find(m => !currentUser.completedModules.includes(m.id)) || allMods[0];

  area.innerHTML = `
    <div class="money-lens-box">
      <h4>Welcome back, ${currentUser.fullName} — Your Self-Paced Command Center</h4>
      <p>Every module in this course connects technical mastery directly to <strong>real money, cash flow protection, and executive influence</strong>. Pick up where you left off or jump to any tier below.</p>
      <div style="margin-top:0.85rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="openModule('${nextMod.id}')">Continue: ${nextMod.title}</button>
        <button class="btn btn-secondary" onclick="navigate('tests')">Take Planned Tests</button>
        <button class="btn btn-secondary" onclick="navigate('labs')">Download Excel / SAP-Sage Labs</button>
      </div>
    </div>

    <div class="grid-3">
      ${window.CURRICULUM.map(tier => {
        const doneCount = tier.modules.filter(m => currentUser.completedModules.includes(m.id)).length;
        const score = currentUser.testScores[tier.modules[0].id.replace("-m1", "").replace("t", "quiz-t")];
        const testId = `quiz-${tier.tierId.replace("tier-", "t")}`;
        const bestScore = currentUser.testScores[testId];
        return `
          <div class="card">
            <span class="tier-badge ${tier.badgeClass}">${tier.tierName.split("—")[0]}</span>
            <h3>${tier.tierName.split("—")[1] || tier.tierName}</h3>
            <p style="color:var(--text-muted); font-size:0.86rem; margin-bottom:1rem;">${tier.description}</p>
            <div style="font-size:0.84rem; margin-bottom:0.85rem;">
              <div>Modules Completed: <strong>${doneCount} / ${tier.modules.length}</strong></div>
              <div>Capstone Exam: <strong>${bestScore !== undefined ? bestScore + "%" : "Not Taken"}</strong></div>
            </div>
            <button class="btn btn-secondary btn-sm btn-full" onclick="openModule('${tier.modules[0].id}')">Open Tier Modules</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// --- HANDBOOK ---
function renderHandbook(moduleId) {
  const allMods = getAllModules();
  const idx = allMods.findIndex(m => m.id === moduleId);
  const mod = allMods[idx] || allMods[0];
  activeModuleId = mod.id;
  const isDone = currentUser.completedModules.includes(mod.id);
  const savedNote = currentUser.notes[mod.id] || "";

  const prevMod = idx > 0 ? allMods[idx - 1] : null;
  const nextMod = idx < allMods.length - 1 ? allMods[idx + 1] : null;

  document.getElementById("content-area").innerHTML = `
    <div class="handbook-header">
      <div>
        <span class="tier-badge ${mod.badgeClass}">${mod.tierName.split("—")[0]} • ${mod.duration}</span>
        <h2>${mod.title}</h2>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <button class="btn ${isDone ? "btn-success" : "btn-primary"}" onclick="toggleModuleComplete('${mod.id}')">
          ${isDone ? "✅ Completed" : "Mark Module Complete"}
        </button>
      </div>
    </div>

    <div class="money-lens-box">
      <h4>💰 The Money Lens — Why This Matters</h4>
      <p>${mod.moneyLens}</p>
    </div>

    ${mod.sections.map(sec => `
      <div class="section-block">
        <h3>${sec.heading}</h3>
        ${sec.html}
      </div>
    `).join("")}

    <div class="section-block">
      <h3>📝 My Personal Study Notes</h3>
      <textarea id="module-note" rows="4" style="width:100%; background:var(--bg); color:var(--text); border:1px solid var(--border); border-radius:8px; padding:0.75rem; font-family:inherit;" placeholder="Write your key takeaways, office examples, or formulas to remember...">${savedNote}</textarea>
      <button class="btn btn-secondary btn-sm" style="margin-top:0.5rem;" onclick="saveNote('${mod.id}')">Save Note</button>
      <span id="note-status" style="margin-left:0.5rem; font-size:0.82rem; color:var(--accent);"></span>
    </div>

    <div style="display:flex; justify-content:space-between; margin-top:1.5rem;">
      ${prevMod ? `<button class="btn btn-outline" onclick="openModule('${prevMod.id}')">&larr; ${prevMod.title}</button>` : `<div></div>`}
      ${nextMod ? `<button class="btn btn-primary" onclick="openModule('${nextMod.id}')">Next: ${nextMod.title} &rarr;</button>` : `<button class="btn btn-success" onclick="navigate('tests')">Go to Capstone Exams &rarr;</button>`}
    </div>
  `;
}

function toggleModuleComplete(moduleId) {
  const idx = currentUser.completedModules.indexOf(moduleId);
  if (idx === -1) currentUser.completedModules.push(moduleId);
  else currentUser.completedModules.splice(idx, 1);
  saveCurrentUser();
  renderHandbook(moduleId);
}

function saveNote(moduleId) {
  const val = document.getElementById("module-note").value;
  currentUser.notes[moduleId] = val;
  saveCurrentUser();
  document.getElementById("note-status").textContent = "Saved!";
  setTimeout(() => {
    const el = document.getElementById("note-status");
    if (el) el.textContent = "";
  }, 2000);
}

// --- TESTS ENGINE ---
function renderTestsView() {
  const area = document.getElementById("content-area");
  if (activeTestId) {
    renderActiveTest(activeTestId);
    return;
  }

  area.innerHTML = `
    <p style="color:var(--text-muted); margin-bottom:1.25rem;">
      Pass each Tier Capstone Exam with <strong>80% or higher</strong> to validate your mastery. Every question includes a detailed accounting &amp; money-lens explanation.
    </p>
    <div class="grid-3">
      ${window.TESTS.map(t => {
        const best = currentUser.testScores[t.id];
        const passed = best !== undefined && best >= t.passPct;
        return `
          <div class="card">
            <span class="tier-badge ${t.tierId === "tier-1" ? "tier-1" : t.tierId === "tier-2" ? "tier-2" : "tier-3"}">
              ${passed ? "✅ PASSED" : `Pass Target: ${t.passPct}%`}
            </span>
            <h3>${t.title}</h3>
            <p style="color:var(--text-muted); font-size:0.86rem; margin:0.6rem 0 1rem;">
              ${t.questions.length} Scenario &amp; Technical Questions<br/>
              Best Score: <strong>${best !== undefined ? best + "%" : "Not attempted"}</strong>
            </p>
            <button class="btn btn-primary btn-full" onclick="startTest('${t.id}')">
              ${best !== undefined ? "Retake Exam" : "Start Exam"}
            </button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function startTest(testId) {
  activeTestId = testId;
  renderActiveTest(testId);
}

function renderActiveTest(testId) {
  const test = window.TESTS.find(t => t.id === testId);
  const area = document.getElementById("content-area");

  area.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem;">
      <h3>${test.title}</h3>
      <button class="btn btn-outline btn-sm" onclick="activeTestId=null; renderTestsView();">&larr; Back to Exams</button>
    </div>
    <form id="quiz-form" onsubmit="gradeTest(event, '${test.id}')">
      ${test.questions.map((item, qIdx) => `
        <div class="quiz-question" id="q-block-${qIdx}">
          <div><strong>Q${qIdx + 1}.</strong> ${item.q}</div>
          <div class="quiz-options">
            ${item.options.map((opt, oIdx) => `
              <label class="quiz-option" id="opt-${qIdx}-${oIdx}">
                <input type="radio" name="q_${qIdx}" value="${oIdx}" required />
                <span>${opt}</span>
              </label>
            `).join("")}
          </div>
          <div class="explanation-box" id="exp-${qIdx}" style="display:none;"></div>
        </div>
      `).join("")}
      <button type="submit" class="btn btn-primary">Submit &amp; Grade Exam</button>
    </form>
    <div id="quiz-result" style="margin-top:1.5rem;"></div>
  `;
}

function gradeTest(e, testId) {
  e.preventDefault();
  const test = window.TESTS.find(t => t.id === testId);
  let correct = 0;

  test.questions.forEach((item, qIdx) => {
    const selected = Number(document.querySelector(`input[name="q_${qIdx}"]:checked`).value);
    const isRight = selected === item.answer;
    if (isRight) correct++;

    item.options.forEach((_, oIdx) => {
      const lbl = document.getElementById(`opt-${qIdx}-${oIdx}`);
      if (oIdx === item.answer) lbl.classList.add("correct");
      else if (oIdx === selected && !isRight) lbl.classList.add("wrong");
    });

    const exp = document.getElementById(`exp-${qIdx}`);
    exp.style.display = "block";
    exp.innerHTML = `<strong>${isRight ? "✅ Correct!" : "❌ Incorrect."}</strong> ${item.explanation}`;
  });

  const pct = Math.round((correct / test.questions.length) * 100);
  const prevBest = currentUser.testScores[testId] || 0;
  currentUser.testScores[testId] = Math.max(prevBest, pct);
  saveCurrentUser();

  const passed = pct >= test.passPct;
  document.getElementById("quiz-result").innerHTML = `
    <div class="money-lens-box">
      <h4>${passed ? "🎉 Exam Passed!" : "📚 Keep Practicing"} — Score: ${pct}% (${correct}/${test.questions.length})</h4>
      <p>${passed ? "Great job! Your score has been saved to your learner profile." : `You need ${test.passPct}% to pass. Review the explanations above and try again!`}</p>
    </div>
  `;
}

// --- LABS VIEW ---
function renderLabsView() {
  const labs = [
    {
      title: "Lab 1: Dirty Vendor Data & Advanced VLOOKUP",
      tier: "Tier 1",
      files: [
        { name: "lab1_vlookup_dirty_vendors.csv", path: "labs/lab1_vlookup_dirty_vendors.csv" },
        { name: "lab1_vendor_master.csv", path: "labs/lab1_vendor_master.csv" }
      ],
      task: "Open both CSVs in Excel. Clean Vendor_ID using TRIM(CLEAN()), pull Legal_Name, Payment_Terms, and WHT_Rate using IFERROR + VLOOKUP + MATCH (or XLOOKUP), and flag 'Unknown New Vendor' (V-104) as missing from Master."
    },
    {
      title: "Lab 2: Two-System Inventory Reconciliation (SAP Inventory vs. Sage GL)",
      tier: "Tier 2 (Priority)",
      files: [
        { name: "lab2_sap_inventory_export.csv", path: "labs/lab2_sap_inventory_export.csv" },
        { name: "lab2_sage_gl_inventory.csv", path: "labs/lab2_sage_gl_inventory.csv" }
      ],
      task: "Reconcile SAP Stock Valuation against Sage Account 1400. Identify all 4 seeded discrepancies: (1) GRNI on SKU-1002 ($30,000), (2) UoM CASE vs EA mismatch on SKU-1003, (3) Unposted SAP 551 scrap on SKU-1004 ($750), and (4) Direct manual freight JE on SKU-1005 ($1,500). Write the corrective journal entries and internal controls."
    },
    {
      title: "Lab 3: Grants Accounting Burn-Rate & 2 CFR 200 Compliance",
      tier: "Tier 2",
      files: [{ name: "lab3_grant_burn_rate.csv", path: "labs/lab3_grant_burn_rate.csv" }],
      task: "Calculate Monthly Burn Rate, Prorated Budget Variance at Month 6, and flag the $1,200 unallowable Entertainment & Alcohol expense that must be reclassified to Unrestricted Funds."
    },
    {
      title: "Lab 4: Power BI Star Schema & Multi-ERP GL Dashboard",
      tier: "Tier 3",
      files: [{ name: "lab4_powerbi_gl_transactions.csv", path: "labs/lab4_powerbi_gl_transactions.csv" }],
      task: "Load into Power BI Desktop (or Excel Power Query). Split into Fact_GL and Dim_COA, write DAX measures for Total Revenue, Gross Margin %, and Net Profit across QuickBooks, Sage, Odoo, and SAP sources."
    },
    {
      title: "Lab 5: Bank & Mobile Money Reconciliation (Bank Statement vs. GL Cash Book)",
      tier: "Tier 1",
      files: [
        { name: "lab5_bank_statement.csv", path: "labs/lab5_bank_statement.csv" },
        { name: "lab5_gl_cashbook.csv", path: "labs/lab5_gl_cashbook.csv" }
      ],
      task: "Match Bank Statement lines against GL Cash Book using XLOOKUP/COUNTIF. Identify: (1) Deposit in Transit ($6,500), (2) Unpresented Check #405 ($2,400), (3) Unrecorded Bank Fee ($150), (4) Direct Customer EFT ($2,800), and (5) Duplicate Bank Charge ($45) to dispute with the bank."
    }
  ];

  document.getElementById("content-area").innerHTML = `
    <p style="color:var(--text-muted); margin-bottom:1.25rem;">Download these realistic CSV datasets directly into Excel or Power BI to practice every skill hands-on.</p>
    ${labs.map(l => `
      <div class="section-block">
        <span class="tier-badge tier-2">${l.tier}</span>
        <h3>${l.title}</h3>
        <p>${l.task}</p>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-top:0.75rem;">
          ${l.files.map(f => `<a class="btn btn-secondary btn-sm" href="${f.path}" download="${f.name}">⬇ Download ${f.name}</a>`).join("")}
        </div>
      </div>
    `).join("")}
  `;
}

// --- VERIFIABLE SOURCES VIEW ---
function renderSourcesView() {
  document.getElementById("content-area").innerHTML = `
    <p style="color:var(--text-muted); margin-bottom:1.25rem;">
      Every tax rate, grant rule, and software workflow in this academy is backed by primary official documentation and self-paced learning platforms you can log into.
    </p>
    ${window.VERIFIABLE_SOURCES.map(cat => `
      <div class="section-block">
        <h3>${cat.category}</h3>
        <ul>
          ${cat.items.map(s => `
            <li style="margin-bottom:0.75rem;">
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600;">${s.name} ↗</a>
              <div style="font-size:0.86rem; color:var(--text-muted);">${s.note}</div>
            </li>
          `).join("")}
        </ul>
      </div>
    `).join("")}
  `;
}

// --- GLOBAL SEARCH ---
function handleSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    navigate(currentView);
    return;
  }
  const matches = getAllModules().filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.moneyLens.toLowerCase().includes(q) ||
    m.sections.some(s => s.heading.toLowerCase().includes(q) || s.html.toLowerCase().includes(q))
  );

  document.getElementById("view-title").textContent = `Search Results for "${query}"`;
  document.getElementById("content-area").innerHTML = matches.length
    ? matches.map(m => `
        <div class="card" style="margin-bottom:1rem;">
          <span class="tier-badge ${m.badgeClass}">${m.tierName.split("—")[0]}</span>
          <h3>${m.title}</h3>
          <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:0.75rem;">${m.moneyLens}</p>
          <button class="btn btn-primary btn-sm" onclick="document.getElementById('global-search').value=''; openModule('${m.id}')">Open Module</button>
        </div>
      `).join("")
    : `<div class="card"><p>No handbook modules matched "<strong>${query}</strong>". Try terms like <code>VLOOKUP</code>, <code>GRNI</code>, <code>Sage</code>, <code>SAP</code>, <code>Odoo</code>, <code>eTIMS</code>, or <code>DAX</code>.</p></div>`;
}

// --- EXPORT / IMPORT ---
function exportProgress() {
  const blob = new Blob([JSON.stringify(currentUser, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `fincraft_progress_${currentUser.username}.json`;
  a.click();
}

function importProgress(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.username) {
        const users = getUsers();
        users[data.username] = data;
        saveUsers(users);
        localStorage.setItem(SESSION_KEY, data.username);
        loadSession();
      }
    } catch {
      alert("Invalid progress JSON file.");
    }
  };
  reader.readAsText(file);
}

// Boot
window.addEventListener("DOMContentLoaded", loadSession);
