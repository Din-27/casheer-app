import { useSelector } from 'react-redux';
import { useModalReceipt } from '../../lib/hook/useModalReceipt';
import { priceFormat } from '../../lib/utils/moneyFormat';
import { useState } from 'react';
import { Bluetooth, Printer, Usb, Wifi } from 'lucide-react';
import { buildEscPosReceipt, printViaBluetooth, printViaUSB, printViaWifi } from '../../lib/utils/thermalPrinter';
import { useCash } from '../../lib/hook/useCash';

export default function Receipt() {
    const { getTotalPrice } = useCash();
    const { cash, change } = useSelector((state) => state.cash);
    const { cart } = useSelector((state) => state.cart);
    const { receiptDate, receiptNo } = useSelector((state) => state.modal);
    const { closeModalReceipt, printReceipt } = useModalReceipt();
    const [printStatus, setPrintStatus] = useState("");

    const handleThermalPrint = async (mode) => {
        try {
            setPrintStatus("");
            const bytes = buildEscPosReceipt({
                receiptNo,
                receiptDate,
                cart,
                total: getTotalPrice(),
                cash,
                change,
            });
            if (mode === "usb") await printViaUSB(bytes);
            if (mode === "bluetooth") await printViaBluetooth(bytes);
            if (mode === "wifi") {
                const url = window.prompt("Masukkan URL/IP Print Server WiFi:", localStorage.getItem("thermal_wifi_url") || "http://192.168.1.100:9100/print");
                if (!url) return;
                localStorage.setItem("thermal_wifi_url", url);
                await printViaWifi(bytes, url);
            }
            setPrintStatus("Berhasil dikirim ke printer thermal!");
        } catch (err) {
            setPrintStatus(err.message || "Gagal terhubung ke printer thermal");
        }
    };

    return (
        <div
            onClick={closeModalReceipt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-xl border border-border bg-card text-card-foreground shadow-xl overflow-hidden"
            >
                <div id="receipt-content" className="text-left w-full text-sm p-6 overflow-auto">
                    <div className="text-center">
                        <img src='/img/logo.png' alt="Casheer App" className="mb-3 w-12 h-12 inline-block object-contain" />
                        <h2 className="text-xl font-semibold">TAILWIND POS</h2>
                        <p>CABANG KONOHA SELATAN</p>
                    </div>
                    <div className="flex mt-4 text-xs">
                        <div className="flex-grow">No: <span>{receiptNo}</span></div>
                        <div>{receiptDate}</div>
                    </div>
                    <hr className="my-2" />
                    <div>
                        <table className="w-full text-xs">
                            <thead>
                                <tr>
                                    <th className="py-1 w-1/12 text-center">#</th>
                                    <th className="py-1 text-left">Item</th>
                                    <th className="py-1 w-2/12 text-center">Qty</th>
                                    <th className="py-1 w-3/12 text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart?.map((x, y) =>
                                    <tr key={y}>
                                        <td className="py-2 text-center">{y + 1}</td>
                                        <td className="py-2 text-left">
                                            <span>{x.name}</span>
                                            <br />
                                            <small>{priceFormat(x.price)}</small>
                                        </td>
                                        <td className="py-2 text-center">{x.qty}</td>
                                        <td className="py-2 text-right">{priceFormat(x.qty * x.price)}</td>
                                    </tr>)}
                            </tbody>
                        </table>
                    </div>
                    <hr className="my-2" />
                    <div>
                        <div className="flex font-semibold">
                            <div className="flex-grow">TOTAL</div>
                            <div>{priceFormat(getTotalPrice())}</div>
                        </div>
                        <div className="flex text-xs font-semibold">
                            <div className="flex-grow">PAY AMOUNT</div>
                            <div>{priceFormat(cash)}</div>
                        </div>
                        <hr className="my-2" />
                        <div className="flex text-xs font-semibold">
                            <div className="flex-grow">CHANGE</div>
                            <div>{priceFormat(change)}</div>
                        </div>
                    </div>
                </div>
                <div className="p-4 border-t border-border bg-muted/40 w-full space-y-2">
                    {printStatus && (
                        <p className="text-xs text-center text-muted-foreground">{printStatus}</p>
                    )}
                    <button
                        type="button"
                        onClick={printReceipt}
                        className="inline-flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-medium w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <Printer className="h-4 w-4" />
                        Print Invoice
                    </button>
                    <div className="grid grid-cols-3 gap-2">
                        <button
                            type="button"
                            onClick={() => handleThermalPrint("usb")}
                            className="inline-flex items-center justify-center gap-1 h-9 rounded-lg border border-input bg-card text-xs font-medium text-foreground hover:bg-accent transition-colors"
                        >
                            <Usb className="h-3.5 w-3.5" />
                            USB
                        </button>
                        <button
                            type="button"
                            onClick={() => handleThermalPrint("bluetooth")}
                            className="inline-flex items-center justify-center gap-1 h-9 rounded-lg border border-input bg-card text-xs font-medium text-foreground hover:bg-accent transition-colors"
                        >
                            <Bluetooth className="h-3.5 w-3.5" />
                            Bluetooth
                        </button>
                        <button
                            type="button"
                            onClick={() => handleThermalPrint("wifi")}
                            className="inline-flex items-center justify-center gap-1 h-9 rounded-lg border border-input bg-card text-xs font-medium text-foreground hover:bg-accent transition-colors"
                        >
                            <Wifi className="h-3.5 w-3.5" />
                            WiFi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
