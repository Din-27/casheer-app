import { openDB } from 'idb'

export default async function indexedDBConnection() {
    const db = await openDB("store", 2, {
        upgrade(db) {
            if (!db.objectStoreNames.contains("products")) {
                db.createObjectStore("products", { keyPath: "id", autoIncrement: true });
            }
            if (!db.objectStoreNames.contains("attendances")) {
                db.createObjectStore("attendances", { keyPath: "id" });
            }
            if (!db.objectStoreNames.contains("shifts")) {
                db.createObjectStore("shifts", { keyPath: "id" });
            }
            if (!db.objectStoreNames.contains("cash_movements")) {
                db.createObjectStore("cash_movements", { keyPath: "id" });
            }
            if (!db.objectStoreNames.contains("audit_logs")) {
                db.createObjectStore("audit_logs", { keyPath: "id" });
            }
        },
    });

    return db
}