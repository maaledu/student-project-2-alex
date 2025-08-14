import {useState, useEffect} from 'react';
import Navbar from './navbar';
import text from '../assets/text.js';
import '../assets/styles/campaignlist.css';
import GuideText from './guidetext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const CampaignList = () => {
    const navigate = useNavigate();
    const thisId = "/campaignlist";
    const campaignText = text.CampaignList;
    const [campaigns, setCampaigns] = useState([]);
    const [viewing, setViewing] = useState(false);

    const fetchcampaign = async () => {
          try{
          const res = await axios.get('http://localhost:3000/api/v1/campaigns/campaignlist');
          setCampaigns(res.data.data);
          }
        catch (error){
            console.log("no campaigns");
        }
    }
    

    useEffect(() => {
        fetchcampaign();
    }, []);
    const handlehome = () => {
        navigate('/'); 
    }
    const handleview = (id) => {
        setViewing(viewing => !viewing);
    }
    
    const handleContributeNavigate = (campaign) => {
        const campid = campaign.id
        navigate(`/Contribute/${campid}`);
    }   
        

    return (
        <div className="pagecontainer">
            <Navbar />
        <div className="campaign-list">
            <div className="titlecard">
            <h1 className='title'>{campaignText.title}</h1>
            <p className='txt'>{campaignText.description}</p>
            <button className='view btn' onClick={handleview}>{campaignText.viewButton}</button>
        </div>
            <ul className='campaigns'>
                {campaigns.map(campaign => (
                    <li className='campaigncontainer' key={campaign.id}>
                        <h2 className='campaigntitle'>{campaign.title}</h2>
                        {viewing? (
                            <div>
                            <p className='txt'>{campaign.description}</p>
                            <p className='txt'>End Date: {new Date(campaign.enddate).toLocaleDateString()}</p>
                            <p className='txt'>Current amount: {campaign.currentamount} ETH</p>
                            </div>
                        ): null}
                        <p className='campaigntarget'>Target Amount: {campaign.goalamount} ETH</p>
                        
                        <button className='btn' onClick={() =>{handleContributeNavigate(campaign)}}>{campaignText.contributeButton}</button>
                    </li>
                ))}
            </ul>
            <button className='homebtn' onClick={handlehome}>{campaignText.backButton}</button>
        </div>
        <GuideText guideId={thisId}/>
        </div>
    );
}
export default CampaignList;