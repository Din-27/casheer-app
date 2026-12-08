import { useDispatch } from "react-redux";
import { closeModalReceipt, setIsShowModalReceipt, showModalReceipt } from "../../redux/slice/modalSlice";
import { useSelector } from "react-redux";
import { clearCart } from "../../redux/slice/cartSlice";
import { clearCash } from "../../redux/slice/cashSlice";

export const useModalReceipt = () => {
    const dispatch = useDispatch();
    const { receiptNo } = useSelector((state) => state.modal);

    return {
        submitReceipt: () => {
            dispatch(showModalReceipt())
        },
        closeModalReceipt: () => {
            dispatch(closeModalReceipt())
        },
        printReceipt: () => {
            const receiptContent = document.getElementById('receipt-content');
            const titleBefore = document.title;
            const printArea = document.getElementById('print-area');

            if (!receiptContent || !printArea) return;

            printArea.innerHTML = receiptContent.innerHTML;
            document.title = receiptNo || 'Invoice';

            window.print();
            dispatch(setIsShowModalReceipt({ isShowModalReceipt: false }))

            printArea.innerHTML = '';
            document.title = titleBefore;

            dispatch(clearCart())
            dispatch(clearCash())
        }
    };
};
