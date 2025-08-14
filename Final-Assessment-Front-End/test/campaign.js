const { expect } = require("chai");
const hre = require("hardhat");

describe("campaign", function () {
  it("Should revert with the right error if called by the wrong address", async function () {
    const lockedAmount = 1_000_000_000;
    const ONE_YEAR_IN_SECS = 365 * 24 * 60 * 60;
    const unlockTime = (await time.latest()) + ONE_YEAR_IN_SECS;

    const [owner, otherAccount] = await ethers.getSigners();

    // assert that the value is correct
    expect(await lock.unlockTime()).to.equal(unlockTime);
  });

});