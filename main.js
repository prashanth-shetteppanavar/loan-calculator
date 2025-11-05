// ------------------------------
// SMART LOAN CALCULATOR SCRIPT (Final Version)
// ------------------------------

// Select all input fields
const loanAmountInput = document.querySelectorAll(".bt1")[0];
const interestRateInput = document.querySelectorAll(".bt1")[1];
const yearsInput = document.querySelectorAll(".bt1")[2];

// Select button and display areas
const calculateButton = document.querySelector(".bt5");
const monthlyPaymentDisplay = document.querySelector(".results .res");
const totalPaymentDisplay = document.querySelector(".results1 .res");
const totalInterestDisplay = document.querySelector(".results2 .res");

// Select loader and results sections
const loadingIcon = document.querySelector(".loading");
const resultsSection1 = document.querySelector(".results");
const resultsSection2 = document.querySelector(".results1");
const resultsSection3 = document.querySelector(".results2");

// ------------------------------
// FUNCTION: Validate Inputs & Calculate Loan
// ------------------------------
function calculateLoan() {
    // Read values from inputs
    const principal = parseFloat(loanAmountInput.value);
    const interestRate = parseFloat(interestRateInput.value);
    const years = parseFloat(yearsInput.value);

    // Validate: all must be positive and not empty
    if (
        isNaN(principal) || isNaN(interestRate) || isNaN(years) ||
        principal <= 0 || interestRate <= 0 || years <= 0
    ) {
        alert("⚠️ Please enter valid positive numbers for all fields!");
        // Hide results if inputs are invalid
        resultsSection1.style.display = "none";
        resultsSection2.style.display = "none";
        resultsSection3.style.display = "none";
        return;
    }

    // Monthly interest rate
    const monthlyInterestRate = interestRate / 12 / 100;
    const totalMonths = years * 12;

    // EMI formula
    const emi = (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) /
                (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);

    // Total payment and interest
    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - principal;

    // Display results properly formatted
    monthlyPaymentDisplay.textContent = `₹${emi.toFixed(2)}`;
    totalPaymentDisplay.textContent = `₹${totalPayment.toFixed(2)}`;
    totalInterestDisplay.textContent = `₹${totalInterest.toFixed(2)}`;

    // Show results
    resultsSection1.style.display = "flex";
    resultsSection2.style.display = "flex";
    resultsSection3.style.display = "flex";
}

// ------------------------------
// FUNCTION: Show Loading Before Results
// ------------------------------
function showLoading() {
    // Validate inputs before showing loader
    const principal = parseFloat(loanAmountInput.value);
    const interestRate = parseFloat(interestRateInput.value);
    const years = parseFloat(yearsInput.value);

    if (
        isNaN(principal) || isNaN(interestRate) || isNaN(years) ||
        principal <= 0 || interestRate <= 0 || years <= 0
    ) {
        alert("⚠️ Please enter valid positive numbers for all fields!");
        return;
    }

    // Show loader, hide results
    loadingIcon.style.display = "block";
    resultsSection1.style.display = "none";
    resultsSection2.style.display = "none";
    resultsSection3.style.display = "none";

    // Wait 2 seconds, hide loader and show calculated results
    setTimeout(() => {
        loadingIcon.style.display = "none";
        calculateLoan();
    }, 2000);
}

// ------------------------------
// EVENT: When "CALCULATE" is Clicked
// ------------------------------
calculateButton.addEventListener("click", (event) => {
    event.preventDefault(); // Stop form from reloading the page
    showLoading();          // Start loader + calculation
});

// ------------------------------
// INITIAL PAGE LOAD: Hide Loader & Results
// ------------------------------
window.addEventListener("load", () => {
    loadingIcon.style.display = "none";  // Hide loader
    resultsSection1.style.display = "none";
    resultsSection2.style.display = "none";
    resultsSection3.style.display = "none";
});
