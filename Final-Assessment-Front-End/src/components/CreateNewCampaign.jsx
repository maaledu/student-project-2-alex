import { useEffect, useState } from "react";
import Navbar from "./navbar";
//import {startnewCampaign} from "../assets/contractcalls";
import ErrorPopup from "./errorpopup";
import {useNavigate} from "react-router-dom";

import '../assets/styles/createcampaign.css';
import GuideText from "./guidetext";
import axios from "axios";
import { v4 as uuidv4 } from 'uuid';

const CreateNewCampaign = () => {
    const [campaignName, setCampaignName] = useState("");
    const [campaignDescription, setCampaignDescription] = useState("");
    const [targetAmount, setTargetAmount] = useState("");
    const [endDate, setEndDate] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [walletAddress, setWalletAddress] = useState("")
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();
    const thisId = "/CreateNewCampaign";


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (!campaignName || !campaignDescription || !targetAmount || !endDate || !walletAddress) {
            setErrorMessage("Please fill in all required fields.");
            setLoading(false);
            return;
        }
        if (Number(targetAmount) <= 0) {
            setErrorMessage("Target amount must be greater than 0.");
            return;
        }
        if (walletAddress.length !== 42) {
            setErrorMessage("Invalid wallet address.");
            setLoading(false);
            return;
        }
        if (new Date(endDate) <= new Date()) {
            setErrorMessage("End date must be in the future.");
            setLoading(false);
            return;
        }
        else {
            try {
                const end = new Date(endDate);
                const generatedid = uuidv4();
                const response = await axios.post('http://localhost:3000/api/v1/campaigns/campaign', {
                    title: campaignName,
                    description: campaignDescription,
                    goalamount: targetAmount,
                    id: generatedid,
                    walletaddress: walletAddress,
                    enddate: end.toISOString(),
                });
                console.log(response);
                setSuccess("Campaign created successfully!");
                setCampaignName("");
                setCampaignDescription("");
                setTargetAmount("");
            } catch (error) {
                console.error("Error creating campaign:", error);
                setErrorMessage("Failed to create campaign. Please try again.");
            }
            finally {
                setLoading(false);
                //navigate('/Campaignlist'); 
            }
        }};
   
    const handlereturn = () => {
        navigate('/Campaignlist'); 
    };
    const handleHome = () => {
        navigate('/'); 
    };
    return (
        <div className="pagecontainer">
        
        <Navbar />
        <div className="form-container">
            <form className="form" onSubmit={handleSubmit}>
                <h1 className="title">Create New Campaign</h1>
                <input
                    type="text"
                    placeholder="Campaign Name"
                    className="item"
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}

                />
                <input
                    type="number"
                    placeholder="Target Amount"
                    className="item"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                
                />
                <input
                    type="date"
                    placeholder="Closing Date"
                    className="item"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    
                />
                 <input
                    type="text"
                    placeholder="Your Wallet Address"
                    className="item"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    
                />
                <textarea
                    placeholder="Campaign Description"
                    className="description"
                    value={campaignDescription}
                    onChange={(e) => setCampaignDescription(e.target.value)}
                    
                />
                <button className="submit btn" type="submit">Create Campaign</button>
            </form>
        </div>
        {loading && <div className="loading-message">Creating campaign...</div>}
        <button className="btn" onClick={handlereturn}>Back to Campaign List</button>
        <button className="homebtn" onClick={handleHome}>Home</button>
        <ErrorPopup errorMessage={errorMessage} onClose={() => setErrorMessage("")} />
        <GuideText guideId={thisId}/>
        </div>
    )

};

export default CreateNewCampaign;