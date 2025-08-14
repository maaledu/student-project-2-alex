// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Campaign {

struct CampaignData {
    address owner;
    string title;
    uint256 goalamount;
    uint256 enddate;
    uint256 currentamount;
    uint256 _campaignId;
}


uint256 public campaignCount;
mapping(uint256 => CampaignData) public campaigns;

function startNewCampaign(
    string memory _name,
    address _owner,
    uint256 _targetAmount,
    uint256 _enddate,
    uint256 _campaignId
) public {
    campaignCount++;
    campaigns[campaignCount] = CampaignData({
        owner: _owner,
        title: _name,
        goalamount: _targetAmount,
        enddate: _enddate,
        currentamount: 0,
        _campaignId: _campaignId
    });
    emit CampaignCreated(campaignCount, msg.sender, _name, _targetAmount, block.timestamp);
}

function donatetoCampaign(uint256 _campaignId, uint256 donationAmount) public payable {
    CampaignData storage campaign = campaigns[_campaignId];
    require(block.timestamp < campaign.enddate, "Campaign has ended");
    require(donationAmount > 0, "Incorrect donation amount sent");
    if (campaign.currentamount >= campaign.goalamount){
        campaign.currentamount += donationAmount;
        closeCampaign(_campaignId);
    } else {
        campaign.currentamount += donationAmount;
    } 
    emit DonationReceived(_campaignId, msg.sender, donationAmount);
}


function closeCampaign(uint256 _campaignId) public returns (string memory closednote) {
    CampaignData storage campaign = campaigns[_campaignId];
    require(msg.sender == campaign.owner, "Only the owner can withdraw funds");
    require(block.timestamp >= campaign.enddate, "Campaign is still active");
    require(campaign.goalamount >= campaign.currentamount, "Target amount not reached");
    uint256 amount = campaign.currentamount;
    payable(campaign.owner).transfer(amount);
    emit FundsWithdrawn(_campaignId, campaign.owner, amount);
    delete campaigns[_campaignId];
    closednote = "Campaign closed successfully";
    return closednote;
}

function getCampaignDetails(uint256 _campaignId) public view returns (
    address campaignOwner,
    string memory campaignName,
    uint256 campaignTargetAmount,
    uint256 campaignDeadline,
    uint256 campaignTotalRaised
) {
    CampaignData storage campaign = campaigns[_campaignId];
    require(campaign.owner != address(0), "Campaign does not exist");
    return (
        campaign.owner,
        campaign.title,
        campaign.goalamount,
        campaign.enddate,
        campaign.currentamount
    );
}
function getCampaignCount() public view returns (uint256) {
    return campaignCount;
}
function getCampaignById(uint256 _campaignId) public view returns (CampaignData memory) {
    return campaigns[_campaignId];
}
event CampaignCreated(
    uint256 campaignId,
    address indexed owner,
    string name,
    uint256 targetAmount,
    uint256 deadline
);
event DonationReceived(
    uint256 indexed campaignId,
    address indexed donor,
    uint256 amount
);
event FundsWithdrawn(
    uint256 indexed campaignId,
    address indexed owner,
    uint256 amount
);
}