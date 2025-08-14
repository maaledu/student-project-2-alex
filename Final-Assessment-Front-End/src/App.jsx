import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import homepage from './components/homepage.jsx'
import CampaignList from './components/campaignlist.jsx'
import Contribute from './components/Contribute.jsx'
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
      path: '/createnewCampaign',
      Component: CreateNewCampaign
    },
  
  ]
)
