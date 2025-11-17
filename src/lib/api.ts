/**
 * API Client for Widget Backend
 * Handles authenticated requests with token support
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787';

/**
 * Make an authenticated API request
 */
async function request(
	endpoint: string,
	method: string,
	token: string,
	body?: any
): Promise<Response> {
	const url = `${API_BASE_URL}${endpoint}${token ? `?token=${token}` : ''}`;

	const options: RequestInit = {
		method,
		headers: {
			'Content-Type': 'application/json'
		}
	};

	if (body) {
		options.body = JSON.stringify(body);
	}

	return fetch(url, options);
}

/**
 * API client with token-based authentication
 */
export const api = {
	/**
	 * GET request
	 * @param endpoint - API endpoint (e.g., '/api/widgets/example/123')
	 * @param token - Authentication token
	 */
	get: (endpoint: string, token: string): Promise<Response> => {
		return request(endpoint, 'GET', token);
	},

	/**
	 * POST request
	 * @param endpoint - API endpoint
	 * @param data - Request body
	 * @param token - Authentication token
	 */
	post: (endpoint: string, data: any, token: string): Promise<Response> => {
		return request(endpoint, 'POST', token, data);
	},

	/**
	 * PUT request
	 * @param endpoint - API endpoint
	 * @param data - Request body
	 * @param token - Authentication token
	 */
	put: (endpoint: string, data: any, token: string): Promise<Response> => {
		return request(endpoint, 'PUT', token, data);
	},

	/**
	 * DELETE request
	 * @param endpoint - API endpoint
	 * @param token - Authentication token
	 */
	delete: (endpoint: string, token: string): Promise<Response> => {
		return request(endpoint, 'DELETE', token);
	}
};
