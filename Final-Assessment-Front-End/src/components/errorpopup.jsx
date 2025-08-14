import {useEffect, useState} from "react";
import "../assets/styles/errorpopup.css";
import error from "../assets/error.json";


const ErrorPopup = ({ errorMessage, onClose }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if (errorMessage) {
            setIsVisible(true);
            const getErrorText = () => {
                const errorItem = error.find(item => item.id === errorMessage);
                return errorItem ? errorItem.text : "An unknown error occurred.";
            }
            getErrorText(errorMessage)
        }
    }, [errorMessage]);


    const handleClose = () => {
        setIsVisible(false);
        errorMessage = "";
        onClose && onClose();
    };

    if (!isVisible || !errorMessage) return null;

    return (
        <div className="popup">
            <div className="content">
                <h2 className="title">Error</h2>
                <p className="txt">{errorMessage}</p>
                <button className="btn" onClick={handleClose}>Close</button>
            </div>
        </div>
    );
}
export default ErrorPopup;