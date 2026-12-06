
import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(20);

  // Convert input values into numbers
  const principal = Number(loanAmount);
  const annualRate = Number(interestRate);
  const years = Number(loanTenure);
  
  const isValid=
  loanAmount!=="" && interestRate!=="" && loanTenure!=="" &&
  Number.isFinite(principal) && Number.isFinite(annualRate) && Number.isFinite(years) &&
  principal > 0 && annualRate >= 0 && annualRate <= 100 && years >=1 && years <=30;

  // Convert annual interest into monthly interest
  const monthlyRate = annualRate / 12 / 100;

  // Total number of monthly payments
  const months = years * 12;

  // Calculate EMI
  let emi = 0;

  if (isValid) {
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      emi =
        (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }
  }

  // Calculate total payment and interest
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  // Format Indian currency
  const formatCurrency = (amount) =>
    amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  return (

     <div className="app-container">
      <div className="calculator-card">
        <div className="header">
          <h1>Loan EMI Calculator</h1>
          <p>Plan your loan repayments with confidence.</p>
        </div>

        <div className="calculator-content">
          <div className="input-section">
            <h2>Loan Details</h2>

            <div className="input-group">
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                min="1"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Interest Rate (% per year)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Loan Tenure (Years)</label>
              <input
                type="number"
                min="1"
                max="30"
                value={loanTenure}
                onChange={(e) => setLoanTenure(e.target.value)}
              />
            </div>

            {!isValid && (
              <p className="error-message">
                Please enter valid loan details.
                Amount must be positive, interest must be
                between 0 and 100%, and tenure must be
                between 1 and 30 years.
              </p>
            )}
          </div>

          <div className="results-section">
            <h2>Your EMI Summary</h2>

            {isValid ? (
              <div className="results-grid">
                <div className="result-card primary-result">
                  <p>Monthly EMI</p>
                  <h3>{formatCurrency(emi)}</h3>
                </div>

                <div className="result-card">
                  <p>Total Interest</p>
                  <h3>{formatCurrency(totalInterest)}</h3>
                </div>

                <div className="result-card">
                  <p>Total Payment</p>
                  <h3>{formatCurrency(totalPayment)}</h3>
                </div>
              </div>
            ) : (
              <p className="error-message">
                Correct your inputs to view the EMI summary.
              </p>
            )}
          </div>
        </div>

        <div className="footer">
          <p>Loan EMI Calculator | Built with React</p>
        </div>
      </div>
    </div>
  );
}

export default App;

