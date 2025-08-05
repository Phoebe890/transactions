import { TransactionAPI } from './api.js';

document.getElementById('transaction-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const transaction = {
        senderAccount: document.getElementById('sender-account').value,
        recipientAccount: document.getElementById('recipient-account').value,
        amount: parseFloat(document.getElementById('amount').value),
        currency: document.getElementById('currency').value,
        transactionReference: document.getElementById('transaction-reference').value,
        description: document.getElementById('description').value
    };

    try {
        const result = await TransactionAPI.create(transaction);
        
        // Show result
        document.getElementById('result-status').textContent = result.status;
        document.getElementById('result-id').textContent = result.id;
        document.getElementById('result-alert').textContent = result.flagged ? 'Yes' : 'No';
        document.getElementById('result-message').textContent = result.flagged ? 
            'Transaction flagged for review' : 'Transaction processed successfully';
        
        document.getElementById('transaction-result').classList.remove('hidden');
    } catch (error) {
        console.error("Transaction failed:", error);
        alert("Transaction failed. Please try again.");
    }
});

// Reset form for new transaction
document.getElementById('new-transaction-btn').addEventListener('click', () => {
    document.getElementById('transaction-form').reset();
    document.getElementById('transaction-result').classList.add('hidden');
});