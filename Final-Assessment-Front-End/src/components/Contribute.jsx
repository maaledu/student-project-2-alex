import { useEffect, useState,  } from "react";
import Navbar from "./navbar";
//import {contributeToCampaign} from "../assets/contractcalls";
import "../assets/styles/contribute.css"; 
import ErrorPopup from "./errorpopup";
import GuideText from "./guidetext";
import "../assets/styles/contribute.css"
import {useParams} from "react-router-dom"
import axios from "axios";


const Contribute = () => {
    const [errorMessage, setErrorMessage] = useState("");
    const [fetchedCampaign, setFetchedCampaign] = useState([]);
    const [contribution, setContribution] = useState([]);
    const [isviewingContributions, setIsViewingContributions] = useState(false);
    let params = useParams();
    const fetchCampaignData = async () => {
        try {
            const campid = params.id;
            const res = await axios.get(`http://localhost:3000/api/v1/campaigns/campaign/${campid}`);
            setFetchedCampaign(res.data.data);
        } catch (error) {
            console.error("Error fetching campaign data:", error);
        };
    }
    const fetchcontributions = async () => {
        try {
            const res = await axios.get(`http://localhost:3000/api/v1/campaigns/contributions/${fetchedCampaign.id}`);
            setContribution(res.data.data);
        } catch (error) {
            console.error("Error fetching contributions:", error);
        }
    }
    const handleviewcontributions = () => {
        setIsViewingContributions(!isviewingContributions);
    }

    useEffect(() => {
        fetchCampaignData();
        fetchcontributions();
    }, [params.id, fetchedCampaign.id]);
    console.log(fetchedCampaign);

    const handleContribute = (e) => {
        if (contribution.amount.value <= 0) {
            setErrorMessage("invalidamount");
            return;
        }
        if (!contribution.walletAddress || contribution.walletAddress.length !== 42) {
            setErrorMessage("invalidaddress");
            return;
        }
        if (contribution.amount.value < 0) {
            setErrorMessage("invalidamount");
            return;
        }
        if (contribution.amount.value === 0) {
            setErrorMessage("invalidamount");
            return;
        }
        if (!contribution.amount || !contribution.walletAddress) {
            setErrorMessage("missingitem");
            return;
        }
       const contribute = async () => {
        const res =  await axios.post(`http://localhost:3000/api/v1/campaigns/contribute/${fetchedCampaign.id}`);
        if (res.data.succeeded) {
            setErrorMessage("contributionsuccess");
        } else {
            setErrorMessage("contributionerror");
        }
        setContribution({
            campaignId: fetchedCampaign.id,
            amount: e.target.elements[0].value,
            walletAddress: e.target.elements[1].value,
        });              
       }

        contribute()
        .then(() => {
            console.log("Contribution successful");
            setErrorMessage("");
        })
        .catch((error) => {
            console.error("Error contributing to campaign:", error);
            setErrorMessage("contributionerror");
        });
        e.preventDefault();
        
        const amount = e.target.elements[0].value;
        //contributeToCampaign(fetchedCampaign.id, amount, contribution.walletAddress)
           // .then(() => {
             //   console.log("Contribution successful");
               // setErrorMessage("");
           // })
            //.catch((error) => {
              //  console.error("Error contributing to campaign:", error);
                setErrorMessage("contributionerror");
           // });
        console.log(`Contributed ${amount} to campaign`);
        alert(`Thank you for contributing ${amount} to the campaign!`);
        e.target.reset(); // Reset the form after submission
    };
    return (
        <div className="pagecontainer">
        <Navbar />
        <GuideText guideId={"/Contribute"}/>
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
                </div>))}
                <input
                    type="number"
                    className="input"
                    placeholder="Amount to contribute"
                    value={contribution.amount}
                    onChange={(e)=>setContribution.amount(e.target.value)}
                    required
                />
                <input
                    type="text"
                    className="input"
                    placeholder="Your wallet address"
                    value={contribution.walletAddress}
                    onChange={(e)=> setContribution.walletAddress(e.target.value)}
                    required
                />
                <button className="btn" type="submit">Contribute</button>
            </form>
            <button className="btn" onClick={handleviewcontributions}>View Contributions</button>
            {isviewingContributions && (
                <div className="contributions">
                    <h3>Contributions</h3>
                    <ul>
                        {contribution.map((contrib, index) => (
                            <li key={index}>
                                <p className="txt">Contributor: {contrib.contributor_address}</p>
                                <p className="txt">Amount: {contrib.amount} ETH</p>
                                <p className="txt">Date: {new Date(contrib.contribution_date).toLocaleDateString()}</p>
                            </li>
                        ))}
                    </ul>   
                    </div>
    )};
        </div>
        <button className="homebtn" onClick={() => window.location.href = '/'}>Home</button>
        </div>
    );
};
export default Contribute;
