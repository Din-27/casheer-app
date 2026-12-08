import { priceFormat } from "./moneyFormat";

const ESC = 0x1b;
const GS = 0x1d;

export function buildEscPosReceipt({ receiptNo, receiptDate, cart = [], total, cash, change }) {
  const encoder = new TextEncoder();
  const lines = [
    "\x1B\x40", // Initialize printer
    "\x1B\x61\x01", // Center align
    "CASHEER APP\n",
    "CABANG KONOHA SELATAN\n",
    "--------------------------------\n",
    "\x1B\x61\x00", // Left align
    `No   : ${receiptNo || "-"}\n`,
    `Tgl  : ${receiptDate || "-"}\n`,
    "--------------------------------\n",
  ];

  cart.forEach((item) => {
    const subtotal = priceFormat(item.qty * item.price);
    lines.push(`${item.name}\n`);
    lines.push(`  ${item.qty} x ${priceFormat(item.price)} = ${subtotal}\n`);
  });

  lines.push("--------------------------------\n");
  lines.push(`TOTAL   : ${priceFormat(total)}\n`);
  lines.push(`BAYAR   : ${priceFormat(cash)}\n`);
  lines.push(`KEMBALI : ${priceFormat(change)}\n`);
  lines.push("--------------------------------\n");
  lines.push("\x1B\x61\x01Terima Kasih!\n\n\n");
  lines.push(String.fromCharCode(GS, 0x56, 0x00)); // Cut paper

  return encoder.encode(lines.join(""));
}

export async function printViaUSB(bytes) {
  if (!navigator.usb) throw new Error("Browser tidak mendukung WebUSB (gunakan Chrome/Edge HTTPS/localhost)");
  const device = await navigator.usb.requestDevice({ filters: [] });
  await device.open();
  if (device.configuration === null) await device.selectConfiguration(1);
  const iface = device.configuration.interfaces[0];
  await device.claimInterface(iface.interfaceNumber);
  const endpoint = iface.alternate.endpoints.find((e) => e.direction === "out");
  if (!endpoint) throw new Error("Endpoint USB printer tidak ditemukan");
  await device.transferOut(endpoint.endpointNumber, bytes);
  await device.close();
}

export async function printViaBluetooth(bytes) {
  if (!navigator.bluetooth) throw new Error("Browser tidak mendukung Web Bluetooth");
  const device = await navigator.bluetooth.requestDevice({
    acceptAllDevices: true,
    optionalServices: ["000018f0-0000-1000-8000-00805f9b34fb"],
  });
  const server = await device.gatt.connect();
  const service = await server.getPrimaryService("000018f0-0000-1000-8000-00805f9b34fb");
  const characteristic = await service.getCharacteristic("00002af1-0000-1000-8000-00805f9b34fb");
  const chunkSize = 20;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    await characteristic.writeValue(bytes.slice(i, i + chunkSize));
  }
}

export async function printViaWifi(bytes, endpointUrl) {
  const url = endpointUrl || localStorage.getItem("thermal_wifi_url") || "http://localhost:9100/print";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: bytes,
  });
  if (!res.ok) throw new Error(`Gagal mengirim ke printer WiFi (${res.status})`);
}
