// Elements
        const chatButton = document.getElementById('chatButton');
        const chatWindow = document.getElementById('chatWindow');
        const minimizeBtn = document.getElementById('minimizeBtn');
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendButton');
        const chatMessages = document.getElementById('chatMessages');
        const typingIndicator = document.getElementById('typingIndicator');
        const notificationBadge = document.getElementById('notificationBadge');

        // Toggle Chat Window
        chatButton.addEventListener('click', function() {
            chatWindow.classList.toggle('show');
            chatButton.classList.toggle('active');
            
            if (chatWindow.classList.contains('show')) {
                chatInput.focus();
                notificationBadge.style.display = 'none';
            }
        });

        // Minimize Chat
        minimizeBtn.addEventListener('click', function() {
            chatWindow.classList.remove('show');
            chatButton.classList.remove('active');
        });

        // Send Message
        function sendMessage() {
            const message = chatInput.value.trim();
            
            if (message === '') return;
            
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Show typing indicator
            showTypingIndicator();
            
            // Simulate bot response
            setTimeout(() => {
                hideTypingIndicator();
                respondToMessage(message);
            }, 1500 + Math.random() * 1000);
        }

        // Add Message to Chat
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            
            const time = new Date().toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            if (sender === 'bot') {
                messageDiv.innerHTML = `
                    <div class="message-avatar">🏥</div>
                    <div class="message-content">
                        <div class="message-bubble">${text}</div>
                        <div class="message-time">${time}</div>
                    </div>
                `;
            } else {
                messageDiv.innerHTML = `
                    <div class="message-avatar">👤</div>
                    <div class="message-content">
                        <div class="message-bubble">${text}</div>
                        <div class="message-time">${time}</div>
                    </div>
                `;
            }
            
            // Insert before typing indicator parent
            const typingParent = typingIndicator.closest('.message');
            chatMessages.insertBefore(messageDiv, typingParent);
            
            // Scroll to bottom
            scrollToBottom();
        }

        // Bot Response Logic
        function respondToMessage(message) {
            const lowerMessage = message.toLowerCase();
            let response = '';
            
            if (lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
                response = "I can help you book an appointment! Which doctor or specialty would you like to see? We have Cardiology, Neurology, Pediatrics, and more.";
            } else if (lowerMessage.includes('doctor') || lowerMessage.includes('find')) {
                response = "We have 24 experienced doctors across various specialties. Would you like to see:\n• Cardiologists\n• Neurologists\n• Pediatricians\n• General Practitioners";
            } else if (lowerMessage.includes('symptom') || lowerMessage.includes('sick') || lowerMessage.includes('pain')) {
                response = "I'm here to help! Please describe your symptoms in detail. Note: For emergencies, please call 911 or visit the nearest emergency room immediately.";
            } else if (lowerMessage.includes('record') || lowerMessage.includes('history')) {
                response = "To access your medical records, please log in to your patient portal. Would you like me to guide you through the process?";
            } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
                response = "Hello! I'm here to assist you with your healthcare needs. How can I help you today?";
            } else if (lowerMessage.includes('thank')) {
                response = "You're welcome! Is there anything else I can help you with?";
            } else if (lowerMessage.includes('emergency')) {
                response = "⚠️ For medical emergencies, please call 911 immediately or visit your nearest emergency room. This chat is for non-emergency inquiries only.";
            } else {
                response = "I understand you're asking about: \"" + message + "\". Let me help you with that. Could you provide more details so I can assist you better?";
            }
            
            addMessage(response, 'bot');
        }

        // Quick Reply
        function sendQuickReply(text) {
            addMessage(text, 'user');
            showTypingIndicator();
            
            setTimeout(() => {
                hideTypingIndicator();
                respondToMessage(text);
            }, 1500);
        }

        // Show Typing Indicator
        function showTypingIndicator() {
            typingIndicator.classList.add('show');
            scrollToBottom();
        }

        // Hide Typing Indicator
        function hideTypingIndicator() {
            typingIndicator.classList.remove('show');
        }

        // Scroll to Bottom
        function scrollToBottom() {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Event Listeners
        sendButton.addEventListener('click', sendMessage);
        
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Enable/Disable Send Button
        chatInput.addEventListener('input', function() {
            sendButton.disabled = chatInput.value.trim() === '';
        });

        // Initialize
        sendButton.disabled = true;
        scrollToBottom();

        // Simulate new message notification when chat is closed
        setInterval(() => {
            if (!chatWindow.classList.contains('show')) {
                const random = Math.random();
                if (random > 0.7) {
                    const currentCount = parseInt(notificationBadge.textContent) || 0;
                    notificationBadge.textContent = currentCount + 1;
                    notificationBadge.style.display = 'flex';
                }
            }
        }, 30000); // Every 30 seconds