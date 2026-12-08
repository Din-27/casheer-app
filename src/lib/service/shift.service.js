import indexedDBConnection from "../config/indexedDB";

export const DUMMY_AUTH_USERS = [
  { id: "admin-1", name: "Admin Herdiyana", email: "admin@casheer.app", role: "ADMIN", pin: "1111" },
  { id: "sup-1", name: "Supervisor Budi", email: "supervisor@casheer.app", role: "SUPERVISOR", pin: "2222" },
  { id: "kasir-1", name: "Kasir Siti", email: "kasir@casheer.app", role: "KASIR", pin: "1234" },
];

export const verifyDummyPin = (pin, allowedRoles = ["ADMIN", "SUPERVISOR", "KASIR"]) => {
  return DUMMY_AUTH_USERS.find((u) => u.pin === pin && allowedRoles.includes(u.role)) || null;
};

const uid = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const getActiveAttendance = async (userId = "kasir-1") => {
  const db = await indexedDBConnection();
  const all = await db.getAll("attendances");
  return all.find((a) => a.userId === userId && !a.clockOut) || null;
};

export const clockIn = async (userId = "kasir-1", coords = {}) => {
  const existing = await getActiveAttendance(userId);
  if (existing) throw new Error("Anda sudah clock-in dan belum clock-out");

  const db = await indexedDBConnection();
  const record = {
    id: uid(),
    userId,
    clockIn: new Date().toISOString(),
    clockOut: null,
    latitude: coords.latitude ?? null,
    longitude: coords.longitude ?? null,
  };
  await db.add("attendances", record);
  return record;
};

export const clockOut = async (userId = "kasir-1", coords = {}) => {
  const existing = await getActiveAttendance(userId);
  if (!existing) throw new Error("Tidak ada sesi clock-in aktif");

  const db = await indexedDBConnection();
  const updated = {
    ...existing,
    clockOut: new Date().toISOString(),
    clockOutLat: coords.latitude ?? null,
    clockOutLng: coords.longitude ?? null,
  };
  await db.put("attendances", updated);
  return updated;
};

export const getActiveShift = async (userId = "kasir-1") => {
  const db = await indexedDBConnection();
  const all = await db.getAll("shifts");
  return all.find((s) => s.userId === userId && s.status === "OPEN") || null;
};

export const openShift = async ({ userId = "kasir-1", terminalId = "POS-01", startingCash = 0 }) => {
  const existing = await getActiveShift(userId);
  if (existing) throw new Error("Masih ada shift aktif yang belum ditutup");

  const db = await indexedDBConnection();
  const shift = {
    id: uid(),
    userId,
    terminalId,
    openedAt: new Date().toISOString(),
    closedAt: null,
    startingCash: Number(startingCash),
    expectedCash: null,
    actualCash: null,
    discrepancy: null,
    status: "OPEN",
  };
  await db.add("shifts", shift);
  return shift;
};

export const getCashMovementsByShift = async (shiftId) => {
  const db = await indexedDBConnection();
  const all = await db.getAll("cash_movements");
  return all.filter((m) => m.shiftId === shiftId);
};

export const addCashMovement = async ({ shiftId, type, amount, reason }) => {
  const db = await indexedDBConnection();
  const movement = {
    id: uid(),
    shiftId,
    type,
    amount: Number(amount),
    reason,
    createdAt: new Date().toISOString(),
  };
  await db.add("cash_movements", movement);
  return movement;
};

export const closeShiftBlind = async ({ shiftId, actualCash, totalCashSales = 0 }) => {
  const db = await indexedDBConnection();
  const shift = await db.get("shifts", shiftId);
  if (!shift || shift.status === "CLOSED") throw new Error("Shift tidak ditemukan atau sudah ditutup");

  const movements = await getCashMovementsByShift(shiftId);
  const cashIn = movements.filter((m) => m.type === "IN").reduce((s, m) => s + Number(m.amount), 0);
  const cashOut = movements.filter((m) => m.type === "OUT").reduce((s, m) => s + Number(m.amount), 0);

  const expectedCash = Number(shift.startingCash) + Number(totalCashSales) + cashIn - cashOut;
  const discrepancy = Number(actualCash) - expectedCash;

  const closed = {
    ...shift,
    closedAt: new Date().toISOString(),
    expectedCash,
    actualCash: Number(actualCash),
    discrepancy,
    status: "CLOSED",
  };
  await db.put("shifts", closed);
  return closed;
};

export const getAttendances = async () => {
  const db = await indexedDBConnection();
  const all = await db.getAll("attendances");
  return all.sort((a, b) => new Date(b.clockIn) - new Date(a.clockIn));
};

export const getAuditLogs = async () => {
  const db = await indexedDBConnection();
  const all = await db.getAll("audit_logs");
  return all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const logAudit = async ({ userId = "kasir-1", approvedBy = "Supervisor", actionType, referenceId, metadata = {} }) => {
  const db = await indexedDBConnection();
  const log = {
    id: uid(),
    userId,
    approvedBy,
    actionType,
    referenceId,
    metadata,
    createdAt: new Date().toISOString(),
  };
  await db.add("audit_logs", log);
  return log;
};
