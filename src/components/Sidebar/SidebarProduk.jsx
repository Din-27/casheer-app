import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setImagePreview, setSideProduct } from "../../redux/slice/productSlice";
import Input from "../Input/Input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { X, Upload, Trash2, Save } from "lucide-react";

export default function SidebarProduk({ product }) {
    const dispatch = useDispatch()
    const { imagePreview, productAction } = useSelector((state) => state.product)
    const [selectedFile, setSelectedFile] = useState()

    const handlerVisibleSideProduct = () => {
        dispatch(setSideProduct({ sideProduct: false }))
    }

    // create a preview as a side effect, whenever selected file is changed
    useEffect(() => {
        if (!(selectedFile instanceof File)) {
            dispatch(setImagePreview({
                imagePreview: product.image
            }));
            return
        }

        const objectUrl = URL.createObjectURL(selectedFile)
        dispatch(setImagePreview({
            imagePreview: objectUrl
        }));
        // free memory when ever this component is unmounted
        return () => URL.revokeObjectURL(objectUrl)
    }, [selectedFile])

    const onSelectFile = (e) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFile(undefined)
            return
        }

        // I've kept this example simple by using the first image instead of multiple
        setSelectedFile(e.target.files[0])
    }

    return (
        <Dialog onOpenChange={handlerVisibleSideProduct}>
            <DialogContent className="flex flex-col max-h-[90vh]">
                <DialogHeader className="flex-row items-center justify-between space-y-0">
                    <div>
                        <DialogTitle>
                            {productAction === 'Add' ? 'Tambah Produk' : 'Edit Produk'}
                        </DialogTitle>
                        <DialogDescription className="mt-1">
                            Lengkapi detail produk di bawah ini.
                        </DialogDescription>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handlerVisibleSideProduct}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    <label
                        htmlFor="dropzone-file"
                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-border border-dashed rounded-xl cursor-pointer bg-muted/50 hover:bg-muted transition-colors"
                    >
                        {imagePreview ? (
                            <img className="w-36 h-36 object-contain rounded-lg" src={imagePreview} alt="preview" />
                        ) : (
                            <div className="flex flex-col items-center justify-center text-muted-foreground">
                                <Upload className="w-8 h-8 mb-2" />
                                <span className="text-sm font-medium">Upload gambar produk</span>
                            </div>
                        )}
                        <input id="dropzone-file" type="file" onChange={onSelectFile} className="hidden" />
                    </label>
                    {Object.keys(product).map((x, y) => {
                        if (x !== 'id' && x !== 'image')
                            return <Input key={y} type="text" placeholder={x} labelName={x} value={product[x]} />
                    })}
                </div>

                <DialogFooter>
                    {productAction !== 'Add' && (
                        <Button type="button" variant="destructive">
                            <Trash2 className="w-4 h-4" />
                            Delete
                        </Button>
                    )}
                    <Button type="button" variant="outline" onClick={handlerVisibleSideProduct}>
                        Batal
                    </Button>
                    <Button type="button">
                        <Save className="w-4 h-4" />
                        {productAction}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
