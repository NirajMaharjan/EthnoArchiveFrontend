const API_BASE = 'http://localhost:8000/api';

export const api = {
  login: async (username: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE}/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      // Always try to parse JSON response, regardless of status code
      const data = await response.json();
      
      // backend already handles success/error logic in the response body
      // So we don't need to check response.ok - just return the data
      return data;
      
    } catch (error) {
      console.error('Network/Parse error:', error);
      
      // Only catch actual network errors or JSON parsing errors
      if (error instanceof SyntaxError) {
        return { success: false, error: 'Invalid response from server' };
      } else if (error instanceof TypeError && error.message.includes('fetch')) {
        return { success: false, error: 'Unable to connect to server' };
      } else {
        return { success: false, error: 'Network error occurred' };
      }
    }
  },


register: async (username: string, email: string, password: string) => {
  try {
    const response = await fetch(`${API_BASE}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    
    // Always try to parse JSON response, regardless of status code
    const data = await response.json();
    
    // Let backend handle success/error logic in response body
    return data;
    
  } catch (error) {
    console.error('Network/Parse error during registration:', error);
    
    if (error instanceof SyntaxError) {
      return { success: false, error: 'Invalid response from server' };
    } else if (error instanceof TypeError && (error as Error).message.includes('fetch')) {
      return { success: false, error: 'Unable to connect to server' };
    } else {
      return { success: false, error: 'Network error occurred during registration' };
    }
  }
},

uploadAudio: async (file: File, token: string) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${API_BASE}/upload-audio/`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    
    // Try to parse JSON response
    const data = await response.json();
    
    // Let backend handle success/error logic
    return data;
    
  } catch (error) {
    console.error('Network/Parse error during audio upload:', error);
    
    if (error instanceof SyntaxError) {
      return { success: false, error: 'Invalid response from server' };
    } else if (error instanceof TypeError && (error as Error).message.includes('fetch')) {
      return { success: false, error: 'Unable to connect to server' };
    } else if (error instanceof Error && error.name === 'AbortError') {
      return { success: false, error: 'Upload was cancelled or timed out' };
    } else {
      return { success: false, error: 'Network error during file upload' };
    }
  }
},

uploadAndProcessAudio: async (file: File, token: string) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${API_BASE}/upload-and-process/`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    
    // Try to parse JSON response
    const data = await response.json();
    
    // Let backend handle success/error logic
    return data;
    
  } catch (error) {
    console.error('Network/Parse error during audio processing:', error);
    
    if (error instanceof SyntaxError) {
      return { success: false, error: 'Invalid response from server' };
    } else if (error instanceof TypeError && (error as Error).message.includes('fetch')) {
      return { success: false, error: 'Unable to connect to server' };
    } else if (error instanceof Error && error.name === 'AbortError') {
      return { success: false, error: 'Processing was cancelled or timed out' };
    } else {
      return { success: false, error: 'Network error during audio processing' };
    }
  }
},

  getProcessingResults: async (archiveId: number, token: string) => {
    try {
      const response = await fetch(`${API_BASE}/results/${archiveId}/`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      console.error('Get results error:', error);
      return { success: false, error: 'Network error occurred' };
    }
  },

  getArchivesFeed: async (limit = 20) => {
    try {
      const response = await fetch(`${API_BASE}/archives/feed/?limit=${limit}`, {
        method: 'GET'
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Get archives feed error:', error);
      return { success: false, error: 'Network error occurred' };
    }
  },

  getUserArchives: async (token: string, limit = 50) => {
    try {
      const response = await fetch(`${API_BASE}/archives/user/?limit=${limit}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Get user archives error:', error);
      return { success: false, error: 'Network error occurred' };
    }
  },

  deleteArchive: async (archiveId: number, token: string) => {
    try {
      const response = await fetch(`${API_BASE}/archives/${archiveId}/delete/`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Delete archive error:', error);
      return { success: false, error: 'Network error occurred' };
    }
  }
};
