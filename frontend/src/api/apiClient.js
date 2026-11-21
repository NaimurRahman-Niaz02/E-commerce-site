import { auth } from '../Firebase/firebase.config';

export const API_BASE_URL = 'http://localhost:5000/api';
export const BACKEND_ROOT = 'http://localhost:5000/';

export const getAuthToken = async () => {
    try {
        if (auth && auth.currentUser) {
            return await auth.currentUser.getIdToken();
        }
    } catch (e) {
        console.warn('Could not retrieve Firebase ID token:', e);
    }
    // Fallback for development / mock admin mode
    const devToken = sessionStorage.getItem('admin_token') || localStorage.getItem('admin_token');
    return devToken || null;
};

export const request = async (endpoint, options = {}) => {
    try {
        const token = await getAuthToken();
        const headers = {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...(options.headers || {})
        };

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers,
            ...options
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                data: null,
                error: data.error || data.message || `Request failed with status ${response.status}`,
                status: response.status
            };
        }

        return {
            success: true,
            data,
            error: null,
            status: response.status
        };
    } catch (error) {
        console.error('API request failed:', error);
        return {
            success: false,
            data: null,
            error: 'Unable to connect to the server'
        };
    }
};

export default request;
