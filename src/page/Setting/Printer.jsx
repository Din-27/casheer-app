import { useState } from "react";
import { Bluetooth, Printer as PrinterIcon, Usb, Wifi, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { buildEscPosReceipt, printViaBluetooth, printViaUSB, printViaWifi } from "../../lib/utils/thermalPrinter";

export default function PrinterSetting() {
  const [mode, setMode] = useState(localStorage.getItem("thermal_printer_mode") || "usb");
  const [wifiUrl, setWifiUrl] = useState(localStorage.getItem("thermal_wifi_url") || "http://192.168.1.100:9100/print");
  const [status, setStatus] = useState("");

  const handleSave = () => {
    localStorage.setItem("thermal_printer_mode", mode);
    localStorage.setItem("thermal_wifi_url", wifiUrl);
    setStatus("Pengaturan printer berhasil disimpan.");
  };

  const handleTestPrint = async () => {
    try {
      setStatus("Menghubungkan ke printer...");
      const bytes = buildEscPosReceipt({
        receiptNo: "TEST-001",
        receiptDate: new Date().toLocaleString("id-ID"),
        cart: [{ name: "Test Print Item", qty: 1, price: 10000 }],
        total: 10000,
        cash: 10000,
        change: 0,
      });
      if (mode === "usb") await printViaUSB(bytes);
      if (mode === "bluetooth") await printViaBluetooth(bytes);
      if (mode === "wifi") await printViaWifi(bytes, wifiUrl);
      setStatus("Test print berhasil dikirim!");
    } catch (err) {
      setStatus(err.message || "Gagal terhubung ke printer.");
    }
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-base">Koneksi Printer Thermal (ESC/POS)</CardTitle>
        <CardDescription>Pilih metode koneksi printer untuk mencetak struk kasir.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "usb", label: "USB", icon: Usb },
            { id: "bluetooth", label: "Bluetooth", icon: Bluetooth },
            { id: "wifi", label: "WiFi", icon: Wifi },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                onClick={() => setMode(item.id)}
                className="w-full"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </div>

        {mode === "wifi" && (
          <div>
            <label className="block mb-1.5 text-sm font-medium">URL / IP Print Server WiFi</label>
            <Input
              type="text"
              value={wifiUrl}
              onChange={(e) => setWifiUrl(e.target.value)}
              placeholder="http://192.168.1.100:9100/print"
            />
          </div>
        )}

        {status && (
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            {status}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Button type="button" onClick={handleSave} className="flex-1">
            Simpan Pengaturan
          </Button>
          <Button type="button" variant="outline" onClick={handleTestPrint} className="flex-1">
            <PrinterIcon className="h-4 w-4" />
            Test Print
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
