 
import { priceFormat } from "../../lib/utils/moneyFormat";

export default function Card({ item, onClickCard }) {

    return (
        <div
            onClick={() => onClickCard(item)}
            role="button"
            className="select-none cursor-pointer transition-all overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-cyan-300"
        >
            <img src={item.image} alt={item.name} className="w-full object-cover" />
            <div className="flex items-center justify-between py-3 px-3 text-sm">
                <p
                    className="flex-grow truncate mr-2 font-medium text-slate-800"
                >{item.name}</p>
                <p
                    className="whitespace-nowrap font-semibold text-cyan-600"
                >
                    {priceFormat(item.price)}
                </p>
            </div>
        </div>
    )
}
