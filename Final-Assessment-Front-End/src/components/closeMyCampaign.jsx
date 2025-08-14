import {useState, useEffect} from 'react';
import Navbar from './navbar';
import {useNavigate} from 'react-router-dom';
//import {closeCampaign} from '../assets/contractcalls';
import ErrorPopup from './errorpopup';
import GuideText from './guidetext';

const CloseMyCampaign = () => {
    const [errorMessage, setErrorMessage] = useState("");
    const [fetchedCampaign, setFetchedCampaign] = useState({
        id: null,
        name: "",
        description: "",
        contributions: []
    });
    const [isClosing, setIsClosing] = useState(false);
    const navigate = useNavigate();
    const thisId = "/CloseMyCampaign";
    useEffect(() => {
        // Simulate fetching campaign data
        const campaignData = {
            id: 1,
            name: "Sample Campaign",
            description: "This is a sample campaign description.",
            contributions: []
        };
        setFetchedCampaign(campaignData);
    }, []);

    const handleClose = (e) => {
        if (fetchedCampaign.id === null) {
            setErrorMessage("missingitem");
            return;
        }
        setErrorMessage("closingwarning");
        if (!errorMessage){
             e.preventDefault();
        setIsClosing(true);
        //closeCampaign(fetchedCampaign.id);
        navigate('/MyCampaignlist');
        }
       
    };

    return (
        <div className="pagecontainer">
            <Navbar />
            <ErrorPopup errorMessage={errorMessage} onClose={() => setErrorMessage("")} />
            <div className="container">
                <h1 className="title">Close Campaign</h1>
                <div className="campaign">
                    <h2>{fetchedCampaign.name}</h2>
                    <p>{fetchedCampaign.description}</p>
                    <button onClick={handleClose} disabled={isClosing}>
                        {isClosing ? "Closing..." : "Close Campaign"}
                    </button>
                </div>
            </div>
            <GuideText guideId={thisId}/>
        </div>
    );
}
export default CloseMyCampaign;