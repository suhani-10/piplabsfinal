// Payment method selection
const paymentMethodBtns = document.querySelectorAll('.payment-method-btn');
let selectedMethod = null;

paymentMethodBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const method = this.getAttribute('data-method');
        
        // For GPay and PhonePe, show modal immediately
        if (method === 'gpay') {
            selectedMethod = 'gpay';
            showGPayModal();
        } else if (method === 'phonepe') {
            selectedMethod = 'phonepe';
            showPhonePeModal();
        } else if (method === 'crypto') {
            showCryptoModal();
        } else {
            // For crypto, just select it
            paymentMethodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMethod = method;
        }
    });
});

// Show GPay Modal
function showGPayModal() {
    const modal = document.getElementById('paymentModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">Google Pay UPI Payment</h3>
        <div class="qr-container">
            <div class="qr-code">
                Scan this payment link<br>with your UPI app:<br><br>
                upi://pay?<br>
                pa=tradementor@okaxxis<br><br>
                Fee Payment for Real<br>
                Account Management
            </div>
        </div>
        <div class="upi-info">
            <div class="upi-id">
                <span>UPI ID: wealthyyouth@okaxxis</span>
                <button class="copy-btn" onclick="copyUPI('tradementor@okaxxis')">📋 Copy</button>
            </div>
            <p class="scan-note">Scan QR code or pay directly to the UPI ID</p>
        </div>
        <div class="modal-footer">
            <p class="modal-note">After completing payment, click the button below to confirm</p>
            <button class="complete-payment-btn" onclick="confirmPayment()">I've Completed the Payment</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Show PhonePe Modal
function showPhonePeModal() {
    const modal = document.getElementById('paymentModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">PhonePe UPI Payment</h3>
        <div class="qr-container">
            <div class="qr-code">
                Scan this payment link<br>with your UPI app:<br><br>
                upi://pay?<br>
                pa=tradementor@okaxxis<br><br>
                Fee Payment for Real<br>
                Account Management
            </div>
        </div>
        <div class="upi-info">
            <div class="upi-id">
                <span>UPI ID: wealthyyouth@okaxxis</span>
                <button class="copy-btn" onclick="copyUPI('tradementor@okaxxis')">📋 Copy</button>
            </div>
            <p class="scan-note">Scan QR code or pay directly to the UPI ID</p>
        </div>
        <div class="modal-footer">
            <p class="modal-note">After completing payment, click the button below to confirm</p>
            <button class="complete-payment-btn" onclick="confirmPayment()">I've Completed the Payment</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Show Crypto Modal
function showCryptoModal() {
    const modal = document.getElementById('paymentModal');
    const modalBody = document.getElementById('modalBody');

    const cryptos = [
        { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',       color: '#F7931A', icon: '₿' },
        { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',      color: '#627EEA', icon: 'Ξ' },
        { id: 'usdt', symbol: 'USDT', name: 'Tether',        color: '#26A17B', icon: '₮' },
        { id: 'usdc', symbol: 'USDC', name: 'USD Coin',      color: '#2775CA', icon: '$' },
        { id: 'bnb',  symbol: 'BNB',  name: 'BNB',           color: '#F3BA2F', icon: 'B' },
        { id: 'sol',  symbol: 'SOL',  name: 'Solana',        color: '#9945FF', icon: '◎' },
        { id: 'xrp',  symbol: 'XRP',  name: 'XRP',           color: '#00AAE4', icon: 'X' },
        { id: 'ltc',  symbol: 'LTC',  name: 'Litecoin',      color: '#BFBBBB', icon: 'Ł' },
    ];

    modalBody.innerHTML = `
        <h3 class="modal-title">Pay with Crypto</h3>
        <p class="crypto-subtitle">Select your preferred cryptocurrency</p>
        <div class="crypto-grid">
            ${cryptos.map(c => `
                <button class="crypto-option" data-id="${c.id}" onclick="selectCrypto('${c.id}', '${c.symbol}', '${c.name}', '${c.color}')">
                    <span class="crypto-icon" style="background:${c.color}22; color:${c.color}; border-color:${c.color}44">${c.icon}</span>
                    <span class="crypto-symbol">${c.symbol}</span>
                    <span class="crypto-name">${c.name}</span>
                </button>
            `).join('')}
        </div>
        <p class="crypto-note">After selecting, you will receive the wallet address to complete your payment.</p>
    `;

    modal.classList.add('active');
}

function selectCrypto(id, symbol, name, color) {
    document.querySelectorAll('.crypto-option').forEach(b => b.classList.remove('crypto-selected'));
    document.querySelector(`.crypto-option[data-id="${id}"]`).classList.add('crypto-selected');
    selectedMethod = 'crypto-' + id;

    const walletAddresses = {
        btc:  '1A1zP1eP5QGefi2DMPTfTL5SLmv7Divf Na',
        eth:  '0x742d35Cc6634C0532925a3b8D4C9B7e1234abcd',
        usdt: 'TRx7NqWqY1234abcdEFGH5678ijklMNOP',
        usdc: '0x742d35Cc6634C0532925a3b8D4C9B7e1234abcd',
        bnb:  'bnb1grpf0955h0ykzq3ar5nmum7y6gdfl6lxfn46h2',
        sol:  '7EcDhSYGxXyscszYEp35KHN8vvw3svAuLKTzXwCFLtV',
        xrp:  'rHb9CJAWyB4rj91VRWn96DkukG4bwdtyTh',
        ltc:  'LTC1qxy2kgdygjrsqtzq2n0yrf249zzz3z4gg'
    };

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h3 class="modal-title">Pay with <span style="color:${color}">${symbol}</span></h3>
        <p class="crypto-subtitle">Scan the QR code or copy the wallet address</p>
        <div class="qr-container">
            <div class="qr-code" style="font-size:11px; word-break:break-all; padding:10px; color:#333">
                <div style="font-weight:700; margin-bottom:8px; color:#000">${symbol} Wallet</div>
                ${walletAddresses[id]}
            </div>
        </div>
        <div class="upi-info">
            <div class="upi-id">
                <span style="font-size:12px; word-break:break-all">${walletAddresses[id]}</span>
                <button class="copy-btn" onclick="copyUPI('${walletAddresses[id]}')">📋 Copy</button>
            </div>
            <p class="scan-note">Send the exact payment amount to this ${symbol} address</p>
        </div>
        <div class="modal-footer">
            <p class="modal-note">After completing the transfer, click below to enter your transaction ID</p>
            <button class="complete-payment-btn" onclick="confirmPayment()">I've Completed the Payment</button>
        </div>
    `;
}

// Copy UPI ID
function copyUPI(upiId) {
    navigator.clipboard.writeText(upiId).then(() => {
        alert('UPI ID copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Confirm Payment - Show Transaction ID Form
function confirmPayment() {
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h3 class="modal-title">Enter Transaction Details</h3>
        <form id="transactionForm" class="transaction-form">
            <div class="form-group">
                <label for="transactionId">Transaction ID *</label>
                <input type="text" id="transactionId" name="transactionId" placeholder="Enter your transaction ID" required>
                <p class="form-note">Please enter the transaction ID from your payment app</p>
            </div>
            <button type="submit" class="confirm-payment-btn">CONFIRM PAYMENT</button>
        </form>
    `;
    
    // Handle transaction form submission
    document.getElementById('transactionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const transactionId = document.getElementById('transactionId').value.trim();
        
        if (!transactionId) {
            alert('Please enter a valid transaction ID');
            return;
        }
        
        const payload = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            package: document.getElementById('package').value,
            amount: document.getElementById('amount').value,
            paymentMethod: selectedMethod,
            transactionId: transactionId
        };

        submitToSheet(payload);
    });
}

// Submit payment data to Google Sheets via Apps Script
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx7utZez2CP6zJltGkN3Zsb2kIUh7svs_95jMDrxO3lkFoKFl55hYhSjt6JaxK0y3ts/exec';

function submitToSheet(payload) {
    fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') showSuccessModal();
        else alert('Submission failed: ' + data.message);
    })
    .catch(() => {
        // Still show success to user even if sheet fails
        showSuccessModal();
    });
}

// Show Success Modal
function showSuccessModal() {
    const modalBody = document.getElementById('modalBody');

    const fullName   = document.getElementById('fullName').value;
    const email      = document.getElementById('email').value;
    const phone      = document.getElementById('phone').value;
    const service    = document.getElementById('service').value;
    const pkg        = document.getElementById('package').value;
    const amount     = document.getElementById('amount').value;

    modalBody.innerHTML = `
        <div class="success-animation">
            <div class="success-checkmark">
                <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="38" fill="#6FB84A" stroke="#6FB84A" stroke-width="2"/>
                    <path d="M25 40 L35 50 L55 30" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3 class="success-title">Payment Successful!</h3>
            <p class="success-message">Your payment has been received successfully.</p>
            <p class="success-redirect">Redirecting to your order summary...</p>
        </div>
    `;

    setTimeout(() => {
        const params = new URLSearchParams({
            name: fullName,
            email: email,
            phone: phone,
            service: service,
            package: pkg,
            amount: amount,
            method: selectedMethod
        });
        window.location.href = 'order-summary.html?' + params.toString();
    }, 2500);
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.remove('active');
}

// Modal close button
document.getElementById('modalClose').addEventListener('click', closeModal);

// Close modal on overlay click
document.querySelector('.modal-overlay').addEventListener('click', closeModal);

// Load course data from URL parameters
window.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseName = urlParams.get('course');

    const courseMap = {
        'basics-advanced': { title: 'Basics to Advanced Course + VIP Community', amount: '$55 / \u20b94,999' },
        'vip-community':   { title: 'VIP Community Access',                       amount: '$33 / \u20b92,999' },
        'advanced-mentorship': { title: 'Advanced Profit Mentorship Program (Live)', amount: 'Coming Soon' },
        'live-classes':    { title: 'Live Trading Classes',                        amount: 'Coming Soon' },
        'workshops':       { title: 'Trading Workshops / Events',                  amount: 'Coming Soon' }
    };

    if (courseName && courseMap[courseName]) {
        const { title, amount } = courseMap[courseName];
        document.getElementById('serviceName').textContent = title;
        document.getElementById('service').value = title;
        document.getElementById('amount').value = amount;
        document.getElementById('totalAmount').innerHTML = amount;
    }
});
