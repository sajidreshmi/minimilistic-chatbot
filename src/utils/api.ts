// API configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  endpoints: {
    chat: '/api/chat',
    health: '/api/health',
  },
  timeout: 30000, // 30 seconds
};

// API Error class
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public statusText?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_CONFIG.baseUrl}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
  config.signal = controller.signal;

  try {
    const response = await fetch(url, config);
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status,
        response.statusText
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new ApiError('Request timeout');
      }
      throw new ApiError(`Network error: ${error.message}`);
    }
    
    throw new ApiError('Unknown error occurred');
  }
}

// Chat API functions
export interface ChatRequest {
  message: string;
  sessionId?: string;
  context?: {
    previousMessages?: Array<{
      role: 'user' | 'assistant';
      content: string;
      timestamp: string;
    }>;
    userPreferences?: Record<string, any>;
  };
}

export interface ChatResponse {
  response: string;
  sessionId: string;
  timestamp: string;
  metadata?: {
    model?: string;
    tokens_used?: number;
    response_time?: number;
  };
}

// Send message to Python backend
export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  return apiRequest<ChatResponse>(API_CONFIG.endpoints.chat, {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

// Health check endpoint
export interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  version?: string;
  uptime?: number;
}

export async function checkBackendHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>(API_CONFIG.endpoints.health);
}

// Utility function to test backend connection
export async function testBackendConnection(): Promise<boolean> {
  try {
    const health = await checkBackendHealth();
    return health.status === 'healthy';
  } catch (error) {
    console.error('Backend connection test failed:', error);
    return false;
  }
}

// Wrapper function for chat messages with fallback to simulation
export async function sendMessageWithFallback(
  message: string,
  sessionId?: string,
  previousMessages?: Array<{ role: 'user' | 'assistant'; content: string; timestamp: string }>
): Promise<string> {
  try {
    // First, test if backend is available
    const backendAvailable = await testBackendConnection();
    
    if (backendAvailable) {
      const response = await sendChatMessage({
        message,
        sessionId,
        context: {
          previousMessages,
        },
      });
      return response.response;
    } else {
      // Fallback to simulation
      console.warn('Backend not available, using simulation');
      const { simulateBotResponse } = await import('./chatUtils');
      return simulateBotResponse(message);
    }
  } catch (error) {
    console.error('Error sending message to backend, using simulation:', error);
    
    // Fallback to simulation if backend fails
    const { simulateBotResponse } = await import('./chatUtils');
    return simulateBotResponse(message);
  }
}

// Environment check utility
export function getApiEnvironment() {
  return {
    baseUrl: API_CONFIG.baseUrl,
    isProduction: process.env.NODE_ENV === 'production',
    isDevelopment: process.env.NODE_ENV === 'development',
    hasCustomApiUrl: !!process.env.NEXT_PUBLIC_API_BASE_URL,
  };
}

// Example usage and setup instructions
export const BACKEND_SETUP_INSTRUCTIONS = `
To connect your Python backend:

1. Set up your Python backend with the following endpoints:
   - POST ${API_CONFIG.endpoints.chat} - Main chat endpoint
   - GET ${API_CONFIG.endpoints.health} - Health check endpoint

2. Set the API base URL in your environment:
   - Create a .env.local file in your project root
   - Add: NEXT_PUBLIC_API_BASE_URL=http://your-backend-url:port

3. Your Python backend should accept requests in this format:
   POST ${API_CONFIG.endpoints.chat}
   {
     "message": "string",
     "sessionId": "string (optional)",
     "context": {
       "previousMessages": [
         {
           "role": "user|assistant",
           "content": "string",
           "timestamp": "ISO string"
         }
       ],
       "userPreferences": {}
     }
   }

4. And respond with:
   {
     "response": "string",
     "sessionId": "string",
     "timestamp": "ISO string",
     "metadata": {
       "model": "string (optional)",
       "tokens_used": number (optional),
       "response_time": number (optional)
     }
   }

5. Health check endpoint should respond with:
   {
     "status": "healthy|unhealthy",
     "timestamp": "ISO string",
     "version": "string (optional)",
     "uptime": number (optional)
   }
`;

export default {
  sendChatMessage,
  checkBackendHealth,
  testBackendConnection,
  sendMessageWithFallback,
  getApiEnvironment,
  BACKEND_SETUP_INSTRUCTIONS,
};