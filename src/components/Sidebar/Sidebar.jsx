import { useLocation, useNavigate } from "react-router";
import pageInitialize from "../../page";
import { useDispatch } from "react-redux";
import { clearToken } from "../../redux/slice/authSlice";

export default function Sidebar() {
    const dispatch = useDispatch();
    const navigation = useNavigate();
    const { pathname } = useLocation();

    const handlerSideNavigate = (path) => {
        navigation(path);
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-1 md:static md:flex md:flex-row md:w-auto md:flex-shrink-0 md:pl-4 md:pr-2 md:py-4">
            <div className="flex flex-row md:flex-col items-center justify-around md:justify-start py-2 md:py-4 flex-shrink-0 w-full md:w-20 bg-card border border-border rounded-2xl md:rounded-3xl shadow-sm">
                <div className="hidden md:flex items-center justify-center h-11 w-11 bg-accent rounded-full overflow-hidden p-1.5">
                    <img src="/img/logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>
                <ul className="flex flex-row md:flex-col items-center justify-around w-full md:w-auto md:space-y-2 md:mt-12">
                    {pageInitialize() &&
                        pageInitialize().map((item, index) => (
                            <li key={index} onClick={() => handlerSideNavigate(item.path)}>
                                <div className="flex items-center">
                                    <span
                                        className={`flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-xl transition-colors cursor-pointer
                                ${item.path !== pathname
                                                ? "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                : "bg-primary text-primary-foreground shadow-sm"
                                            }`}
                                    >
                                        <div
                                            className="w-7 h-7"
                                            dangerouslySetInnerHTML={{
                                                __html: item.icon_sidebar_svg,
                                            }}
                                        />
                                    </span>
                                </div>
                            </li>
                        ))}
                </ul>
                <button
                    onClick={() => dispatch(clearToken())}
                    className="mt-auto flex items-center justify-center text-cyan-200 hover:text-cyan-100 h-10 w-10 focus:outline-none"
                >
                    {/* <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                        />
                    </svg> */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-7 w-7 icon icon-tabler icons-tabler-outline icon-tabler-logout"
                    >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
                        <path d="M9 12h12l-3 -3" />
                        <path d="M18 15l3 -3" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
