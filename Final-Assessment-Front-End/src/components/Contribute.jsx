import { useEffect, useState } from "react";
import Navbar from "./navbar";
import "../assets/styles/contribute.css"; 
import ErrorPopup from "./errorpopup";
import GuideText from "./guidetext";
import { useParams } from "react-router-dom";
import axios from "axios";
import { v4 as uuidv4 } from 'uuid';

const Contribute = () => {
    const [errorMessage, setErrorMessage] = useState("");
    const [fetchedCampaign, setFetchedCampaign] = useState([]);
    const [contribution, setContribution] = useState({
        campaignId: "",
        amount: "",
        walletAddress: ""
    });
    const [contributions, setContributions] = useState([]);
    const [isViewingContributions, setIsViewingContributions] = useState(false);
    let params = useParams();

    const fetchCampaignData = async () => {
        try {
            const campid = params.id;
            const res = await axios.get(`http://localhost:3000/api/v1/campaigns/campaign/${campid}`);
            setFetchedCampaign(res.data.data);
        } catch (error) {
            console.error("Error fetching campaign data:", error);
        }
    };

    const fetchContributions = async () => {
        try {
            const campid = params.id;
            const res = await axios.get(`http://localhost:3000/api/v1/campaigns/contributions/${campid}`);
            setContributions(res.data.data);
        } catch (error) {
            console.error("Error fetching contributions:", error);
        }
    };

    const handleViewContributions = () => {
        setIsViewingContributions(!isViewingContributions);
    };

    useEffect(() => {
        fetchCampaignData();
        fetchContributions();
    }, [params.id]);

    const handleContribute = async (e) => {
        e.preventDefault();
        // Validation
        if (!contribution.amount || Number(contribution.amount) <= 0) {
            setErrorMessage("invalidamount");
            return;
        }
        if (!contribution.walletAddress || contribution.walletAddress.length !== 42) {
            setErrorMessage("invalidaddress");
            return;
        }
        if (!contribution.amount || !contribution.walletAddress) {
            setErrorMessage("missingitem");
            return;
        }

        try {
            const campid = params.id;
            const contributionid = uuidv4();
            const payload = {
                id: contributionid,
                contributor_address: contribution.walletAddress,
                campaign_id: campid,
                contribution_date: new Date().toISOString(),
                amount: contribution.amount,
            };
            const res = await axios.put(
                `http://localhost:3000/api/v1/campaigns/campaign/${campid}/contribute`,
                payload
            );
            if (res.data.succeeded) {
                fetchContributions(); // Refresh contributions list
            } else {
                setErrorMessage("There was an error contributing to the campaign.");
            }
            setContribution({
                campaignId: campid,
                amount: "",
                walletAddress: ""
            });
            alert(`Thank you for contributing ${payload.amount} to the campaign!`);
            e.target.reset();
        } catch (error) {
            console.error("Error contributing to campaign:", error);
            setErrorMessage("contributionerror");
        }
    };

    return (
        <div className="pagecontainer">
            <Navbar />
            <GuideText guideId={"/Contribute"} />
            <ErrorPopup errorMessage={errorMessage} onClose={() => {}} />
            <div className="campaign">
                <form className="form" onSubmit={handleContribute}>
                    {Array.isArray(fetchedCampaign) && fetchedCampaign.map((campaign) => (
                        <div key={campaign.id}>
                            <h2 className="title">Contribute to {campaign.title}</h2>
                            <p className="description">{campaign.description}</p>
                            <p className="target">Target Amount: {campaign.goalamount} ETH</p>
                            <p className="current-amount">Current Amount: {campaign.currentamount} ETH</p>
                            <p className="deadline">Deadline: {campaign.enddate}</p>
                        </div>
                    ))}
                    <input
                        type="number"
                        className="input"
                        placeholder="Amount to contribute"
                        value={contribution.amount}
                        onChange={(e) => setContribution({ ...contribution, amount: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        className="input"
                        placeholder="Your wallet address"
                        value={contribution.walletAddress}
                        onChange={(e) => setContribution({ ...contribution, walletAddress: e.target.value })}
                        required
                    />
                    <button className="btn" type="submit">Contribute</button>
                </form>
                <button className="btn" onClick={handleViewContributions}>View Contributions</button>
                {isViewingContributions && (
                    <div className="contributions">
                        <h3>Contributions</h3>
                        <ul>
                            {contributions.map((contrib, index) => (
                                <li className="contribution" key={index}>
                                    <div>
                                        <p className="contributiontxt">Contributor: {contrib.contributor_address}</p>
                                        <p className="contributiontxt">Amount: {contrib.amount} ETH</p>
                                        <p className="contributiontxt">Date: {new Date(contrib.contribution_date).toLocaleDateString()}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            <button className="homebtn" onClick={() => window.location.href = '/'}>Home</button>
        </div>
    );
};

export default Contribute;
