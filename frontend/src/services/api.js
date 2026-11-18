const API_BASE = import.meta.env.VITE_API_URL || '';

export const api = {
  /**
   * Fetch all messages from backend
   */
  async getMessages() {
    const res = await fetch(`${API_BASE}/api/messages`, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP Error ${res.status}: Failed to fetch transmissions`);
    }
    return res.json();
  },

  /**
   * Send a new message
   */
  async createMessage(user, text) {
    const res = await fetch(`${API_BASE}/api/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ user, text }),
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP Error ${res.status}: Failed to transmit packet`);
    }
    return res.json();
  },

  /**
   * Delete a message by ID
   */
  async deleteMessage(id) {
    const res = await fetch(`${API_BASE}/api/messages/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error(`Failed to delete message: ${res.status}`);
    }
    return res.json();
  },

  /**
   * Health check
   */
  async checkHealth() {
    const res = await fetch(`${API_BASE}/health/database`);
    if (!res.ok) {
      throw new Error(`Health check failed: ${res.status}`);
    }
    return res.json();
  },
};

