const DEMO_DB_KEY = "lifeflow-demo-db-v1";
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const APPROVAL_STATUSES = new Set(["Approved", "Issued"]);

function createSeedDatabase() {
  return {
    users: [
      {
        user_id: 1,
        full_name: "Aarav Sharma",
        email: "admin@lifeflow.com",
        phone: "9876543210",
        password_hash: "demo:admin123",
        role: "admin",
        created_at: "2026-05-01T09:00:00.000Z"
      }
    ],
    staff: [
      {
        staff_id: 1,
        staff_code: "STF-101",
        full_name: "Riya Verma",
        job_title: "Lab Supervisor",
        phone: "9810001122",
        email: "riya.verma@lifeflow.com",
        shift_name: "Morning",
        status: "Active",
        joined_on: "2024-03-11"
      },
      {
        staff_id: 2,
        staff_code: "STF-102",
        full_name: "Daniel Thomas",
        job_title: "Counsellor",
        phone: "9810001133",
        email: "daniel.thomas@lifeflow.com",
        shift_name: "Evening",
        status: "Active",
        joined_on: "2024-05-20"
      },
      {
        staff_id: 3,
        staff_code: "STF-103",
        full_name: "Maya Iyer",
        job_title: "Inventory Officer",
        phone: "9810001144",
        email: "maya.iyer@lifeflow.com",
        shift_name: "Night",
        status: "On Leave",
        joined_on: "2024-08-09"
      }
    ],
    donors: [
      {
        donor_id: 1,
        donor_code: "DON-1001",
        full_name: "Kabir Singh",
        gender: "Male",
        age: 29,
        blood_group: "O+",
        phone: "9891001111",
        email: "kabir.singh@example.com",
        city: "Delhi",
        last_donation_date: "2026-04-15",
        medical_notes: "Regular voluntary donor",
        created_at: "2026-04-15T10:00:00.000Z"
      },
      {
        donor_id: 2,
        donor_code: "DON-1002",
        full_name: "Ananya Rao",
        gender: "Female",
        age: 32,
        blood_group: "A+",
        phone: "9891002222",
        email: "ananya.rao@example.com",
        city: "Noida",
        last_donation_date: "2026-03-02",
        medical_notes: "No reported allergy",
        created_at: "2026-03-02T10:00:00.000Z"
      },
      {
        donor_id: 3,
        donor_code: "DON-1003",
        full_name: "Farhan Ali",
        gender: "Male",
        age: 27,
        blood_group: "B+",
        phone: "9891003333",
        email: "farhan.ali@example.com",
        city: "Ghaziabad",
        last_donation_date: "2026-02-12",
        medical_notes: "Hydrated well during last visit",
        created_at: "2026-02-12T10:00:00.000Z"
      },
      {
        donor_id: 4,
        donor_code: "DON-1004",
        full_name: "Sneha Patel",
        gender: "Female",
        age: 35,
        blood_group: "AB-",
        phone: "9891004444",
        email: "sneha.patel@example.com",
        city: "Gurugram",
        last_donation_date: "2026-01-29",
        medical_notes: "Needs post-donation rest reminder",
        created_at: "2026-01-29T10:00:00.000Z"
      }
    ],
    customers: [
      {
        customer_id: 1,
        full_name: "Meera Khanna",
        hospital_name: "City Care Hospital",
        blood_group_needed: "A+",
        units_needed: 2,
        phone: "9877001111",
        city: "Delhi",
        status: "Pending",
        request_date: "2026-05-18",
        notes: "Surgery planned this week"
      },
      {
        customer_id: 2,
        full_name: "Raj Malhotra",
        hospital_name: "Sunrise Trauma Center",
        blood_group_needed: "O-",
        units_needed: 1,
        phone: "9877002222",
        city: "Noida",
        status: "Approved",
        request_date: "2026-05-16",
        notes: "Emergency case"
      },
      {
        customer_id: 3,
        full_name: "Nida Sheikh",
        hospital_name: "Metro Heart Institute",
        blood_group_needed: "B+",
        units_needed: 3,
        phone: "9877003333",
        city: "Delhi",
        status: "Served",
        request_date: "2026-05-09",
        notes: "Platelet support requested"
      },
      {
        customer_id: 4,
        full_name: "Arjun Nair",
        hospital_name: "Hope Multispeciality",
        blood_group_needed: "AB-",
        units_needed: 1,
        phone: "9877004444",
        city: "Gurugram",
        status: "Pending",
        request_date: "2026-05-21",
        notes: "Cross-match pending"
      }
    ],
    inventory: [
      { inventory_id: 1, blood_group: "A+", units_available: 18, minimum_threshold: 6, storage_location: "Rack-A1", last_updated: "2026-05-21" },
      { inventory_id: 2, blood_group: "A-", units_available: 6, minimum_threshold: 4, storage_location: "Rack-A2", last_updated: "2026-05-21" },
      { inventory_id: 3, blood_group: "B+", units_available: 15, minimum_threshold: 5, storage_location: "Rack-B1", last_updated: "2026-05-21" },
      { inventory_id: 4, blood_group: "B-", units_available: 5, minimum_threshold: 4, storage_location: "Rack-B2", last_updated: "2026-05-21" },
      { inventory_id: 5, blood_group: "AB+", units_available: 7, minimum_threshold: 3, storage_location: "Rack-C1", last_updated: "2026-05-21" },
      { inventory_id: 6, blood_group: "AB-", units_available: 3, minimum_threshold: 3, storage_location: "Rack-C2", last_updated: "2026-05-21" },
      { inventory_id: 7, blood_group: "O+", units_available: 21, minimum_threshold: 7, storage_location: "Rack-D1", last_updated: "2026-05-21" },
      { inventory_id: 8, blood_group: "O-", units_available: 4, minimum_threshold: 4, storage_location: "Rack-D2", last_updated: "2026-05-21" }
    ],
    donations: [
      {
        donation_id: 1,
        donor_id: 1,
        blood_group: "O+",
        units: 2,
        donation_date: "2026-05-14",
        expiry_date: "2026-06-25",
        tested_status: "Cleared",
        bag_number: "BAG-5001",
        notes: "Whole blood donation completed smoothly"
      },
      {
        donation_id: 2,
        donor_id: 2,
        blood_group: "A+",
        units: 1,
        donation_date: "2026-05-11",
        expiry_date: "2026-06-21",
        tested_status: "Cleared",
        bag_number: "BAG-5002",
        notes: "Volunteer camp collection"
      },
      {
        donation_id: 3,
        donor_id: 3,
        blood_group: "B+",
        units: 2,
        donation_date: "2026-05-08",
        expiry_date: "2026-06-19",
        tested_status: "Screening",
        bag_number: "BAG-5003",
        notes: "Awaiting final review"
      }
    ],
    requests: [
      {
        request_id: 1,
        customer_id: 1,
        blood_group: "A+",
        units_requested: 2,
        units_approved: 0,
        urgency: "Priority",
        request_status: "Pending",
        request_date: "2026-05-18",
        issued_date: null,
        notes: "Awaiting medical officer approval"
      },
      {
        request_id: 2,
        customer_id: 2,
        blood_group: "O-",
        units_requested: 1,
        units_approved: 1,
        urgency: "Emergency",
        request_status: "Issued",
        request_date: "2026-05-16",
        issued_date: "2026-05-16",
        notes: "Released to trauma team"
      },
      {
        request_id: 3,
        customer_id: 4,
        blood_group: "AB-",
        units_requested: 1,
        units_approved: 0,
        urgency: "Routine",
        request_status: "Pending",
        request_date: "2026-05-21",
        issued_date: null,
        notes: "Follow-up after test confirmation"
      }
    ]
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DEMO_DB_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (_err) {
    // Fall back to fresh seed data if localStorage is corrupted
  }
  const seeded = createSeedDatabase();
  saveDb(seeded);
  return seeded;
}

function saveDb(db) {
  localStorage.setItem(DEMO_DB_KEY, JSON.stringify(db));
}

function nextId(rows, pk) {
  return rows.reduce((max, row) => Math.max(max, Number(row[pk] || 0)), 0) + 1;
}

function sanitizeUser(user) {
  return {
    user_id: user.user_id,
    full_name: user.full_name,
    email: user.email,
    phone: user.phone || null,
    role: user.role || "staff",
    created_at: user.created_at
  };
}

async function hashDemoPassword(password) {
  const input = `lifeflow-demo:${password}`;
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(input);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    const hex = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return `sha256:${hex}`;
  }
  return `demo:${password}`;
}

async function verifyDemoPassword(password, storedHash) {
  if (storedHash === `demo:${password}`) {
    return true;
  }
  const candidate = await hashDemoPassword(password);
  return storedHash === candidate;
}

function validatePhone(phone, required = false) {
  if (phone === undefined || phone === null || phone === "") {
    if (required) {
      throw new Error("Phone number is required.");
    }
    return;
  }
  if (!/^[0-9]{10}$/.test(String(phone).trim())) {
    throw new Error("Phone number must be a valid 10-digit number.");
  }
}

function adjustInventory(db, bloodGroup, unitsChange) {
  const delta = Number(unitsChange || 0);
  if (!delta) {
    return;
  }
  const row = db.inventory.find((item) => item.blood_group === bloodGroup);
  if (!row) {
    throw new Error(`Inventory row for ${bloodGroup} is missing.`);
  }
  const nextUnits = Number(row.units_available || 0) + delta;
  if (nextUnits < 0) {
    throw new Error(`Not enough ${bloodGroup} stock available for this action.`);
  }
  row.units_available = nextUnits;
  row.last_updated = new Date().toISOString().slice(0, 10);
}

function decorateDonation(db, row) {
  const donor = db.donors.find((d) => Number(d.donor_id) === Number(row.donor_id));
  return {
    ...row,
    donor_name: donor ? donor.full_name : "Unknown Donor",
    donor_phone: donor ? donor.phone : ""
  };
}

function decorateRequest(db, row) {
  const customer = db.customers.find((c) => Number(c.customer_id) === Number(row.customer_id));
  return {
    ...row,
    customer_name: customer ? customer.full_name : "Unknown Customer",
    hospital_name: customer ? customer.hospital_name : "",
    customer_phone: customer ? customer.phone : ""
  };
}

function buildSummary(db) {
  const totalUnits = db.inventory.reduce((sum, item) => sum + Number(item.units_available || 0), 0);
  const pendingRequests = db.requests.filter((r) => r.request_status === "Pending").length;
  const lowStock = db.inventory
    .filter((item) => Number(item.units_available) <= Number(item.minimum_threshold))
    .sort((a, b) => Number(a.units_available) - Number(b.units_available));
  const recentDonations = [...db.donations]
    .sort((a, b) => String(b.donation_date).localeCompare(String(a.donation_date)) || b.donation_id - a.donation_id)
    .slice(0, 5)
    .map((d) => decorateDonation(db, d));
  const recentRequests = [...db.requests]
    .sort((a, b) => String(b.request_date).localeCompare(String(a.request_date)) || b.request_id - a.request_id)
    .slice(0, 5)
    .map((r) => decorateRequest(db, r));

  return {
    summary: {
      donorCount: db.donors.length,
      customerCount: db.customers.length,
      staffCount: db.staff.length,
      pendingRequests,
      totalUnits
    },
    lowStock,
    recentDonations,
    recentRequests
  };
}

function buildReports(db) {
  const stockLevels = [...db.inventory]
    .sort((a, b) => BLOOD_GROUPS.indexOf(a.blood_group) - BLOOD_GROUPS.indexOf(b.blood_group))
    .map((item) => {
      const units = Number(item.units_available || 0);
      const min = Number(item.minimum_threshold || 0);
      const stock_state = units <= min ? "Low" : units <= min + 5 ? "Watch" : "Healthy";
      return {
        blood_group: item.blood_group,
        units_available: units,
        minimum_threshold: min,
        storage_location: item.storage_location,
        stock_state
      };
    });

  const requestCounts = new Map();
  for (const r of db.requests) {
    requestCounts.set(r.request_status, (requestCounts.get(r.request_status) || 0) + 1);
  }
  const requestBreakdown = Array.from(requestCounts.entries())
    .map(([label, total]) => ({ label, total }))
    .sort((a, b) => b.total - a.total || a.label.localeCompare(b.label));

  const monthMap = new Map();
  for (const d of db.donations) {
    const key = String(d.donation_date || "").slice(0, 7) || "Unknown";
    monthMap.set(key, (monthMap.get(key) || 0) + Number(d.units || 0));
  }
  const monthlyDonations = Array.from(monthMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-6)
    .map(([month_label, units]) => ({ month_label, units }));

  const topDonors = db.donors
    .map((donor) => {
      const list = db.donations.filter((d) => Number(d.donor_id) === Number(donor.donor_id));
      const total_units = list.reduce((sum, d) => sum + Number(d.units || 0), 0);
      return {
        full_name: donor.full_name,
        blood_group: donor.blood_group,
        donation_count: list.length,
        total_units
      };
    })
    .sort((a, b) => b.total_units - a.total_units || b.donation_count - a.donation_count || a.full_name.localeCompare(b.full_name))
    .slice(0, 5);

  const recentDemand = [...db.customers]
    .sort((a, b) => String(b.request_date).localeCompare(String(a.request_date)) || b.customer_id - a.customer_id)
    .slice(0, 6)
    .map((c) => ({
      full_name: c.full_name,
      hospital_name: c.hospital_name,
      blood_group_needed: c.blood_group_needed,
      units_needed: c.units_needed,
      status: c.status,
      request_date: c.request_date
    }));

  return {
    generatedAt: new Date().toISOString(),
    stockLevels,
    requestBreakdown,
    monthlyDonations,
    topDonors,
    recentDemand
  };
}

function makeDemoToken(user) {
  return `demo-token-${user.user_id}-${Date.now()}`;
}

const SIMPLE_CONFIGS = {
  donors: { pk: "donor_id", required: ["donor_code", "full_name", "blood_group", "phone"], unique: ["donor_code"] },
  customers: { pk: "customer_id", required: ["full_name", "blood_group_needed", "units_needed", "phone", "request_date"], unique: [] },
  staff: { pk: "staff_id", required: ["staff_code", "full_name", "job_title", "phone", "shift_name"], unique: ["staff_code", "email"] },
  inventory: { pk: "inventory_id", required: ["blood_group", "units_available", "minimum_threshold", "storage_location"], unique: ["blood_group"] }
};

export function resetDemoDatabase() {
  const seeded = createSeedDatabase();
  saveDb(seeded);
  return seeded;
}

export async function demoRequest(path, options = {}) {
  const { method = "GET", body = {} } = options;
  const db = loadDb();

  if (path === "/auth/register" && method === "POST") {
    const email = String(body.email || "").trim().toLowerCase();
    if (!body.full_name || !email || !body.password) {
      throw new Error("Missing required fields: full_name, email, password");
    }
    if (body.phone) {
      validatePhone(body.phone);
    }
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      user_id: nextId(db.users, "user_id"),
      full_name: String(body.full_name).trim(),
      email,
      phone: body.phone || null,
      password_hash: await hashDemoPassword(body.password),
      role: body.role || "staff",
      created_at: new Date().toISOString()
    };
    db.users.push(newUser);
    saveDb(db);
    return {
      message: "Registration completed successfully (demo mode).",
      token: makeDemoToken(newUser),
      user: sanitizeUser(newUser)
    };
  }

  if (path === "/auth/login" && method === "POST") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !(await verifyDemoPassword(password, user.password_hash))) {
      throw new Error("Email or password is incorrect.");
    }
    return {
      message: "Login successful (demo mode).",
      token: makeDemoToken(user),
      user: sanitizeUser(user)
    };
  }

  if (path === "/dashboard/summary" && method === "GET") {
    return buildSummary(db);
  }

  if (path === "/reports/overview" && method === "GET") {
    return buildReports(db);
  }

  const match = path.match(/^\/([a-z]+)(?:\/(\d+))?$/);
  if (!match) {
    throw new Error(`Unsupported demo endpoint: ${method} ${path}`);
  }

  const [, resource, idStr] = match;
  const id = idStr ? Number(idStr) : null;

  if (resource === "donations") {
    if (method === "GET") {
      return [...db.donations]
        .sort((a, b) => String(b.donation_date).localeCompare(String(a.donation_date)) || b.donation_id - a.donation_id)
        .map((d) => decorateDonation(db, d));
    }
    if (method === "POST") {
      const units = Number(body.units || 0);
      if (!body.donor_id || !body.blood_group || !units || !body.donation_date || !body.expiry_date || !body.bag_number) {
        throw new Error("Please fill all required donation fields.");
      }
      if (!BLOOD_GROUPS.includes(body.blood_group)) {
        throw new Error("Blood group is invalid.");
      }
      if (db.donations.some((d) => d.bag_number === body.bag_number)) {
        throw new Error("A record with the same bag number already exists.");
      }
      adjustInventory(db, body.blood_group, units);
      const row = {
        ...body,
        donation_id: nextId(db.donations, "donation_id"),
        donor_id: Number(body.donor_id),
        units,
        tested_status: body.tested_status || "Screening"
      };
      db.donations.push(row);
      saveDb(db);
      return decorateDonation(db, row);
    }
    if (method === "PUT" && id) {
      const idx = db.donations.findIndex((d) => Number(d.donation_id) === id);
      if (idx === -1) throw new Error("Donation was not found.");
      const prev = db.donations[idx];
      const merged = { ...prev, ...body, donor_id: Number(body.donor_id ?? prev.donor_id), units: Number(body.units ?? prev.units) };
      if (!BLOOD_GROUPS.includes(merged.blood_group)) throw new Error("Blood group is invalid.");
      adjustInventory(db, prev.blood_group, -Number(prev.units));
      adjustInventory(db, merged.blood_group, Number(merged.units));
      db.donations[idx] = merged;
      saveDb(db);
      return decorateDonation(db, merged);
    }
    if (method === "DELETE" && id) {
      const idx = db.donations.findIndex((d) => Number(d.donation_id) === id);
      if (idx === -1) throw new Error("Donation was not found.");
      const prev = db.donations[idx];
      adjustInventory(db, prev.blood_group, -Number(prev.units));
      db.donations.splice(idx, 1);
      saveDb(db);
      return { message: "Donation deleted successfully." };
    }
  }

  if (resource === "requests") {
    if (method === "GET") {
      return [...db.requests]
        .sort((a, b) => String(b.request_date).localeCompare(String(a.request_date)) || b.request_id - a.request_id)
        .map((r) => decorateRequest(db, r));
    }
    if (method === "POST") {
      const reqUnits = Number(body.units_requested || 0);
      const appUnits = Number(body.units_approved || 0);
      if (!body.customer_id || !body.blood_group || !reqUnits || !body.urgency || !body.request_status || !body.request_date) {
        throw new Error("Please fill all required request fields.");
      }
      if (!BLOOD_GROUPS.includes(body.blood_group)) throw new Error("Blood group is invalid.");
      if (appUnits > reqUnits) throw new Error("Approved units cannot be greater than requested units.");
      if (APPROVAL_STATUSES.has(body.request_status) && appUnits > 0) {
        adjustInventory(db, body.blood_group, -appUnits);
      }
      const row = {
        ...body,
        request_id: nextId(db.requests, "request_id"),
        customer_id: Number(body.customer_id),
        units_requested: reqUnits,
        units_approved: appUnits
      };
      db.requests.push(row);
      saveDb(db);
      return decorateRequest(db, row);
    }
    if (method === "PUT" && id) {
      const idx = db.requests.findIndex((r) => Number(r.request_id) === id);
      if (idx === -1) throw new Error("Request was not found.");
      const prev = db.requests[idx];
      const merged = {
        ...prev,
        ...body,
        customer_id: Number(body.customer_id ?? prev.customer_id),
        units_requested: Number(body.units_requested ?? prev.units_requested),
        units_approved: Number(body.units_approved ?? prev.units_approved)
      };
      if (!BLOOD_GROUPS.includes(merged.blood_group)) throw new Error("Blood group is invalid.");
      if (merged.units_approved > merged.units_requested) {
        throw new Error("Approved units cannot be greater than requested units.");
      }
      if (APPROVAL_STATUSES.has(prev.request_status) && Number(prev.units_approved) > 0) {
        adjustInventory(db, prev.blood_group, Number(prev.units_approved));
      }
      if (APPROVAL_STATUSES.has(merged.request_status) && Number(merged.units_approved) > 0) {
        adjustInventory(db, merged.blood_group, -Number(merged.units_approved));
      }
      db.requests[idx] = merged;
      saveDb(db);
      return decorateRequest(db, merged);
    }
    if (method === "DELETE" && id) {
      const idx = db.requests.findIndex((r) => Number(r.request_id) === id);
      if (idx === -1) throw new Error("Request was not found.");
      const prev = db.requests[idx];
      if (APPROVAL_STATUSES.has(prev.request_status) && Number(prev.units_approved) > 0) {
        adjustInventory(db, prev.blood_group, Number(prev.units_approved));
      }
      db.requests.splice(idx, 1);
      saveDb(db);
      return { message: "Request deleted successfully." };
    }
  }

  const cfg = SIMPLE_CONFIGS[resource];
  if (cfg) {
    const list = db[resource];
    if (method === "GET") {
      if (resource === "inventory") {
        return [...list].sort((a, b) => BLOOD_GROUPS.indexOf(a.blood_group) - BLOOD_GROUPS.indexOf(b.blood_group));
      }
      return [...list].sort((a, b) => Number(b[cfg.pk]) - Number(a[cfg.pk]));
    }
    if (method === "POST") {
      for (const f of cfg.required) {
        if (body[f] === undefined || body[f] === null || body[f] === "") {
          throw new Error(`Missing required field: ${f}`);
        }
      }
      if (body.phone !== undefined) validatePhone(body.phone, cfg.required.includes("phone"));
      if (body.blood_group && !BLOOD_GROUPS.includes(body.blood_group)) throw new Error("Blood group is invalid.");
      if (body.blood_group_needed && !BLOOD_GROUPS.includes(body.blood_group_needed)) throw new Error("Blood group is invalid.");
      for (const u of cfg.unique) {
        if (body[u] && list.some((row) => String(row[u]).toLowerCase() === String(body[u]).toLowerCase())) {
          throw new Error(`A record with the same ${u} already exists.`);
        }
      }
      const row = { ...body, [cfg.pk]: nextId(list, cfg.pk) };
      if (resource === "inventory") row.last_updated = new Date().toISOString().slice(0, 10);
      list.push(row);
      saveDb(db);
      return row;
    }
    if (method === "PUT" && id) {
      const idx = list.findIndex((row) => Number(row[cfg.pk]) === id);
      if (idx === -1) throw new Error("Record was not found.");
      const merged = { ...list[idx], ...body };
      if (merged.phone !== undefined) validatePhone(merged.phone, cfg.required.includes("phone"));
      if (merged.blood_group && !BLOOD_GROUPS.includes(merged.blood_group)) throw new Error("Blood group is invalid.");
      if (merged.blood_group_needed && !BLOOD_GROUPS.includes(merged.blood_group_needed)) throw new Error("Blood group is invalid.");
      if (resource === "inventory") merged.last_updated = new Date().toISOString().slice(0, 10);
      list[idx] = merged;
      saveDb(db);
      return merged;
    }
    if (method === "DELETE" && id) {
      if (resource === "inventory") {
        throw new Error("Inventory rows cannot be deleted. Update the stock values instead.");
      }
      const idx = list.findIndex((row) => Number(row[cfg.pk]) === id);
      if (idx === -1) throw new Error("Record was not found.");
      if (resource === "donors" && db.donations.some((d) => Number(d.donor_id) === id)) {
        throw new Error("This donor is linked to donation records and cannot be deleted.");
      }
      if (resource === "customers" && db.requests.some((r) => Number(r.customer_id) === id)) {
        throw new Error("This customer is linked to blood requests and cannot be deleted.");
      }
      list.splice(idx, 1);
      saveDb(db);
      return { message: "Deleted successfully." };
    }
  }

  throw new Error(`Unsupported demo endpoint: ${method} ${path}`);
}
