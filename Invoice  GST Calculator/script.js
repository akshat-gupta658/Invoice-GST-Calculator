// Input Selectors
const invoiceNumInput = document.getElementById('invoice-num');
const invoiceDateInput = document.getElementById('invoice-date');
const companyNameInput = document.getElementById('company-name');
const clientNameInput = document.getElementById('client-name');
const amountInput = document.getElementById('amount');
const gstRateSelect = document.getElementById('gst-rate');
const gstinInput = document.getElementById('gstin');
const gstTypeRadios = document.getElementsByName('gst-type');

// Output Preview Selectors
const resInvNum = document.getElementById('res-inv-num');
const resInvDate = document.getElementById('res-inv-date');
const resCompName = document.getElementById('res-comp-name');
const resClientName = document.getElementById('res-client-name');
const resBase = document.getElementById('res-base');
const resCgst = document.getElementById('res-cgst');
const resSgst = document.getElementById('res-sgst');
const resTotal = document.getElementById('res-total');
const gstinRow = document.getElementById('gstin-row');
const resGstin = document.getElementById('res-gstin');

// Set Today's Date as Default
window.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    invoiceDateInput.value = today;
    calculateGST();
});

function calculateGST() {
    // 1. Update text metadata live
    resInvNum.innerText = invoiceNumInput.value || "---";
    resCompName.innerText = companyNameInput.value || "YOUR COMPANY";
    resClientName.innerText = clientNameInput.value || "CLIENT NAME";

    // Format Date beautifully
    if (invoiceDateInput.value) {
        const d = new Date(invoiceDateInput.value);
        resInvDate.innerText = d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } else {
        resInvDate.innerText = "--/--/----";
    }

    // 2. Financial Calculations
    const amount = parseFloat(amountInput.value) || 0;
    const gstRate = parseFloat(gstRateSelect.value);
    
    let gstType = 'exclusive';
    for (const radio of gstTypeRadios) {
        if (radio.checked) {
            gstType = radio.value;
            break;
        }
    }

    let baseAmount = 0;
    let totalGst = 0;
    let totalAmount = 0;

    if (gstType === 'exclusive') {
        baseAmount = amount;
        totalGst = (amount * gstRate) / 100;
        totalAmount = amount + totalGst;
    } else {
        totalAmount = amount;
        baseAmount = amount / (1 + (gstRate / 100));
        totalGst = totalAmount - baseAmount;
    }

    const cgst = totalGst / 2;
    const sgst = totalGst / 2;

    // Render Financials
    resBase.innerText = `₹${baseAmount.toFixed(2)}`;
    resCgst.innerText = `₹${cgst.toFixed(2)}`;
    resSgst.innerText = `₹${sgst.toFixed(2)}`;
    resTotal.innerText = `₹${totalAmount.toFixed(2)}`;

    // Live GSTIN Toggle
    const gstinValue = gstinInput.value.trim().toUpperCase();
    if (gstinValue.length > 0) {
        gstinRow.style.display = 'block';
        resGstin.innerText = gstinValue;
    } else {
        gstinRow.style.display = 'none';
    }
}

// Global Event Listeners
const inputs = [invoiceNumInput, invoiceDateInput, companyNameInput, clientNameInput, amountInput, gstRateSelect, gstinInput];
inputs.forEach(input => input.addEventListener('input', calculateGST));
gstTypeRadios.forEach(radio => radio.addEventListener('change', calculateGST));