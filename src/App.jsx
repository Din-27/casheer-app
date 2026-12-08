import "./App.css";
import pageInitialize from "../src/page";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router";
import NotFound from "./page/NotFound";
import Login from "./page/Login";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { MapPinOff, RefreshCw } from "lucide-react";

function RouterContent() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { token } = useSelector((state) => state.auth);
  const [locationStatus, setLocationStatus] = useState("checking"); // "checking" | "granted" | "denied"

  const checkLocation = () => {
    setLocationStatus("checking");
    if (!navigator.geolocation) {
      setLocationStatus("denied");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus("granted"),
      () => setLocationStatus("denied"),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    checkLocation();
  }, []);

  const initializedPages = pageInitialize() || []; // Ensure it doesn't return `undefined`

  const matchedRoute = initializedPages.find((x) => x.path === pathname);

  useEffect(() => {
    if (!token && pathname !== '/' && pathname !== '/kasir') {
      navigate('/login')
    } else if (token && pathname === '/login') {
      navigate('/')
    }
  }, [token, pathname, navigate])

  if (locationStatus === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <p className="text-sm text-muted-foreground">Memeriksa akses lokasi (GPS)...</p>
      </div>
    );
  }

  if (locationStatus === "denied") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-sm space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <MapPinOff className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">Lokasi (GPS) Wajib Aktif</h2>
            <p className="text-sm text-muted-foreground">
              Aplikasi kasir tidak dapat digunakan tanpa izin lokasi. Aktifkan GPS dan izinkan akses lokasi pada browser Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={checkLocation}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path='/login'
        element={<Login />}
      />
      {initializedPages.map((x, y) => (
        <Route
          key={y}
          path={x.path}
          index={x.index}
          element={<x.component />}
        />
      ))}
      {!matchedRoute && <Route path="*" element={<NotFound />} />}
    </Routes>
  );
}

function App() {

  if (locationStatus === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <p className="text-sm text-muted-foreground">Memeriksa akses lokasi (GPS)...</p>
      </div>
    );
  }

  if (locationStatus === "denied") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-sm space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <MapPinOff className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">Lokasi (GPS) Wajib Aktif</h2>
            <p className="text-sm text-muted-foreground">
              Aplikasi kasir tidak dapat digunakan tanpa izin lokasi. Aktifkan GPS dan izinkan akses lokasi pada browser Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={checkLocation}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <RouterContent />
    </BrowserRouter>
  );
}

export default App;
