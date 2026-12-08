import { useEffect, useState } from "react";
import { useProduct } from "../../lib/hook/useProduct";
import { Database, Check } from "lucide-react";

export default function Kasir() {
    const [preview, setPreview] = useState("");
    const [selectedFile, setSelectedFile] = useState("");
    const [sampleLoaded, setSampleLoaded] = useState(false);
    const [shiftEnabled, setShiftEnabled] = useState(localStorage.getItem("feature_shift_enabled") !== "false");
    const { startWithProductData, loadProducts } = useProduct();

    const toggleShiftFeature = () => {
        const next = !shiftEnabled;
        setShiftEnabled(next);
        localStorage.setItem("feature_shift_enabled", String(next));
        window.dispatchEvent(new Event("shift-feature-toggle"));
    };

    const handleLoadSample = async () => {
        await startWithProductData();
        await loadProducts();
        setSampleLoaded(true);
        setTimeout(() => setSampleLoaded(false), 3000);
    };

    // create a preview as a side effect, whenever selected file is changed
    useEffect(() => {
        if (selectedFile) {
            const objectUrl = URL.createObjectURL(selectedFile);
            setPreview(objectUrl);
            // free memory when ever this component is unmounted
            return () => URL.revokeObjectURL(objectUrl);
        }
    }, [selectedFile]);

    const onSelectFile = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    return (
        <div className="w-full max-w-md space-y-5">
            <label
                htmlFor="dropzone-file"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-border border-dashed rounded-xl cursor-pointer bg-muted/40 hover:bg-muted/70 transition-colors"
            >
                {preview && (
                    <img className="w-44 h-44 m-auto" src={preview} alt="image" />
                )}
                <input
                    id="dropzone-file"
                    type="file"
                    onChange={onSelectFile}
                    className="hidden"
                />
                <h3 className="font-bold text-gray-500">Ganti Gambar Logo</h3>
            </label>
            <div>
                <label htmlFor='header' className={`block text-lg font-bold`}>{'Header'}</label>
                <input id='header' type="text" placeholder="Cafe John" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <button
                type="button"
                className="h-10 rounded-lg text-sm font-medium w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                Simpan Perubahan
            </button>
            <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium">Fitur Shift & Absensi</p>
                    <p className="text-xs text-muted-foreground">Aktifkan atau nonaktifkan menu Shift di sidebar.</p>
                </div>
                <button
                    type="button"
                    onClick={toggleShiftFeature}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        shiftEnabled ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                >
                    {shiftEnabled ? "Aktif" : "Nonaktif"}
                </button>
            </div>
            <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Butuh data contoh untuk mencoba aplikasi?</p>
                <button
                    type="button"
                    onClick={handleLoadSample}
                    className="flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-medium w-full border border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                    {sampleLoaded ? <Check className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                    {sampleLoaded ? "Data Sample Berhasil Dimuat!" : "Muat Data Sample (Demo)"}
                </button>
            </div>
        </div>
    );
}
