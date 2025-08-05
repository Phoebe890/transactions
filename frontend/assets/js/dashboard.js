
import { TransactionAPI } from './api.js';
import Chart from 'chart.js/auto';

document.addEventListener('DOMContentLoaded', async () => {
    const transactions = await TransactionAPI.getAll();
    const flagged = await TransactionAPI.getFlagged();
    
    // Update stats
    document.getElementById('total-transactions').textContent = transactions.length;
    document.getElementById('flagged-transactions').textContent = flagged.length;
    
    // Render recent transactions
    const tableBody = document.querySelector('#transactions-table tbody');
    tableBody.innerHTML = transactions.slice(0, 5).map(t => `
        <tr>
            <td>${t.id}</td>
            <td>${t.recipientAccount}</td>
            <td>${t.amount} ${t.currency}</td>
            <td>${new Date(t.transactionDate).toLocaleString()}</td>
            <td>${t.status}</td>
        </tr>
    `).join('');
    
    // Initialize charts
    new Chart(document.getElementById('amountChart'), {
        type: 'bar',
        data: {
            labels: ['<1k', '1k-5k', '5k+'],
            datasets: [{
                label: 'Transactions by Amount',
                data: [
                    transactions.filter(t => t.amount < 1000).length,
                    transactions.filter(t => t.amount >= 1000 && t.amount < 5000).length,
                    transactions.filter(t => t.amount >= 5000).length
                ],
                backgroundColor: ['#4e73df', '#1cc88a', '#e74a3b']
            }]
        }
    });
});