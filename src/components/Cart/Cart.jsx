import { useSelector } from "react-redux";
import { useCart } from "../../lib/hook/useCart";
import { useCash } from "../../lib/hook/useCash";
import { numberFormat, priceFormat } from "../../lib/utils/moneyFormat";
import { useModalReceipt } from "../../lib/hook/useModalReceipt";
import CartKosong from "./CartKosong";
import { useDispatch } from "react-redux";
import { setSideCart } from "../../redux/slice/cartSlice";

export default function Cart() {
    const dispatch = useDispatch()
    const { submitReceipt } = useModalReceipt();
    const { updateCash, addCash, getTotalPrice } = useCash();
    const { cart } = useSelector((state) => state.cart);
    const { cash, moneys, change } = useSelector((state) => state.cash);
    const { addLessQty, clearCart, getItemsCount, submitable } = useCart();
    const handleQty = (action, x) => addLessQty({ item: x, type: action });

    const handlerVisibleSideCart = () => {
        dispatch(setSideCart({ sideCart: false }))
    }

    return (
        <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full flex flex-col rounded-t-2xl border-t border-border bg-card shadow-2xl lg:static lg:max-h-full lg:w-5/12 lg:flex-shrink-0 lg:rounded-none lg:border-t-0 lg:shadow-none lg:bg-transparent lg:pr-4 lg:pl-2 lg:py-4">
            <div className="bg-card rounded-t-2xl lg:rounded-3xl flex flex-col h-full lg:border lg:border-border lg:shadow-sm overflow-hidden">
                <button onClick={handlerVisibleSideCart} className="m-4 w-9 h-9 rounded-full border-2 text-gray-400 hover:text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>
                </button>
                {cart.length === 0 && <CartKosong />}
                {cart.length > 0 && (
                    <div className="flex-1 flex flex-col overflow-auto">
                        <div className="h-16 text-center flex justify-center py-2">
                            <div className="pl-8 text-left text-lg relative">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 inline-block"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                                <div className="text-center absolute bg-cyan-500 text-white w-5 h-5 text-xs p-0 leading-5 rounded-full -right-2 top-3">
                                    {getItemsCount()}
                                </div>
                            </div>
                            <div className="flex-grow px-8 text-right text-lg relative">
                                <button
                                    onClick={clearCart}
                                    className="text-blue-gray-300 hover:text-pink-500 focus:outline-none"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6 inline-block"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 w-full px-4 overflow-auto ">
                            {cart.map((x, y) => (
                                <div key={y}>
                                    <div className="select-none mb-3 bg-muted/60 border border-border rounded-xl w-full text-foreground py-2.5 px-3 flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <img
                                                src={x.image}
                                                alt={x.name}
                                                className="rounded-lg h-12 w-12 lg:h-14 lg:w-14 object-cover bg-card shadow-sm shrink-0"
                                            />
                                            <div className="flex-grow min-w-0">
                                                <h5 className="text-sm lg:text-base font-medium truncate">{x.name}</h5>
                                                <p className="text-xs lg:text-sm font-semibold text-primary block">{priceFormat(x.price)}</p>
                                            </div>
                                        </div>
                                        <div className="py-1">
                                            <div className="w-28 grid grid-cols-3 gap-2 ml-2">
                                                <button
                                                    onClick={() => handleQty("less", x)}
                                                    className="rounded-lg text-center py-1 text-white bg-blue-gray-600 hover:bg-blue-gray-700 focus:outline-none"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-6 w-3 inline-block"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M20 12H4"
                                                        />
                                                    </svg>
                                                </button>
                                                <input
                                                    type="text"
                                                    value={x.qty}
                                                    readOnly
                                                    className="bg-white rounded-lg text-center shadow focus:outline-none focus:shadow-lg text-sm"
                                                />
                                                <button
                                                    onClick={() => handleQty("add", x)}
                                                    className="rounded-lg text-center py-1 text-white bg-blue-gray-600 hover:bg-blue-gray-700 focus:outline-none"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-6 w-3 inline-block"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="select-none h-auto w-full text-center pt-3 pb-4 px-4">
                    <div className="flex mb-3 text-lg font-semibold text-blue-gray-700">
                        <div>TOTAL</div>
                        <div className="text-right w-full">
                            {priceFormat(getTotalPrice())}
                        </div>
                    </div>
                    <div className="mb-3 text-blue-gray-700 px-3 pt-2 pb-3 rounded-lg bg-blue-gray-50">
                        <div className="flex flex-wrap text-lg font-semibold">
                            <div className="flex-grow text-left">CASH</div>
                            <div className="flex text-right">
                                <div className="mr-2">Rp</div>
                                <input
                                    placeholder="0,00"
                                    type="text"
                                    value={numberFormat(cash)}
                                    onChange={updateCash}
                                    className="w-28 text-right bg-white shadow rounded-lg focus:bg-white focus:shadow-lg px-2 focus:outline-none"
                                />
                            </div>
                        </div>
                        <hr className="my-2" />
                        <div className="lg:grid grid-cols-3 flex flex-wrap gap-4 mt-2">
                            {moneys.map((x, y) => (
                                <div key={y}>
                                    <button
                                        onClick={() => addCash(x)}
                                        className="w-full h-full bg-white border rounded-lg shadow hover:shadow-lg focus:outline-none inline-block p-4 text-sm"
                                    >
                                        +<span>{numberFormat(x)}</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                    {change > 0 && (
                        <div className="flex mb-3 text-lg font-semibold bg-cyan-50 text-blue-gray-700 rounded-lg py-2 px-3">
                            <div className="text-cyan-800">CHANGE</div>
                            <div className="text-right flex-grow text-cyan-600">
                                {priceFormat(change)}
                            </div>
                        </div>
                    )}
                    {change < 0 && (
                        <div className="flex mb-3 text-lg font-semibold bg-pink-100 text-blue-gray-700 rounded-lg py-2 px-3">
                            <div className="text-right flex-grow text-pink-600">
                                {priceFormat(change)}
                            </div>
                        </div>
                    )}
                    {/* <div className="flex flex-col mb-3 text-lg font-semibold bg-cyan-400 text-white rounded-lg py-2 px-3">
                        <div className="text-right flex-grow py-2">
                            <div className="flex-grow text-left">Voucher</div>
                            <input
                                placeholder="AQUNCASLMXXX"
                                type="text"
                                onChange=''
                                className="uppercase w-full text-left text-cyan-400 bg-white shadow rounded-lg focus:bg-white focus:shadow-lg p-2 focus:outline-none"
                            />
                        </div>
                        <button
                            disabled={!submitable()}
                            onClick={submitReceipt}
                            className="text-white rounded-lg text-lg w-full py-1 focus:outline-none bg-cyan-400 border hover:bg-cyan-800"
                        >
                            SUBMIT
                        </button>
                    </div> */}
                    {change === 0 && cart.length > 0 && (
                        <div className="flex justify-center mb-3 text-lg font-semibold bg-cyan-50 text-cyan-700 rounded-lg py-2 px-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 inline-block"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                />
                            </svg>
                        </div>
                    )}
                    <button
                        disabled={!submitable()}
                        onClick={submitReceipt}
                        className={`h-10 rounded-lg text-sm font-medium w-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
                        ${submitable()
                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                : "bg-muted text-muted-foreground cursor-not-allowed"
                            }`}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
}
