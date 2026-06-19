const API_BASE_URL = 'http://localhost:5000/api/tasks';

/**
 * Helper to handle fetch responses and reject on HTTP errors
 */
const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    // Collect specific validation errors if returned, otherwise use generic message
    const error = new Error(data.message || 'API request failed');
    error.errors = data.errors || null;
    throw error;
  }
  return data;
};

export const api = {
  /**
   * Fetch all tasks with optional search, priority filter, status filter, and sorting
   */
  async getTasks({ search = '', priority = '', status = '', sort = '' } = {}) {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (priority && priority !== 'all') params.append('priority', priority);
    if (status && status !== 'all') params.append('status', status);
    if (sort) params.append('sort', sort);

    const url = `${API_BASE_URL}?${params.toString()}`;
    const response = await fetch(url);
    return handleResponse(response);
  },

  /**
   * Fetch aggregate task statistics
   */
  async getStats() {
    const response = await fetch(`${API_BASE_URL}/stats`);
    return handleResponse(response);
  },

  /**
   * Create a new task
   */
  async createTask(taskData) {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    return handleResponse(response);
  },

  /**
   * Update task fields (can be partial fields like status, or complete task edit)
   */
  async updateTask(id, taskData) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    return handleResponse(response);
  },

  /**
   * Delete a task by ID
   */
  async deleteTask(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },
};
