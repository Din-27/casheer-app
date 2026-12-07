
export default function CardInfo({ icon, title, saldo, percent }) {
    return (
        <div
            className="p-5 space-y-3 select-none cursor-pointer transition-all overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md"
        >
            <div className='flex items-center justify-between'>
                <h3 className='text-sm font-medium text-slate-500'>{title}</h3>
                <div className='w-9 h-9 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center'>
                    {icon}
                </div>
            </div>
            <div className='flex items-baseline justify-between'>
                <div>
                    <h4 className='text-2xl font-bold text-slate-900'>{saldo}</h4>
                    <p className="text-xs text-slate-400">Last Month</p>
                </div>
                <span className='inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600'>{percent}</span>
            </div>
        </div>
    )
}
