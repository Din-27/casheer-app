import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, LockKeyhole, Play, Square } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import AttendanceWidget from "../../components/Attendance/AttendanceWidget";
import PinPadModal from "../../components/Modal/PinPadModal";
import {
  addCashMovement,
  closeShiftBlind,
  getActiveShift,
  getAttendances,
  getAuditLogs,
  getCashMovementsByShift,
  logAudit,
  openShift,
} from "../../lib/service/shift.service";
import { priceFormat } from "../../lib/utils/moneyFormat";

export default function ShiftManagement() {
  const [shift, setShift] = useState(null);
  const [movements, setMovements] = useState([]);
  const [startingCash, setStartingCash] = useState("500000");
  const [actualCash, setActualCash] = useState("");
  const [movType, setMovType] = useState("IN");
  const [movAmount, setMovAmount] = useState("");
  const [movReason, setMovReason] = useState("");
  const [closedResult, setClosedResult] = useState(null);
  const [showPinModal, setShowPinModal] = useState(false);
  const [attendances, setAttendances] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  const loadShiftState = async () => {
    const [active, attList, logs] = await Promise.all([
      getActiveShift(),
      getAttendances(),
      getAuditLogs(),
    ]);
    setShift(active);
    setAttendances(attList);
    setAuditLogs(logs);
    if (active) {
      const list = await getCashMovementsByShift(active.id);
      setMovements(list);
    } else {
      setMovements([]);
    }
  };

  useEffect(() => {
    loadShiftState();
  }, []);

  const handleOpenShift = async (e) => {
    e.preventDefault();
    setClosedResult(null);
    await openShift({ startingCash: Number(startingCash || 0) });
    await loadShiftState();
  };

  const handleAddMovement = async (e) => {
    e.preventDefault();
    if (!shift || !movAmount || !movReason) return;
    await addCashMovement({
      shiftId: shift.id,
      type: movType,
      amount: Number(movAmount),
      reason: movReason,
    });
    setMovAmount("");
    setMovReason("");
    await loadShiftState();
  };

  const handleBlindClose = async (e) => {
    e.preventDefault();
    if (!shift || actualCash === "") return;
    const res = await closeShiftBlind({ shiftId: shift.id, actualCash: Number(actualCash) });
    setClosedResult(res);
    setActualCash("");
    await loadShiftState();
  };

  return (
    <Layout>
      <div className="bg-background min-h-full w-full px-4 sm:px-6 py-5">
        <h1 className="text-2xl sm:text-3xl font-bold border-b border-border pb-4 mb-5 text-foreground">
          Shift & Absensi
        </h1>
        <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge variant={shift ? "default" : "secondary"}>
            {shift ? "SHIFT OPEN" : "SHIFT CLOSED"}
          </Badge>
          {shift && (
            <span className="text-xs text-muted-foreground">
              Modal Awal: {priceFormat(shift.startingCash)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <AttendanceWidget />
          <Button type="button" size="sm" variant="outline" onClick={() => setShowPinModal(true)}>
            <LockKeyhole className="h-4 w-4" />
            PIN Supervisor
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-5">
      {!shift ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Buka Shift Kasir</CardTitle>
            <CardDescription>Masukkan modal awal laci kas sebelum memulai transaksi.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleOpenShift} className="space-y-4">
              <div>
                <label className="block mb-1.5 text-sm font-medium">Modal Awal (Rp)</label>
                <Input
                  type="number"
                  min="0"
                  value={startingCash}
                  onChange={(e) => setStartingCash(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full sm:w-auto">
                <Play className="h-4 w-4" />
                Buka Shift
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Kas Masuk / Keluar (Cash Movement)</CardTitle>
              <CardDescription>Catat transaksi kas operasional selama shift berjalan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleAddMovement} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <select
                  value={movType}
                  onChange={(e) => setMovType(e.target.value)}
                  className="h-9 rounded-md border border-input bg-card px-3 text-sm"
                >
                  <option value="IN">Kas Masuk (IN)</option>
                  <option value="OUT">Kas Keluar (OUT)</option>
                </select>
                <Input
                  type="number"
                  min="1"
                  placeholder="Nominal"
                  value={movAmount}
                  onChange={(e) => setMovAmount(e.target.value)}
                  required
                />
                <Input
                  type="text"
                  placeholder="Alasan (mis: Beli es)"
                  value={movReason}
                  onChange={(e) => setMovReason(e.target.value)}
                  required
                />
                <Button type="submit" variant="secondary">
                  Catat
                </Button>
              </form>

              {movements.length > 0 && (
                <div className="divide-y divide-border rounded-lg border border-border">
                  {movements.map((m) => (
                    <div key={m.id} className="flex items-center justify-between px-3 py-2 text-sm">
                      <div className="flex items-center gap-2">
                        {m.type === "IN" ? (
                          <ArrowDownLeft className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-red-500" />
                        )}
                        <span>{m.reason}</span>
                      </div>
                      <span className="font-medium">{priceFormat(m.amount)}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tutup Shift (Blind Close)</CardTitle>
              <CardDescription>
                Hitung uang fisik di laci kas dan masukkan totalnya tanpa melihat target sistem.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBlindClose} className="flex flex-col sm:flex-row gap-2">
                <Input
                  type="number"
                  min="0"
                  placeholder="Total uang fisik (Rp)"
                  value={actualCash}
                  onChange={(e) => setActualCash(e.target.value)}
                  required
                />
                <Button type="submit" variant="destructive">
                  <Square className="h-4 w-4" />
                  Tutup Shift
                </Button>
              </form>
            </CardContent>
          </Card>
        </>
      )}

      {closedResult && (
        <Card className="border-primary/40 bg-accent/30">
          <CardHeader>
            <CardTitle className="text-base">Ringkasan Tutup Shift</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-1">
            <p>Expected Cash: <span className="font-semibold">{priceFormat(closedResult.expectedCash)}</span></p>
            <p>Actual Cash: <span className="font-semibold">{priceFormat(closedResult.actualCash)}</span></p>
            <p>
              Selisih (Discrepancy):{" "}
              <span className={`font-semibold ${closedResult.discrepancy < 0 ? "text-destructive" : "text-emerald-600"}`}>
                {priceFormat(closedResult.discrepancy)}
              </span>
            </p>
          </CardContent>
        </Card>
      )}
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Riwayat Absensi</CardTitle>
              <CardDescription>Catatan Clock-In dan Clock-Out karyawan.</CardDescription>
            </CardHeader>
            <CardContent>
              {attendances.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada data absensi.</p>
              ) : (
                <div className="divide-y divide-border rounded-lg border border-border">
                  {attendances.slice(0, 5).map((a) => (
                    <div key={a.id} className="flex items-center justify-between px-3 py-2.5 text-sm">
                      <div>
                        <p className="font-medium text-foreground">{a.userId}</p>
                        <p className="text-xs text-muted-foreground">
                          In: {new Date(a.clockIn).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <Badge variant={a.clockOut ? "secondary" : "default"}>
                        {a.clockOut ? "Selesai" : "Aktif"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Log Otorisasi (Audit Logs)</CardTitle>
              <CardDescription>Riwayat persetujuan PIN Supervisor untuk aksi sensitif.</CardDescription>
            </CardHeader>
            <CardContent>
              {auditLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada log otorisasi.</p>
              ) : (
                <div className="divide-y divide-border rounded-lg border border-border">
                  {auditLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center justify-between px-3 py-2.5 text-sm">
                      <div>
                        <p className="font-medium text-foreground">{log.actionType}</p>
                        <p className="text-xs text-muted-foreground">
                          Oleh: {log.approvedBy} • {new Date(log.createdAt).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <Badge variant="outline">Verified</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <PinPadModal
        open={showPinModal}
        title="Otorisasi PIN Supervisor"
        onClose={() => setShowPinModal(false)}
        onSubmit={async (pin) => {
          await logAudit({ actionType: "OPEN_DRAWER", referenceId: shift?.id || "NO_SHIFT", metadata: { pinLength: pin.length } });
          setShowPinModal(false);
        }}
      />
        </div>
      </div>
    </Layout>
  );
}
