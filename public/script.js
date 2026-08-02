const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Store the conversation history
let conversation = [];

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Add user message to UI and conversation array
  appendMessage('user', userMessage);
  conversation.push({ role: 'user', text: userMessage });
  input.value = '';

  // Show "Thinking..." bot message and keep a reference to it
  const thinkingElement = appendMessage('model', 'Thinking...');
  
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ conversation })
    });

    if (!response.ok) {
      throw new Error('Failed to get response from server.');
    }

    const data = await response.json();
    
    if (data.result) {
      const aiMessage = data.result;
      // Replace "Thinking..." message with the AI's reply
      thinkingElement.textContent = aiMessage;
      // Add model's response to the conversation history
      conversation.push({ role: 'model', text: aiMessage });
    } else {
      throw new Error('Sorry, no response received.');
    }
  } catch (error) {
    // Replace "Thinking..." message with the error message
    thinkingElement.textContent = error.message || 'Sorry, no response received.';
  }
});

// Appends a message to the chat box and returns the DOM element
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
