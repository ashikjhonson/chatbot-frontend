// Configuration file for the chatbot frontend
export const config = {
  // Default n8n webhook URL (can be overridden by environment variable)
  n8nWebhookUrl: process.env.REACT_APP_N8N_WEBHOOK_URL || 
    (process.env.NODE_ENV === 'development' 
      ? '/webhook-test/chat'  // Use relative URL for development with proxy
      : 'https://your-n8n-instance.com/webhook/5f1c0c82-0ff9-40c7-9e2e-b1a96ffe24cd'),
  
  // Chat configuration
  chat: {
    maxMessageLength: 1000,
    typingDelay: 1000, // Delay before showing typing indicator
    requestTimeout: 30000, // 30 seconds
  },
  
  // UI configuration
  ui: {
    theme: {
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      backgroundColor: '#f9fafb',
      textColor: '#374151',
    },
    messages: {
      maxWidth: '70%',
      borderRadius: '18px',
    }
  },
  
  // Error messages
  errors: {
    networkError: 'Network error: Unable to connect to the server. Please check your internet connection and n8n webhook URL.',
    serverError: 'Server error: Please try again later.',
    timeoutError: 'Request timeout: The server is taking too long to respond.',
    unknownError: 'An unexpected error occurred. Please try again.',
  }
};

export default config;
