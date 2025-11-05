// Externalized JavaScript for Net Stock Profit Calculator
'use strict';

function calculateProfit() {
    // 1. Get and clean inputs
    const shares = parseFloat(document.getElementById('shares').value) || 0;
    const buyPrice = parseFloat(document.getElementById('buyPrice').value) || 0;
    const sellPrice = parseFloat(document.getElementById('sellPrice').value) || 0;
    const feeRate = parseFloat(document.getElementById('feeRate').value) || 0;

    // Convert fee rate percentage into a multiplier
    const feeMultiplier = feeRate / 100;

    // Prevent negative or zero inputs for shares/prices
    if (shares <= 0 || buyPrice <= 0 || sellPrice <= 0) {
        document.getElementById('netProfit').textContent = "---";
        document.getElementById('netGainPercent').textContent = "---";
        document.getElementById('grossProfit').textContent = "--- LKR";
        document.getElementById('totalFees').textContent = "--- LKR";
        document.getElementById('totalBuyCost').textContent = "--- LKR";
        document.getElementById('totalSaleProceeds').textContent = "--- LKR";
        return;
    }

    // A. Gross Transaction Values
    const grossBuyValue = shares * buyPrice;
    const grossSellValue = shares * sellPrice;

    // B. Fee Calculations (Fees are charged on both sides)
    const buyFee = grossBuyValue * feeMultiplier;
    const sellFee = grossSellValue * feeMultiplier;
    const totalFees = buyFee + sellFee;

    // C. Net Transaction Values
    const totalBuyCost = grossBuyValue + buyFee;
    const totalSaleProceeds = grossSellValue - sellFee;

    // D. Profit/Loss
    const grossProfit = grossSellValue - grossBuyValue;
    const netProfit = totalSaleProceeds - totalBuyCost;

    // E. Gain Percentage (Return on Investment - ROI)
    let netGainPercentage = 0;
    if (totalBuyCost > 0) {
        netGainPercentage = (netProfit / totalBuyCost) * 100;
    }

    // Formatting helpers
    const formatLKR = amount => amount.toFixed(2) + ' LKR';
    const formatPercent = p => p.toFixed(2) + '%';

    // Update DOM elements
    document.getElementById('grossProfit').textContent = formatLKR(grossProfit);
    document.getElementById('totalFees').textContent = formatLKR(totalFees);
    document.getElementById('totalBuyCost').textContent = formatLKR(totalBuyCost);
    document.getElementById('totalSaleProceeds').textContent = formatLKR(totalSaleProceeds);

    const netProfitElement = document.getElementById('netProfit');
    const netGainPercentElement = document.getElementById('netGainPercent');

    // Reset classes (we use simple color classes toggled here)
    netProfitElement.classList.remove('positive','negative','neutral');
    netGainPercentElement.classList.remove('positive','negative','neutral');

    // Show absolute values then prefix +/ - for clarity
    netProfitElement.textContent = formatLKR(Math.abs(netProfit));
    const formattedPercentage = formatPercent(Math.abs(netGainPercentage));

    if (netProfit > 0) {
        netProfitElement.classList.add('positive');
        netGainPercentElement.classList.add('positive');
        netProfitElement.textContent = '+' + netProfitElement.textContent;
        netGainPercentElement.textContent = '+' + formattedPercentage;
    } else if (netProfit < 0) {
        netProfitElement.classList.add('negative');
        netGainPercentElement.classList.add('negative');
        netProfitElement.textContent = '-' + netProfitElement.textContent;
        netGainPercentElement.textContent = '-' + formattedPercentage;
    } else {
        netProfitElement.classList.add('neutral');
        netGainPercentElement.classList.add('neutral');
        netGainPercentElement.textContent = formattedPercentage;
    }
}

// Ensure the UI is wired when the DOM loads
document.addEventListener('DOMContentLoaded', function () {
    // attach listeners (inputs already have oninput attributes but this makes it robust)
    ['shares','buyPrice','sellPrice','feeRate'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', calculateProfit);
    });

    // initial calculation
    calculateProfit();
});
