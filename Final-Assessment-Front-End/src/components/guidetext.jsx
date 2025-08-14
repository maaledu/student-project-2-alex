import {useState, useEffect} from 'react';
import '../assets/guide.json';
import guide from '../assets/guide.json';
import '../assets/styles/guide.css';

const GuideText = (guideId) => {
    const [isHelping, setIsHelping] = useState(false);
    const [guideText, setGuideText] = useState("");
    const guidedata = guide;
    const currentplace = window.location.pathname
    const getHelpText = (currentplace) => {
        const guideItem = guidedata.find(item => item.id === currentplace);
        return guideItem ? guideItem.text : "No guide available for this page.";
     };    
    let helptext = getHelpText(currentplace);
  


    return (
        isHelping?
        <div className="guide-text">
            <p className='txt'>{helptext}</p>
            <button className='btn' onClick={() => setIsHelping(!isHelping)}>
                {isHelping ? "Hide Guide" : "Show Guide" }
            </button>
        </div>

        : <div className="guide-text"> 
        <button className='btn' onClick={() => setIsHelping(!isHelping)}>
            Show Guide
        </button>
        </div>
    );
}

export default GuideText;