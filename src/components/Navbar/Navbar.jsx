
import { Menu } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="bg-white w-full border border-slate-200 text-slate-900 rounded-xl shadow-sm">
            <div className="w-full flex flex-wrap items-center justify-between mx-auto px-4 py-3">
                <a href="#" className="flex items-center space-x-2.5">
                    <img src="/img/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                    <span className="self-center text-xl font-semibold whitespace-nowrap text-slate-900">Konoha Cafe</span>
                </a>
                <div className="flex md:order-2 space-x-2">
                    <button type="button" className="text-white bg-cyan-500 hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 font-medium rounded-lg text-sm px-4 py-2 transition-colors">
                        Get started
                    </button>
                    <button data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-9 h-9 justify-center text-sm text-slate-500 rounded-lg md:hidden hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200" aria-controls="navbar-sticky" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <Menu className="w-5 h-5" />
                    </button>
                </div>
                <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
                        <li>
                            <a href="#" className="block py-2 px-3 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-gray-200 md:p-0 md:-blue-500">About</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-gray-200 md:p-0 md:-blue-500">About</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-gray-200 md:p-0 md:-blue-500">Services</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-gray-200 md:p-0 md:-blue-500">Contact</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
