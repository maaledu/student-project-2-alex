import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import homepage from './components/homepage.jsx'
import CampaignList from './components/campaignlist.jsx'
import Contribute from './components/Contribute.jsx'
import Campaign from './components/Campaign.jsx'
import CreateNewCampaign from './components/CreateNewCampaign.jsx'

export const routes = createBrowserRouter(
  [
    {
      path: '/',
      Component: homepage,
    },
    {
      path: '/Campaignlist',
      Component: CampaignList
    },
    {
      path: '/Contribute/:id',
      Component: Contribute
    },
    {
      path: '/Campaign/:${campaignId}',
      Component: Campaign
    },
    {
      path: '/createnewCampaign',
      Component: CreateNewCampaign
    },
  
  ]
)
