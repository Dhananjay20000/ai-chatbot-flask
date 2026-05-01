/**
 * AI Chatbot - Frontend JavaScript
 * Handles user input, API communication, and UI updates
 */

// Configuration
const CONFIG = {
    API_URL: 'http://localhost:5000/api/chat',
    HEALTH_URL: 'http://localhost:5000/api/health',
    MAX_RETRIES: 3,
    RETRY_DELAY: 1000
};

// DOM Elements
const elements = {
    chatMessages: document.getElementById('chatMessages'),
    userInput: document.getElementById('userInput'),
    sendButton: document.getElementById('sendButton'),
    connectionStatus: document.getElementById('connectionStatus')
};

// State
let state = {
    isConnected: false,
    isProcessing: false
};

// Get current time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Show connection status
function showConnectionStatus(message, type) {
    const statusEl = elements.connectionStatus;
    statusEl.className = 'connection-status';
    
    if (type === 'connected') {
        statusEl.classList.add('connected');
        statusEl.querySelector('span:last-child').textContent = 'Connected to server';
    } else if (type === 'error') {
        statusEl.classList.add('error');
        statusEl.querySelector('span:last-child').textContent = message;
    } else {
        statusEl.querySelector('span:last-child').textContent = message;
    }
}

// Add user message
function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
        </div>
        <span class="message-time">${getCurrentTime()}</span>
    `;
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add bot message
function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    
    const formattedMessage = message
        .split('\n')
        .map(line => `<p>${escapeHtml(line)}</p>`)
        .join('');
    
    messageDiv.innerHTML = `
        <div class="message-content">
            ${formattedMessage}
        </div>
        <span class="message-time">${getCurrentTime()}</span>
    `;
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add typing indicator
function addTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    elements.chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Add error message
function addErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    elements.chatMessages.appendChild(errorDiv);
    scrollToBottom();
}

// Scroll to bottom
function scrollToBottom() {
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// Send to API
async function sendToAPI(message) {
    const response = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
    });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'HTTP error ' + response.status);
    }
    
    return response.json();
}

// Check health
async function checkHealth() {
    try {
        const response = await fetch(CONFIG.HEALTH_URL);
        const data = await response.json();
        return response.ok && data.status === 'healthy';
    } catch {
        return false;
    }
}

// Process message
async function processMessage(message) {
    if (!message.trim()) return;
    if (state.isProcessing) return;
    
    state.isProcessing = true;
    
    try {
        addUserMessage(message);
        elements.userInput.value = '';
        addTypingIndicator();
        
        let lastError;
        for (let attempt = 0; attempt < CONFIG.MAX_RETRIES; attempt++) {
            try {
                const data = await sendToAPI(message);
                removeTypingIndicator();
                
                if (data.success && data.bot_response) {
                    addBotMessage(data.bot_response);
                } else {
                    addErrorMessage('Invalid response from server');
                }
                return;
            } catch (error) {
                lastError = error;
                if (attempt < CONFIG.MAX_RETRIES - 1) {
                    await new Promise(resolve => setTimeout(resolve, CONFIG.RETRY_DELAY));
                }
            }
        }
        
        removeTypingIndicator();
        addErrorMessage(lastError.message || 'Failed to send message. Please try again.');
        
    } catch (error) {
        console.error('Chat error:', error);
        removeTypingIndicator();
        addErrorMessage(error.message || 'An error occurred. Please try again.');
    } finally {
        state.isProcessing = false;
    }
}

// Handle send click
function handleSendClick() {
    const message = elements.userInput.value.trim();
    if (message && !state.isProcessing) {
        processMessage(message);
    }
}

// Handle key press
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSendClick();
    }
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
async function init() {
    console.log('Initializing AI Chatbot...');
    
    const isHealthy = await checkHealth();
    if (isHealthy) {
        state.isConnected = true;
        showConnectionStatus('', 'connected');
        console.log('Connected to API server');
    } else {
        showConnectionStatus('Unable to connect to server', 'error');
        console.warn('Unable to connect to API server');
    }
    
    elements.sendButton.addEventListener('click', handleSendClick);
    elements.userInput.addEventListener('keypress', handleKeyPress);
    elements.userInput.focus();
    
    console.log('AI Chatbot initialized');
}

// Start
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
