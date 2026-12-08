import { useEffect, useState } from "react";
import { LogIn, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { clockIn, clockOut, getActiveAttendance } from "../../lib/service/shift.service";

export default function AttendanceWidget() {
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getActiveAttendance().then(setActive).catch(() => {});
  }, []);

  const handleToggle = () => {
    setLoading(true);
    const run = async (coords = {}) => {
      try {
        if (active) {
          await clockOut("kasir-1", coords);
          setActive(null);
        } else {
          const rec = await clockIn("kasir-1", coords);
          setActive(rec);
        }
      } finally {
        setLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => run({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => run({})
      );
    } else {
      run({});
    }
  };

  return (
    <Button
      type="button"
      size="sm"
      disabled={loading}
      variant={active ? "destructive" : "outline"}
      onClick={handleToggle}
      className="gap-1.5"
    >
      {active ? <LogOut className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
      {active ? "Clock Out" : "Clock In"}
    </Button>
  );
}
