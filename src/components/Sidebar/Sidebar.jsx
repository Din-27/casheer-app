import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import pageInitialize from "../../page";
import { useDispatch } from "react-redux";
import { clearToken } from "../../redux/slice/authSlice";
import { LogOut } from "lucide-react";

export default function Sidebar() {
    const dispatch = useDispatch();
    const navigation = useNavigate();
    const { pathname } = useLocation();
    const [shiftEnabled, setShiftEnabled] = useState(localStorage.getItem("feature_shift_enabled") !== "false");

    useEffect(() => {
        const sync = () => setShiftEnabled(localStorage.getItem("feature_shift_enabled") !== "false");
        window.addEventListener("shift-feature-toggle", sync);
        return () => window.removeEventListener("shift-feature-toggle", sync);
    }, []);

    const handlerSideNavigate = (path) => {
        navigation(path);
    };

    return (
        <aside className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-1 md:static md:flex md:flex-col md:w-24 md:flex-shrink-0 md:pl-4 md:pr-2 md:py-4">
            <div className="flex flex-row md:flex-col items-center justify-around md:justify-between py-2 md:py-4 w-full md:h-full bg-card border border-border rounded-2xl md:rounded-3xl shadow-sm">
                <div className="flex flex-row md:flex-col items-center justify-around md:justify-start w-full md:w-auto md:gap-8">
                    <div className="hidden md:flex items-center justify-center h-11 w-11 bg-accent rounded-full overflow-hidden p-1.5">
                        <img src="/img/logo.png" alt="Logo" className="w-full h-full object-contain" />
                    </div>
                    <ul className="flex flex-row md:flex-col items-center justify-around w-full md:w-auto md:space-y-3">
                        {pageInitialize() &&
                            pageInitialize()
                                .filter((item) => shiftEnabled || item.name !== "shift")
                                .map((item, index) => (
                                <li key={index} onClick={() => handlerSideNavigate(item.path)}>
                                    <button
                                        type="button"
                                        title={item.name}
                                        className={`flex flex-col items-center justify-center h-11 w-14 md:h-11 md:w-11 rounded-xl transition-colors cursor-pointer ${
                                            item.path !== pathname
                                                ? "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                : "bg-primary text-primary-foreground shadow-sm"
                                        }`}
                                    >
                                        <span
                                            className="w-5 h-5"
                                            dangerouslySetInnerHTML={{ __html: item.icon_sidebar_svg }}
                                        />
                                        <span className="text-[10px] font-medium capitalize mt-0.5 md:hidden">
                                            {item.name}
                                        </span>
                                    </button>
                                </li>
                            ))}
                    </ul>
                </div>
                <button
                    type="button"
                    title="Logout"
                    onClick={() => dispatch(clearToken())}
                    className="hidden md:flex items-center justify-center h-11 w-11 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                </button>
            </div>
        </aside>
    );
}
