import { useProduct } from "../../lib/hook/useProduct"
import { Dialog, DialogContent } from "../ui/dialog"
import { Button } from "../ui/button"
import { Database, FolderOpen } from "lucide-react"

export default function SampleData() {
    const { startWithProductData, startBlank, loadProducts } = useProduct()

    const startProductSample = async () => {
        await startWithProductData()
        await loadProducts()
        startBlank()
    }

    return (
        <Dialog onOpenChange={startBlank}>
            <DialogContent className="max-w-md p-6">
                <div className="text-center mb-6">
                    <img src="/img/logo.png" alt="Logo" className="w-16 h-16 mx-auto mb-3 object-contain" />
                    <h3 className="text-xl font-semibold text-foreground">Mulai dengan Data Demo?</h3>
                    <p className="text-sm text-muted-foreground mt-1">Pilih untuk memuat produk contoh atau mulai dari kosong.</p>
                </div>
                <div className="space-y-3">
                    <Button
                        type="button"
                        onClick={startProductSample}
                        className="w-full justify-start h-11"
                    >
                        <Database className="h-5 w-5 shrink-0" />
                        LOAD SAMPLE DATA (DEMO)
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={startBlank}
                        className="w-full justify-start h-11"
                    >
                        <FolderOpen className="h-5 w-5 shrink-0" />
                        LEAVE IT EMPTY
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
