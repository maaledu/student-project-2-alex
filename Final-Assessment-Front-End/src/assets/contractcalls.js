import {useReadContract, useWriteContract} from 'wagmi';


import { contractAddress } from '../../utils/const.js';
//import abi from '../assets/abi.json';

export const useContractCalls = () => {
    const { data: contractData, isLoading: isContractLoading } = useReadContract({
        address: contractAddress,
        abi,
        functionName: 'getContractData',
    });

    const { writeContract, error: contractError, isPending: isContractPending } = useWriteContract({
        address: contractAddress,
        abi,
        functionName: 'startContract',
    });

    return {
        contractData,
        isContractLoading,
        writeContract,
        contractError,
        isContractPending,
    };
}

export const startnewCampaign = async () => {
    

    const { writeContract, contractError, isContractPending } = useWriteContract({
        address: contractAddress,
        abi,
        functionName: 'startCampaign',
        args: [{_owner, _name, _targetAmount, _duration, _campaignId }], 
    });

    try {
        await writeContract();
        console.log("Campaign started successfully");
    } catch (error) {
        console.error("Error starting campaign:", error);
    }

    return { contractError, isContractPending };
}

export const getCampaignById = async (campaignId) => {
    const { data: campaign, isLoading: isCampaignLoading } = useReadContract({
        address: contractAddress,
        abi,
        functionName: 'getCampaignById',
        args: [campaignId],
    });

    if (isCampaignLoading) {
        console.log("Loading campaign...");
        return null;
    }

    return campaign || null;
}
export const contributeToCampaign = async (campaignId, amount) => {
    const { writeContract, error: contributionError, isPending: isContributionPending } = useWriteContract({
        address: contractAddress,
        abi,
        functionName: 'donatetoCampaign',
        args: [_campaignId, amount], 
    });

    try {
        await writeContract();
        console.log("Contribution successful");
    } catch (error) {
        console.error("Error contributing to campaign:", error);
    }

    return { contributionError, isContributionPending };
}
export const closeCampaign = async (_campaignId) => {
    const { writeContract, error: closeError, isPending: isClosePending } = useWriteContract({
        address: contractAddress,
        abi,
        functionName: 'closeCampaign',
        args: [_campaignId],
    });

    try {
        await writeContract();
        console.log("Campaign closed successfully");
    } catch (error) {
        console.error("Error closing campaign:", error);
    }

    return { closeError, isClosePending };
}