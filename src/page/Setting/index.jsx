import Layout from "../../components/Layout";
import SettingJson from "../../json/setting.json";
import { useState } from "react";
import Kasir from "./Kasir";
import Pembayaran from "./Pembayaran";
import User from "./User";
import Privasi from "./Privasi";
import PrinterSetting from "./Printer";

const SettingSection = ({ name }) => {
    switch (name) {
        case 'kasir':
            return <Kasir />
        case 'pembayaran':
            return <Pembayaran />
        case 'user':
            return <User />
        case 'privasi':
            return <Privasi />
        case 'printer':
            return <PrinterSetting />
        default:
            return <Kasir />
    }
}

export default function Setting() {
    const [param, setParam] = useState('kasir')

    return (
        <Layout>
            <div className="flex flex-col bg-background h-full w-full px-4 sm:px-6 py-5 overflow-x-hidden">
                <h1 className="text-2xl sm:text-3xl font-bold border-b border-border pb-4 text-foreground">
                    Setting
                </h1>

                <div className="flex flex-col md:flex-row min-h-full gap-4">
                    <div className="w-full md:w-1/3 flex flex-row md:flex-col overflow-x-auto md:overflow-auto mt-4 px-2 md:px-4 gap-2 md:space-y-4 py-2 md:py-4">
                        {[...SettingJson, { name: "Printer", value: "printer", status: "enable" }].map((x, y) => (
                            x.status === 'enable' &&
                            <button
                                onClick={() => setParam(x.value)}
                                key={y}
                                className={`${param === x.value ? 'bg-gray-300 rounded-lg' : ''} text-left py-2 px-2 border-b-2 border-white pb-2 hover:bg-gray-300 font-bold hover:rounded-lg`}
                            >
                                {x.name}
                            </button>
                        ))}
                    </div>
                    <div className="w-full md:w-2/3">
                        <h2 className='text-lg sm:text-xl border-b border-border pb-2 font-semibold mt-2 md:mt-6 uppercase text-foreground'>{param}</h2>
                        <div className="max-h-[85vh] w-full overflow-auto mt-4 space-y-6 py-4 px-2 sm:px-6 md:px-12">
                            <SettingSection name={param} />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
