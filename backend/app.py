"""
AI Chatbot Backend - Python Flask REST API
Simple chatbot with basic NLP responses
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
# Enable CORS for frontend-backend communication
CORS(app)

# Simple response database with patterns and responses
RESPONSE_DATABASE = {
    "greetings": {
        "patterns": ["hello", "hi", "hey", "greetings", "good morning", "good evening"],
        "responses": [
            "Hello! How can I help you today?",
            "Hi there! What can I assist you with?",
            "Hey! Good to see you. How may I help?"
        ]
    },
    "help": {
        "patterns": ["help", "what can you do", "assist", "support"],
        "responses": [
            "I can help you with:\n• Answering questions\n• Providing information\n• Having a conversation\n• And more! Just ask."
        ]
    },
    "thanks": {
        "patterns": ["thank", "thanks", "appreciate", "grateful"],
        "responses": [
            "You're welcome! Happy to help.",
            "No problem! Feel free to ask more questions.",
            "Glad I could help! Any more queries?"
        ]
    },
    "name": {
        "patterns": ["what is your name", "who are you", "your name"],
        "responses": [
            "I'm AI Bot, your friendly chatbot assistant!",
            "You can call me AI Bot. I'm here to help!"
        ]
    },
    "how_are_you": {
        "patterns": ["how are you", "how do you do", "how r u"],
        "responses": [
            "I'm doing great, thank you for asking!",
            "Feeling operational! Ready to chat with you.",
            "I'm fine! Hope you're having a great day."
        ]
    },
    "joke": {
        "patterns": ["tell me a joke", "joke", "funny"],
        "responses": [
            "Why don't scientists trust atoms? Because they make up everything!",
            "What do you call a fake noodle? An impasta!",
            "Why did the scarecrow win an award? He was outstanding in his field!"
        ]
    },
    "bye": {
        "patterns": ["bye", "goodbye", "see you", "later", "exit"],
        "responses": [
            "Goodbye! Take care!",
            "See you later! It was nice chatting!",
            "Bye! Hope to talk again soon!"
        ]
    },
    "weather": {
        "patterns": ["weather", "temperature", "rain", "sunny"],
        "responses": [
            "I don't have real-time weather data, but I hope it's nice wherever you are!",
            "Weather prediction requires an API. Currently, I'm just a simple bot!"
        ]
    },
    "time": {
        "patterns": ["time", "clock", "hour"],
        "responses": [
            "I don't have access to real-time clocks, but I hope you're making the most of your day!"
        ]
    }
}


def get_response(user_message):
    """Simple NLP matching to find appropriate response"""
    user_message = user_message.lower().strip()
    
    # Check for exact matches or patterns
    for category, data in RESPONSE_DATABASE.items():
        for pattern in data["patterns"]:
            if pattern in user_message:
                return random.choice(data["responses"])
    
    # Default responses for unrecognized input
    default_responses = [
        "I'm not sure I understand. Could you rephrase that?",
        "Interesting! Tell me more about that.",
        "I see. What would you like to know?",
        "That's interesting! How can I help you further?",
        "I understand. Let me know if you need any assistance."
    ]
    
    return random.choice(default_responses)


@app.route('/api/chat', methods=['POST'])
def chat():
    """Main chat endpoint - receives user message and returns bot response"""
    try:
        data = request.get_json()
        
        if not data or 'message' not in data:
            return jsonify({
                "error": "Missing 'message' field in request"
            }), 400
        
        user_message = data['message']
        
        if not user_message or not isinstance(user_message, str):
            return jsonify({
                "error": "Invalid message format"
            }), 400
        
        # Get bot response
        bot_response = get_response(user_message)
        
        return jsonify({
            "success": True,
            "user_message": user_message,
            "bot_response": bot_response
        })
    
    except Exception as e:
        return jsonify({
            "error": f"Internal server error: {str(e)}"
        }), 500


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "AI Chatbot API",
        "version": "1.0.0"
    })


@app.route('/', methods=['GET'])
def index():
    """Root endpoint - returns basic info"""
    return jsonify({
        "message": "Welcome to AI Chatbot API",
        "endpoints": {
            "chat": "/api/chat (POST)",
            "health": "/api/health (GET)"
        }
    })


if __name__ == '__main__':
    print("=" * 50)
    print("AI Chatbot Backend Starting...")
    print("=" * 50)
    print("API available at: http://localhost:5000")
    print("Chat endpoint: POST /api/chat")
    print("Health check: GET /api/health")
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
