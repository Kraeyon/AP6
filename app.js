/**
 * ================================================================
 *  MedixOS — app.js
 *  Hospital Portal & Staff Management Dashboard
 *  AP6 — Progressive OOP Feature Build
 * ================================================================
 *
 *  CONCEPTS IMPLEMENTED IN THIS FILE:
 *  ───────────────────────────────────
 *  [1] ES6 CLASS        → MedicalStaff         (line ~50)
 *      Base class modeling a hospital staff member.
 *
 *  [2] FACTORY FUNCTION → createClearance()    (line ~120)
 *      Plain function producing detachable clearance objects.
 *
 *  [3] SUBCLASSES       → Physician, Surgeon,  (line ~175)
 *                          Nurse, Specialist,
 *                          Technician, Paramedic
 *      Extend MedicalStaff using `extends` + `super()`.
 *      Each subclass adds a role-specific icon property.
 *
 *  [4] FACTORY + OBJECT MAPPING → HospitalStaffFactory  (line ~260)
 *      A static factory class that uses a RoleRegistry
 *      (plain object map) to resolve the correct subclass at
 *      runtime — eliminating if/else chains entirely.
 *
 *  GLOBAL STATE
 *  ───────────────────────────────────
 *  hospitalRoster[]  ← array of all registered MedicalStaff instances
 *  employeeCounter   ← auto-incrementing ID seed
 *
 * ================================================================
 */

"use strict";

/* ================================================================
   GLOBAL APPLICATION STATE
   ================================================================ */

/** @type {MedicalStaff[]} Central roster storing all staff instances */
const hospitalRoster = [];

/** Auto-increment counter to produce unique Employee IDs */
let employeeCounter = 1000;

/** Current search filter string */
let searchFilter = "";


/* ================================================================
   ╔══════════════════════════════════════════════════════════════╗
   ║  [1] ES6 CLASS — MedicalStaff                              ║
   ║                                                              ║
   ║  This is the ES6 Class implementation for Activity 1.       ║
   ║  It uses:                                                    ║
   ║    • A `constructor` to initialize instance properties       ║
   ║    • The `this` keyword to bind data to each instance       ║
   ║    • A class method (getSummary) to describe the object      ║
   ║    • An auto-generated employeeID using a closure counter    ║
   ╚══════════════════════════════════════════════════════════════╝ */

/**
 * MedicalStaff — ES6 Class
 *
 * Represents a single hospital staff member.
 * Each time you call `new MedicalStaff(...)`, JavaScript creates
 * a brand-new object (instance) with its own copy of these properties.
 *
 * @param {string} name       - Full name of the staff member
 * @param {string} role       - Medical role (e.g., "Attending Physician")
 * @param {number} baseHours  - Weekly contracted hours (20–80)
 */
class MedicalStaff {
  // ── constructor ──────────────────────────────────────────────
  // The constructor runs automatically when `new MedicalStaff()`
  // is called. It receives arguments and assigns them as
  // properties on `this` (the new instance being created).
  constructor(name, role, baseHours) {
    // ── Instance Properties ──────────────────────────────────
    this.name       = name;
    this.role       = role;
    this.baseHours  = baseHours;

    // Auto-generate a unique Employee ID (e.g., "EMP-1001")
    this.employeeID = `EMP-${++employeeCounter}`;

    // Timestamp of when this staff member was registered
    this.registeredAt = new Date().toISOString();

    // The clearance property starts as null.
    // It gets assigned AFTER construction by attaching the object
    // returned from the Factory Function (createClearance).
    this.clearance  = null;

    // ── Log: Class Constructor called ───────────────────────
    appendLog(
      "CLASS",
      `new MedicalStaff() called → Instance created: ` +
      `<span class="log-highlight">${this.name}</span> ` +
      `[${this.employeeID}] | Role: ${this.role} | Hours: ${this.baseHours}/wk`
    );
  }

  // ── Class Method: getSummary ─────────────────────────────────
  // A method defined on the class prototype — all instances share
  // this function but it uses `this` to describe the specific instance.
  /**
   * Returns a human-readable one-liner summary of this staff member.
   * @returns {string}
   */
  getSummary() {
    const clearanceInfo = this.clearance
      ? ` | Clearance: ${this.clearance.type} [${this.clearance.level}]`
      : " | No Clearance Issued";

    return `${this.name} (${this.employeeID}) — ${this.role}, ${this.baseHours}hrs/wk${clearanceInfo}`;
  }
}
// ── END ES6 CLASS ───────────────────────────────────────────────


/* ================================================================
   ╔══════════════════════════════════════════════════════════════╗
   ║  [3] SUBCLASSES — Role-Specific Staff Types                ║
   ║                                                              ║
   ║  Each class below EXTENDS MedicalStaff (the base class).    ║
   ║  Key concepts demonstrated:                                  ║
   ║    • `extends` — links subclass to the parent class         ║
   ║    • `super()` — calls the parent constructor first         ║
   ║    • Each subclass adds its own `icon` property             ║
   ║    • `instanceof MedicalStaff` still returns true for all   ║
   ╚══════════════════════════════════════════════════════════════╝ */

// ── Physician (covers: Attending Physician, Resident Physician) ──
class Physician extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours); // call parent MedicalStaff constructor
    this.icon     = "🩺";    // subclass-specific property
    this.category = "Physician";
  }
}

// ── Surgeon ──────────────────────────────────────────────────────
class Surgeon extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours);
    this.icon     = "🔪";
    this.category = "Surgeon";
  }
}

// ── Nurse (covers: Head Nurse, Registered Nurse) ─────────────────
class Nurse extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours);
    this.icon     = "🥼";
    this.category = "Nurse";
  }
}

// ── Specialist (covers: Anesthesiologist, Radiologist, Pharmacist)
class Specialist extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours);
    this.icon     = "🔬";
    this.category = "Specialist";
  }
}

// ── Technician (covers: Lab Technician) ──────────────────────────
class Technician extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours);
    this.icon     = "🧪";
    this.category = "Technician";
  }
}

// ── Paramedic ────────────────────────────────────────────────────
class Paramedic extends MedicalStaff {
  constructor(name, role, hours) {
    super(name, role, hours);
    this.icon     = "🚑";
    this.category = "Paramedic";
  }
}
// ── END SUBCLASSES ───────────────────────────────────────────────


/* ================================================================
   ╔══════════════════════════════════════════════════════════════╗
   ║  [4] FACTORY WITH OBJECT MAPPING — HospitalStaffFactory    ║
   ║                                                              ║
   ║  Two sub-patterns work together here:                        ║
   ║                                                              ║
   ║  A) RoleRegistry — Object Mapping                           ║
   ║     A plain object used as a lookup table (hash map).        ║
   ║     Each key maps to a class constructor.                    ║
   ║     O(1) lookup — no if/else chains needed.                 ║
   ║                                                              ║
   ║  B) HospitalStaffFactory — Simple Factory Class             ║
   ║     A class with a STATIC method. Callers never use `new`    ║
   ║     on this class directly — they just call:                 ║
   ║       HospitalStaffFactory.createStaff(role, name, hours)   ║
   ║     The factory resolves the correct subclass via the        ║
   ║     registry and dynamically instantiates it.               ║
   ╚══════════════════════════════════════════════════════════════╝ */

// ── A) RoleRegistry: Object Mapping ─────────────────────────────
// Maps lowercase role strings → their corresponding subclass.
// To add a new role, just add one line here — no other code changes.
const RoleRegistry = {
  "attending physician": Physician,
  "resident physician":  Physician,
  "surgeon":             Surgeon,
  "head nurse":          Nurse,
  "registered nurse":    Nurse,
  "anesthesiologist":    Specialist,
  "radiologist":         Specialist,
  "pharmacist":          Specialist,
  "lab technician":      Technician,
  "paramedic":           Paramedic
};

// ── B) HospitalStaffFactory: Simple Factory Class ────────────────
class HospitalStaffFactory {
  /**
   * createStaff — Static Factory Method
   *
   * Looks up the correct subclass from RoleRegistry using the
   * role string, then instantiates and returns it.
   * The caller never needs to know which subclass was created.
   *
   * @param {string} role  - Role from the dropdown (e.g. "Surgeon")
   * @param {string} name  - Staff member full name
   * @param {number} hours - Weekly contracted hours
   * @returns {MedicalStaff} - An instance of the matching subclass
   */
  static createStaff(role, name, hours) {
    // Normalize the role string for registry lookup
    const normalizedRole = role.toLowerCase().trim();

    // ── Object Mapping Lookup (O(1) — no if/else!) ──────────
    const StaffClass = RoleRegistry[normalizedRole];

    if (!StaffClass) {
      // Role not found in registry — log and throw
      appendLog(
        "ERROR",
        `HospitalStaffFactory: Role <span class="log-highlight">'${role}'</span> ` +
        `is not registered in RoleRegistry.`
      );
      throw new Error(`Invalid role type: ${role}`);
    }

    // Log the successful registry resolution
    appendLog(
      "SUBCLASS",
      `HospitalStaffFactory.createStaff() → RoleRegistry resolved ` +
      `<span class="log-highlight">'${normalizedRole}'</span> → ` +
      `<span class="log-highlight">${StaffClass.name}</span> | ` +
      `Dynamically instantiating subclass…`
    );

    // Dynamically call `new SubClass(name, role, hours)`
    // using the class reference pulled from the registry map
    return new StaffClass(name, role, hours);
  }
}
// ── END FACTORY WITH OBJECT MAPPING ─────────────────────────────


/* ================================================================
   ╔══════════════════════════════════════════════════════════════╗
   ║  [2] FACTORY FUNCTION — createClearance()                  ║
   ║                                                              ║
   ║  This is the Factory Function implementation for Activity 1. ║
   ║  A Factory Function is a regular function (NOT a class) that ║
   ║  builds and RETURNS a new plain object each time it is       ║
   ║  invoked. It is "lightweight" because:                       ║
   ║    • No `class` or `new` keyword is required by the caller   ║
   ║    • The returned object is a simple, detachable data blob   ║
   ║    • It can be attached to any object (not just MedicalStaff)║
   ╚══════════════════════════════════════════════════════════════╝ */

/**
 * createClearance — Factory Function
 *
 * Produces a Medical Certification / Clearance object.
 * Call this function like: const cert = createClearance("ER Clearance", "Advanced");
 *
 * @param {string} type   - The clearance type (e.g., "ER Clearance", "ICU Certified")
 * @param {string} level  - The clearance level: "Standard" | "Advanced" | "Critical"
 * @returns {{ type, level, certID, issuedAt, verify }} - Plain clearance object
 */
function createClearance(type, level) {
  // Generate a unique certificate ID
  const certID = `CERT-${Date.now().toString(36).toUpperCase()}`;

  // ── Log: Factory Function called ────────────────────────────
  appendLog(
    "FACTORY",
    `createClearance() invoked → Producing clearance object: ` +
    `<span class="log-highlight">${type}</span> | Level: ${level} | ID: ${certID}`
  );

  // ── Return the new plain object ──────────────────────────────
  // This is the "factory" product: a fresh object literal
  // created and returned every time this function runs.
  return {
    type,                               // e.g. "ER Clearance"
    level,                              // e.g. "Advanced"
    certID,                             // e.g. "CERT-LKJ5ABC"
    issuedAt: new Date().toISOString(), // ISO timestamp of issue

    /**
     * verify() — a method on the clearance object itself.
     * Returns a formatted string confirming the certificate.
     * @returns {string}
     */
    verify() {
      return `✓ VERIFIED | ${this.type} [${this.level}] — Certificate ${this.certID}`;
    }
  };
}
// ── END FACTORY FUNCTION ────────────────────────────────────────


/* ================================================================
   DOM REFERENCES
   Cache all frequently accessed elements once on load.
   ================================================================ */

const formEl            = document.getElementById("registration-form");
const inputName         = document.getElementById("input-name");
const inputRole         = document.getElementById("input-role");
const inputHours        = document.getElementById("input-hours");
const hoursDisplay      = document.getElementById("hours-display");
const toggleClearance   = document.getElementById("toggle-clearance");
const clearanceOptions  = document.getElementById("clearance-options");
const clearanceFieldset = document.getElementById("clearance-fieldset");
const inputClearanceType= document.getElementById("input-clearance-type");
const formError         = document.getElementById("form-error");

const rosterGrid        = document.getElementById("roster-grid");
const emptyState        = document.getElementById("empty-state");
const rosterSearch      = document.getElementById("roster-search");

const btnClear          = document.getElementById("btn-clear");
const btnClearLogs      = document.getElementById("btn-clear-logs");

const logsBody          = document.getElementById("logs-body");
const statTotalValue    = document.getElementById("stat-total-value");
const statCertifiedValue= document.getElementById("stat-certified-value");


/* ================================================================
   RANGE SLIDER — live hours display update
   ================================================================ */

/**
 * Updates the displayed hour value next to the range slider label
 * and styles the filled portion of the track using a CSS variable.
 */
function updateRangeSlider() {
  const val = parseInt(inputHours.value, 10);
  hoursDisplay.textContent = `${val} hrs`;

  // Calculate the percentage fill for the custom CSS track gradient
  const min = parseInt(inputHours.min, 10);
  const max = parseInt(inputHours.max, 10);
  const pct = ((val - min) / (max - min)) * 100;
  inputHours.style.setProperty("--range-pct", `${pct}%`);
}

inputHours.addEventListener("input", updateRangeSlider);
updateRangeSlider(); // Initialize on load


/* ================================================================
   CLEARANCE TOGGLE — show/hide clearance options panel
   ================================================================ */

toggleClearance.addEventListener("change", () => {
  const isChecked = toggleClearance.checked;

  // Animate clearance options panel in/out
  clearanceOptions.classList.toggle("is-visible", isChecked);
  clearanceOptions.setAttribute("aria-hidden", String(!isChecked));
  clearanceFieldset.classList.toggle("is-active", isChecked);

  // Enable/disable the clearance type select to match
  inputClearanceType.disabled = !isChecked;
});


/* ================================================================
   FORM SUBMISSION — Main application logic
   ================================================================ */

formEl.addEventListener("submit", (event) => {
  event.preventDefault(); // prevent default browser form submission

  // ── 1. Gather & Validate Form Values ────────────────────────
  const name      = inputName.value.trim();
  const role      = inputRole.value;
  const baseHours = parseInt(inputHours.value, 10);
  const hasClearance = toggleClearance.checked;

  // Simple validation
  if (!name) {
    showFormError("Please enter the staff member's full name.");
    inputName.focus();
    return;
  }
  if (!role) {
    showFormError("Please select a medical role.");
    inputRole.focus();
    return;
  }
  hideFormError();

  appendLog("INFO", `Registration initiated for: <span class="log-highlight">${name}</span> — Role: ${role}`);

  // ── 2. ROUTE THROUGH THE FACTORY (Topics 3 & 4) ─────────────
  // Instead of calling `new MedicalStaff()` directly, we now ask
  // HospitalStaffFactory to resolve the correct SUBCLASS from the
  // RoleRegistry and instantiate it. The base class constructor
  // still fires inside via `super()` — demonstrated in the logs.
  const staffMember = HospitalStaffFactory.createStaff(role, name, baseHours);
  // ↑ Factory resolves subclass → subclass calls super() → MedicalStaff constructor logs

  // ── 3. INVOKE THE FACTORY FUNCTION (if clearance toggled) ───
  if (hasClearance) {
    const clearanceType  = inputClearanceType.value;
    const clearanceLevel = document.querySelector('input[name="clearanceLevel"]:checked').value;

    // Call the Factory Function — it returns a fresh clearance object
    const clearanceObj = createClearance(clearanceType, clearanceLevel);
    // The factory function automatically logs its own execution above ↑

    // Attach the factory product directly onto the class instance.
    // This is the key "composition" bridge between the two patterns.
    staffMember.clearance = clearanceObj;

    appendLog(
      "INFO",
      `Clearance attached to ${staffMember.employeeID}: ` +
      `<span class="log-highlight">${clearanceObj.verify()}</span>`
    );
  }

  // ── 4. Call getSummary() on the instance ────────────────────
  // Demonstrating calling a class method on the new instance.
  appendLog("CLASS", `getSummary() → ${staffMember.getSummary()}`);

  // ── 5. Push instance into the global hospital array ─────────
  hospitalRoster.push(staffMember);
  appendLog(
    "INFO",
    `Hospital roster updated — Total staff: <span class="log-highlight">${hospitalRoster.length}</span> | ` +
    `Showing as plain object: ${JSON.stringify({ id: staffMember.employeeID, role: staffMember.role, clearance: staffMember.clearance ? staffMember.clearance.type : null })}`
  );

  // ── 6. Re-render the UI ──────────────────────────────────────
  renderRoster();
  updateStats();

  // ── 7. Reset form for next entry ────────────────────────────
  formEl.reset();
  toggleClearance.checked = false;
  clearanceOptions.classList.remove("is-visible");
  clearanceOptions.setAttribute("aria-hidden", "true");
  clearanceFieldset.classList.remove("is-active");
  inputClearanceType.disabled = true;
  updateRangeSlider();
});


/* ================================================================
   ROSTER RENDERING
   Converts the hospitalRoster[] array into HTML staff cards.
   ================================================================ */

/**
 * Re-renders the entire roster grid based on hospitalRoster[].
 * Applies the current searchFilter if set.
 */
function renderRoster() {
  // Filter roster by search query
  const filtered = hospitalRoster.filter((staff) => {
    if (!searchFilter) return true;
    const q = searchFilter.toLowerCase();
    return (
      staff.name.toLowerCase().includes(q) ||
      staff.role.toLowerCase().includes(q) ||
      staff.employeeID.toLowerCase().includes(q)
    );
  });

  // Clear all existing cards (but keep empty-state element)
  const existingCards = rosterGrid.querySelectorAll(".staff-card");
  existingCards.forEach((card) => card.remove());

  // Show/hide the empty state placeholder
  if (filtered.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    filtered.forEach((staff) => {
      const card = buildStaffCard(staff);
      rosterGrid.appendChild(card);
    });
  }
}

/**
 * Builds a single staff card DOM element for a MedicalStaff instance.
 * @param {MedicalStaff} staff
 * @returns {HTMLElement}
 */
function buildStaffCard(staff) {
  const article = document.createElement("article");
  article.className = `staff-card ${getRoleClass(staff.role)}`;
  article.setAttribute("role", "listitem");
  article.setAttribute("aria-label", `Staff card for ${staff.name}`);
  article.dataset.employeeId = staff.employeeID;

  // Build avatar — show role icon (from subclass) if available,
  // otherwise fall back to initials from the staff member's name.
  const avatarContent = staff.icon
    ? `<span style="font-size:1.4rem;line-height:1">${staff.icon}</span>`
    : staff.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Also keep initials for aria-label purposes
  const initials = staff.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Hours bar percentage (20 = 0%, 80 = 100%)
  const hoursPct = Math.round(((staff.baseHours - 20) / 60) * 100);

  // Clearance HTML block (if clearance is attached)
  const clearanceHTML = staff.clearance
    ? `<div class="card-clearance" title="${staff.clearance.certID}">
        <span class="clearance-dot"></span>
        <span>${staff.clearance.type}</span>
        <span class="clearance-level-tag">${staff.clearance.level}</span>
       </div>`
    : "";

  article.innerHTML = `
    <button
      class="card-delete"
      type="button"
      aria-label="Remove ${staff.name} from roster"
      data-id="${staff.employeeID}"
      title="Remove from roster"
    >✕</button>

    <div class="card-header">
      <div class="card-avatar" aria-hidden="true" aria-label="${initials}">${avatarContent}</div>
      <div class="card-name-block">
        <div class="card-name">${escapeHTML(staff.name)}</div>
        <div class="card-id">${staff.employeeID}${staff.category ? ` · ${staff.category}` : ""}</div>
      </div>
    </div>

    <span class="card-role">${escapeHTML(staff.role)}</span>

    <div class="card-hours">
      <span>${staff.baseHours} hrs/wk</span>
      <div class="card-hours-bar" role="progressbar"
           aria-valuenow="${staff.baseHours}" aria-valuemin="20" aria-valuemax="80"
           aria-label="Weekly hours">
        <div class="card-hours-fill" style="width:${hoursPct}%"></div>
      </div>
    </div>

    ${clearanceHTML}
  `;

  // Attach delete handler to the button inside the card
  article.querySelector(".card-delete").addEventListener("click", () => {
    removeStaff(staff.employeeID);
  });

  return article;
}

/**
 * Maps a medical role string to a CSS modifier class for color theming.
 * @param {string} role
 * @returns {string}
 */
function getRoleClass(role) {
  const r = role.toLowerCase();
  if (r.includes("physician"))        return "card-role-physician";
  if (r.includes("surgeon"))          return "card-role-surgeon";
  if (r.includes("nurse"))            return "card-role-nurse";
  if (r.includes("anesthesiologist")) return "card-role-anesthesiologist";
  if (r.includes("radiologist"))      return "card-role-radiologist";
  return "card-role-other";
}


/* ================================================================
   ROSTER SEARCH
   ================================================================ */

rosterSearch.addEventListener("input", () => {
  searchFilter = rosterSearch.value.trim();
  renderRoster();
  appendLog("INFO", `Search filter applied: "${escapeHTML(searchFilter) || '(cleared)'}"`);
});


/* ================================================================
   REMOVE STAFF FROM ROSTER
   ================================================================ */

/**
 * Removes a staff member from hospitalRoster by employeeID,
 * then re-renders the grid and updates stats.
 * @param {string} employeeID
 */
function removeStaff(employeeID) {
  const idx = hospitalRoster.findIndex((s) => s.employeeID === employeeID);
  if (idx === -1) return;

  const removed = hospitalRoster.splice(idx, 1)[0];
  appendLog(
    "DELETE",
    `Staff removed from roster: <span class="log-highlight">${removed.name}</span> [${removed.employeeID}] — Roster size: ${hospitalRoster.length}`
  );

  renderRoster();
  updateStats();
}


/* ================================================================
   CLEAR ROSTER
   ================================================================ */

btnClear.addEventListener("click", () => {
  if (hospitalRoster.length === 0) {
    appendLog("WARN", "Clear roster called — roster is already empty.");
    return;
  }
  const count = hospitalRoster.length;
  hospitalRoster.length = 0; // empty the array in-place
  appendLog("WARN", `All ${count} staff member(s) removed. Roster cleared.`);
  renderRoster();
  updateStats();
});


/* ================================================================
   STATS PANEL UPDATE
   ================================================================ */

/**
 * Recalculates and refreshes the header stat pills.
 */
function updateStats() {
  const total      = hospitalRoster.length;
  const certified  = hospitalRoster.filter((s) => s.clearance !== null).length;

  statTotalValue.textContent     = total;
  statCertifiedValue.textContent = certified;

  // Animate the value change with a flash effect
  [statTotalValue, statCertifiedValue].forEach((el) => {
    el.style.transition = "none";
    el.style.color      = "var(--clr-accent-cyan)";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = "color 0.6s ease";
        el.style.color      = "";
      });
    });
  });
}


/* ================================================================
   LIVE LOG PANEL
   Mirrors console output into the #logs-body element so the
   professor can see code executing in real-time in the browser.
   ================================================================ */

/**
 * Appends a formatted log entry to the Hospital Core Logs panel.
 * Also calls the real console.log for DevTools visibility.
 *
 * @param {"INFO"|"CLASS"|"FACTORY"|"SUBCLASS"|"WARN"|"ERROR"|"DELETE"|"SYSTEM"} type
 * @param {string} htmlMessage - May contain <span> tags for highlighting
 */
function appendLog(type, htmlMessage) {
  // Mirror to the real console (strip HTML for clean console output)
  const plainText = htmlMessage.replace(/<[^>]+>/g, "");
  const logFn = type === "WARN" ? console.warn
              : type === "ERROR" ? console.error
              : console.log;
  logFn(`[MedixOS:${type}] ${plainText}`);

  // Build the DOM element for the log panel
  const entry = document.createElement("p");
  entry.className = `log-entry log-${type.toLowerCase()}`;

  const now   = new Date();
  const hh    = String(now.getHours()).padStart(2, "0");
  const mm    = String(now.getMinutes()).padStart(2, "0");
  const ss    = String(now.getSeconds()).padStart(2, "0");
  const time  = `${hh}:${mm}:${ss}`;

  const tagClass = `tag-${type.toLowerCase()}`;

  entry.innerHTML = `
    <span class="log-time">${time}</span>
    <span class="log-tag ${tagClass}">${escapeHTML(type)}</span>
    <span class="log-message">${htmlMessage}</span>
  `;

  logsBody.appendChild(entry);

  // Auto-scroll to the latest entry
  logsBody.scrollTop = logsBody.scrollHeight;
}

/** Clears all log entries from the log panel (except the system line) */
btnClearLogs.addEventListener("click", () => {
  const entries = logsBody.querySelectorAll(".log-entry:not(#log-welcome)");
  entries.forEach((e) => e.remove());
  appendLog("SYSTEM", "Log panel cleared by user.");
});


/* ================================================================
   FORM ERROR HELPERS
   ================================================================ */

function showFormError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
  appendLog("WARN", `Form validation failed: ${msg}`);
}

function hideFormError() {
  formError.hidden = true;
  formError.textContent = "";
}


/* ================================================================
   UTILITY: escapeHTML
   Prevents XSS when inserting user-supplied text into innerHTML.
   ================================================================ */

/**
 * Escapes special HTML characters in a string.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


/* ================================================================
   DEMO SEED DATA
   Pre-populates the roster with two example staff members on load
   so there is immediately something visible in the dashboard.
   ================================================================ */

/**
 * Runs once on page load to demonstrate both OOP concepts
 * working together end-to-end before the user registers anyone.
 */
function seedDemoData() {
  appendLog("SYSTEM", "Seeding demo data — all 4 OOP concepts active: Class, Factory Fn, Subclasses, Factory+Object Mapping…");

  // ── Demo 1: Factory routes to Physician subclass, no clearance
  const demo1 = HospitalStaffFactory.createStaff("Attending Physician", "Dr. Elena Vasquez", 48);
  appendLog("CLASS", `instanceof check → demo1 instanceof MedicalStaff: ${demo1 instanceof MedicalStaff} | instanceof Physician: ${demo1 instanceof Physician}`);
  hospitalRoster.push(demo1);

  // ── Demo 2: Factory routes to Nurse subclass + clearance object
  const demo2 = HospitalStaffFactory.createStaff("Head Nurse", "Nurse Jordan Kim", 40);
  const demo2Cert = createClearance("ICU Certified", "Advanced");
  demo2.clearance = demo2Cert;
  appendLog("INFO", `Clearance attached to ${demo2.employeeID}: ${demo2Cert.verify()}`);
  hospitalRoster.push(demo2);

  // ── Demo 3: Factory routes to Surgeon subclass + critical clearance
  const demo3 = HospitalStaffFactory.createStaff("Surgeon", "Dr. Marcus Webb", 56);
  const demo3Cert = createClearance("Surgical Clearance", "Critical");
  demo3.clearance = demo3Cert;
  appendLog("INFO", `Clearance attached to ${demo3.employeeID}: ${demo3Cert.verify()}`);
  hospitalRoster.push(demo3);

  // getSummary() still works on all subclass instances (inherited from base class)
  appendLog("CLASS", `getSummary() → ${demo1.getSummary()}`);
  appendLog("CLASS", `getSummary() → ${demo2.getSummary()}`);
  appendLog("CLASS", `getSummary() → ${demo3.getSummary()}`);

  appendLog("SYSTEM", `Demo seed complete — ${hospitalRoster.length} staff loaded. RoleRegistry has ${Object.keys(RoleRegistry).length} registered roles.`);

  renderRoster();
  updateStats();
}

// Run seed after the DOM is fully ready
seedDemoData();
