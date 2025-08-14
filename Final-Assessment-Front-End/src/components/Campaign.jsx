import { useEffect, useState, useParams} from "react";
import Navbar from "./navbar";
import campaigndata from '../assets/fakecampaigns.json';
import '../assets/styles/campaign.css';
import { useNavigate } from "react-router-dom";
import GuideText from "./guidetext";
import axios from "axios";

const Campaign = () => {
    const [Campaign, setCampaign] = useState([]);
    const params = useParams;
    const fetchCampaign = async () => { 
        const campaignId = params; 
        const campaign = await axios.get("http://localhost:3000/api/v1/campaigns/campaign/", campaignId)
        .then(console.log(campaign))
        .then(setCampaign(campaign.data.data));
    };
    const navigate = useNavigate();

    useEffect(() => {
        fetchCampaign();
    }, []);

    const handleContribute = () => {
        navigate(`/Contribute/${Campaign.id}`);
    };

    const handleReturn = () => {
        navigate('/Campaignlist');
    };
    const handleHome = () => {
        navigate('/'); // Redirect to home page
    };

    return (
        <div className="pagecontainer">
        <Navbar />
        <div className="campaign-container">
        <div className="campaign" key={Campaign.id}>
            <h1 className="title">{Campaign.title}</h1>
            <p className="description">{Campaign.description}</p>
            <p className="target">Target Amount: {Campaign.goalamount} ETH</p>
            <p className="current-amount">Current Amount: {Campaign.currentamount} ETH</p>
            <p className="deadline">Deadline: {Campaign.enddate}</p>
            <button className="btn" onClick={handleContribute}>Contribute</button>
            <button className="btn" onClick={handleReturn}>Back to Campaign List</button>
        </div>
        </div>
        <button className="homebtn" onClick={handleHome}>Home</button>
        <GuideText guideId={"/campaign"}/>
        </div>
    );
}
export default Campaign;

