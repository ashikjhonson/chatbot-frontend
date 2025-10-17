import axios from 'axios';
import config from '../config/config';

const N8N_WEBHOOK_URL = config.n8nWebhookUrl;

export const sendMessage = async (message, sessionId) => {
  try {
    const response = await axios.post(N8N_WEBHOOK_URL, {
      message: message,
      sessionId: sessionId,
      timestamp: new Date().toISOString()
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: config.chat.requestTimeout
    });

    // Handle different response formats from n8n
    if (response.data) {
      // If the response has a direct message field (from our modified workflow)
      if (response.data.message) {
        return { message: response.data.message };
      }
      // If the response has a text field
      if (response.data.text) {
        return { message: response.data.text };
      }
      // If the response has a response field
      if (response.data.response) {
        return { message: response.data.response };
      }
      // If the response is a string
      if (typeof response.data === 'string') {
        return { message: response.data };
      }
      // If the response has an output field (common in n8n)
      if (response.data.output) {
        return { message: response.data.output };
      }
      // If the response has a data field
      if (response.data.data) {
        return { message: response.data.data };
      }
      // If the response has an array with the first item containing the message
      if (Array.isArray(response.data) && response.data.length > 0) {
        const firstItem = response.data[0];
        if (firstItem.message) {
          return { message: firstItem.message };
        }
        if (firstItem.output) {
          return { message: firstItem.output };
        }
        if (firstItem.text) {
          return { message: firstItem.text };
        }
      }
    }

    // Fallback: return the entire response data as string
    return { message: JSON.stringify(response.data) || 'No response received' };
  } catch (error) {
    console.error('Error sending message to n8n:', error);
    
    if (error.response) {
      // Server responded with error status
      throw new Error(`${config.errors.serverError} (${error.response.status})`);
    } else if (error.request) {
      // Request was made but no response received
      if (error.code === 'ECONNABORTED') {
        throw new Error(config.errors.timeoutError);
      }
      throw new Error(config.errors.networkError);
    } else {
      // Something else happened
      throw new Error(config.errors.unknownError);
    }
  }
};

export default sendMessage;
