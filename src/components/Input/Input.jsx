
export default function Input(props) {
    const { labelName, status, show, message = 'Some success message.', ...inputProps } = props
    return status
        ? <div>
            <label htmlFor={labelName} className={`block mb-1.5 text-sm font-medium ${status === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>{labelName}</label>
            <input
                {...inputProps}
                id={labelName}
                className={status === 'success'
                    ? "flex h-9 w-full rounded-md border border-emerald-500 bg-emerald-50/40 px-3 py-1 text-sm text-emerald-900 placeholder:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    : "flex h-9 w-full rounded-md border border-red-500 bg-red-50/40 px-3 py-1 text-sm text-red-900 placeholder:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                }
            />
            {show && <p className={`mt-1.5 text-xs ${status === 'success' ? 'text-emerald-600' : 'text-red-600'}`}><span className="font-medium">{status === 'success' ? "Well done!" : "Oh, snapp!"}</span> {message}</p>}
        </div>
        : <div>
            <label htmlFor={labelName} className="block mb-1.5 text-sm font-medium text-slate-700 capitalize">{labelName}</label>
            <input
                {...inputProps}
                id={labelName}
                className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            />
        </div>
}
