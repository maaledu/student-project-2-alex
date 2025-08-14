import { useState} from 'react'
import GuideText from './guidetext';
import '../assets/styles/navbar.css';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

const Navbar = () => {
    const navigate = useNavigate();
    const [connected, setconnected] = useState(false);
    const [metaAccount, setMetaAccount] = useState("");
   
    const handleMetamask = async () => {
        if (window.ethereum) {
            window.ethereum
                .request({ method: "eth_requestAccounts" })
                .then((res) =>
                    accountChangeHandler(res[0])
                );
                
        } else {
            alert("install metamask extension!!");
        }
    }
     const accountChangeHandler = (account) => {
        setMetaAccount(account)
        setconnected(true);
    }
   
    const handleCampaignsClick = () => {
        navigate('/Campaignlist');
    }
    const handleCreateNewCampaignClick = () => {
        navigate('/createnewCampaign');
    }
    const handleHome = () => {
        navigate('/');
    }



    return (
        <nav className="navbar">
            <ul className='nav-list'>
                <li><button className='navbtn' onClick={handleHome}>Home</button></li>
                    <>
                        <li><button className='navbtn' onClick={handleCampaignsClick}>Campaigns</button></li>
                        <li ><button className='navbtn' onClick={handleCreateNewCampaignClick}>Start a new Campaign</button></li>
                        <li className='navbtn'><button className='navbtn' onClick={handleMetamask}>{connected? (metaAccount) : "Connect Metamask" }</button></li>
                    </>
                
            </ul>
        </nav>
    );
}
export default Navbar;