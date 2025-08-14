import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../assets/styles/homepage.css'; 
import Navbar from "./navbar";
import text from '../assets/text'
import GuideText from "./guidetext";

const homepage = () => {
    const navigate = useNavigate();
    const thisId = "/";

    const hometext = text.home;
    
    const handleCampaignsClick = () => {
        navigate('/Campaignlist');
    }
    
    return (
        <div className="pagecontainer">
        <Navbar />

        <div className="container">
        <h1 className="title">{hometext.title}</h1>
        <p className="txt">{hometext.description}</p>
        <div className="menucontainer">
        <div className="buttoncontainer">
        <button className="btn" onClick={handleCampaignsClick}>{hometext.button1}</button>
        </div>
        </div>
        </div>
        <GuideText guideId={thisId}/>
        </div>
    );
    }

export default homepage;
