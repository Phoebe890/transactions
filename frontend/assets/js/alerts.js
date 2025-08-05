import { AlertAPI } from './api.js';

// State management
let currentPage = 1;
const pageSize = 10;
let allAlerts = [];

document.addEventListener('DOMContentLoaded', async () => {
    await loadAlerts();
    
    // Event listeners
    document.getElementById('refresh-alerts').addEventListener('click', loadAlerts);
    document.getElementById('alert-status-filter').addEventListener('change', loadAlerts);
    document.getElementById('alert-search').addEventListener('input', debounce(searchAlerts, 300));
    document.getElementById('prev-page').addEventListener('click', prevPage);
    document.getElementById('next-page').addEventListener('click', nextPage);
});

async function loadAlerts() {
    const status = document.getElementById('alert-status-filter').value;
    allAlerts = await AlertAPI.getAll(status);
    renderAlerts();
    updatePagination();
}

async function searchAlerts() {
    const query = document.getElementById('alert-search').value.trim();
    if (query.length > 2) {
        allAlerts = await AlertAPI.search(query);
    } else {
        await loadAlerts();
    }
    renderAlerts();
    updatePagination();
}

function renderAlerts() {
    const startIdx = (currentPage - 1) * pageSize;
    const paginatedAlerts = allAlerts.slice(startIdx, startIdx + pageSize);
    
    const tbody = document.querySelector('#alerts-table tbody');
    tbody.innerHTML = paginatedAlerts.map(alert => `
        <tr data-id="${alert.id}">
            <td>${alert.id}</td>
            <td>${alert.transaction.id}</td>
            <td>${alert.transaction.amount} ${alert.transaction.currency}</td>
            <td>${alert.transaction.recipientAccount}</td>
            <td>${new Date(alert.createdDate).toLocaleString()}</td>
            <td><span class="status-badge ${alert.status.toLowerCase()}">${alert.status}</span></td>
            <td class="action-buttons">
                <select class="status-select" data-id="${alert.id}">
                    <option value="OPEN" ${alert.status === 'OPEN' ? 'selected' : ''}>Open</option>
                    <option value="UNDER_REVIEW" ${alert.status === 'UNDER_REVIEW' ? 'selected' : ''}>Under Review</option>
                    <option value="RESOLVED" ${alert.status === 'RESOLVED' ? 'selected' : ''}>Resolved</option>
                </select>
                <button class="btn-view" data-id="${alert.id}">View</button>
            </td>
        </tr>
    `).join('');

    // Add event listeners
    document.querySelectorAll('.status-select').forEach(select => {
        select.addEventListener('change', async (e) => {
            const alertId = e.target.dataset.id;
            const newStatus = e.target.value;
            await AlertAPI.updateStatus(alertId, newStatus);
            await loadAlerts(); // Refresh to show updated status
        });
    });

    document.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const alertId = e.target.dataset.id;
            viewAlertDetails(alertId);
        });
    });
}

function updatePagination() {
    const totalPages = Math.ceil(allAlerts.length / pageSize);
    document.getElementById('page-info').textContent = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage === totalPages || totalPages === 0;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderAlerts();
        updatePagination();
    }
}

function nextPage() {
    const totalPages = Math.ceil(allAlerts.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderAlerts();
        updatePagination();
    }
}

function viewAlertDetails(alertId) {
    const alert = allAlerts.find(a => a.id == alertId);
    if (alert) {
        alert(`
            Alert Details\n
            ID: ${alert.id}\n
            Status: ${alert.status}\n
            Amount: ${alert.transaction.amount} ${alert.transaction.currency}\n
            Recipient: ${alert.transaction.recipientAccount}\n
            Date: ${new Date(alert.createdDate).toLocaleString()}
        `);
    }
}

// Utility function
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}