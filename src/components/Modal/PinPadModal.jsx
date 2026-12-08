import { useState } from "react";
import { Delete, Lock, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";

export default function PinPadModal({ open = true, title = "Masukkan PIN", onSubmit, onClose }) {
  const [pin, setPin] = useState("");

  const appendDigit = (digit) => {
    if (pin.length < 6) setPin((prev) => prev + digit);
  };

  const handleConfirm = () => {
    if (pin.length >= 4) {
      onSubmit?.(pin);
      setPin("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose?.()}>
      <DialogContent className="max-w-xs p-6">
        <div className="flex flex-col items-center text-center mb-4">
          <div className="h-11 w-11 rounded-full bg-accent text-accent-foreground flex items-center justify-center mb-2">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <div className="flex gap-2 mt-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-full border ${
                  i < pin.length ? "bg-primary border-primary" : "border-border"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <Button
              key={num}
              type="button"
              variant="secondary"
              onClick={() => appendDigit(String(num))}
              className="h-12 text-lg font-semibold"
            >
              {num}
            </Button>
          ))}
          <Button type="button" variant="outline" onClick={onClose} className="h-12 text-xs">
            Batal
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => appendDigit("0")}
            className="h-12 text-lg font-semibold"
          >
            0
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setPin((p) => p.slice(0, -1))}
            className="h-12"
          >
            <Delete className="h-5 w-5" />
          </Button>
        </div>

        <Button
          type="button"
          disabled={pin.length < 4}
          onClick={handleConfirm}
          className="mt-4 w-full h-10"
        >
          <ShieldCheck className="h-4 w-4" />
          Konfirmasi
        </Button>
      </DialogContent>
    </Dialog>
  );
}
