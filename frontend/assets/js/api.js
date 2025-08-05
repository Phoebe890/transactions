const API_BASE = "http://localhost:8080/api";

export class TransactionAPI {
    static async create(transaction) {
        const res = await fetch(`${API_BASE}/transactions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(transaction)
        });
        return await res.json();
    }

    static async getFlagged() {
        const res = await fetch(`${API_BASE}/transactions/flagged`);
        return await res.json();
    }
}

export class AlertAPI {
    static async getOpen() {
        const res = await fetch(`${API_BASE}/alerts/open`);
        return await res.json();
    }

    static async updateStatus(id, status, notes = '') {
        const res = await fetch(`${API_BASE}/alerts/${id}?status=${status}&notes=${encodeURIComponent(notes)}`, {
            method: 'PUT'
        });
        return await res.json();
    }

    static async search(query) {
        const res = await fetch(`${API_BASE}/alerts/search?query=${encodeURIComponent(query)}`);
        return await res.json();
    }
}