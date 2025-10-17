import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { sendMessage } from '../services/chatService';
import config from '../config/config';
import './ChatInterface.css';

const ChatInterface = () => {
  // Generate a unique sessionId for this chat session
  const [sessionId] = useState(() => {
    // Try to get existing sessionId from localStorage, or generate a new one
    const existingSessionId = localStorage.getItem('chatSessionId');
    if (existingSessionId) {
      return existingSessionId;
    }
    // Generate a new sessionId with timestamp and random string
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('chatSessionId', newSessionId);
    return newSessionId;
  });

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your customer support assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;
    
    // Validate message length
    if (inputMessage.length > config.chat.maxMessageLength) {
      alert(`Message too long. Please keep it under ${config.chat.maxMessageLength} characters.`);
      return;
    }

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await sendMessage(inputMessage, sessionId);
      const botResponse = response.message || response.text || 'Sorry, I encountered an error.';
      
      // Start typing effect
      setTypingMessage('');
      typeMessage(botResponse, () => {
        const botMessage = {
          id: Date.now() + 1,
          text: botResponse,
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setTypingMessage('');
      });
    } catch (error) {
      console.error('Error sending message:', error);
      const errorResponse = 'Sorry, I encountered an error. Please try again.';
      
      // Start typing effect for error message
      setTypingMessage('');
      typeMessage(errorResponse, () => {
        const errorMessage = {
          id: Date.now() + 1,
          text: errorResponse,
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
        setTypingMessage('');
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatBotMessage = (text) => {
    // Convert markdown-like formatting to HTML
    let formattedText = text
      // Bold text **text** or __text__
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.*?)__/g, '<strong>$1</strong>')
      // Italic text *text* or _text_
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      // Code blocks ```code```
      .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
      // Inline code `code`
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Line breaks
      .replace(/\n/g, '<br>')
      // Bullet points
      .replace(/^[\s]*[-•]\s+(.+)$/gm, '<li>$1</li>')
      // Numbered lists
      .replace(/^[\s]*\d+\.\s+(.+)$/gm, '<li>$1</li>')
      // Wrap consecutive <li> elements in <ul>
      .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
      // Clean up multiple <ul> tags
      .replace(/<\/ul>\s*<ul>/g, '')
      // Links [text](url)
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    return formattedText;
  };

  const typeMessage = (text, callback) => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setTypingMessage(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        callback();
      }
    }, 20); // Adjust speed as needed
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="bot-avatar">
            <Bot size={24} />
          </div>
          <div className="chat-header-info">
            <h2>Customer Support</h2>
            <p>Online now</p>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-avatar">
              {message.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className="message-content">
              <div 
                className="message-text"
                dangerouslySetInnerHTML={{
                  __html: message.sender === 'bot' ? formatBotMessage(message.text) : message.text
                }}
              />
              <div className="message-time">{formatTime(message.timestamp)}</div>
            </div>
          </div>
        ))}
        
        {isLoading && !typingMessage && (
          <div className="message bot-message">
            <div className="message-avatar">
              <Bot size={16} />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <Loader2 size={16} className="animate-spin" />
                <span>Typing...</span>
              </div>
            </div>
          </div>
        )}
        
        {typingMessage && (
          <div className="message bot-message">
            <div className="message-avatar">
              <Bot size={16} />
            </div>
            <div className="message-content">
              <div 
                className="message-text typing-message"
                dangerouslySetInnerHTML={{
                  __html: formatBotMessage(typingMessage)
                }}
              />
              <div className="typing-cursor">|</div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSendMessage}>
        <div className="chat-input-container">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message here..."
            className="chat-input"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="send-button"
            disabled={!inputMessage.trim() || isLoading}
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;
