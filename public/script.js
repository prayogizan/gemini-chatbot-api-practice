// DOM Elements: Selecting HTML elements to interact with them via JavaScript
const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// This array stores the entire conversation history.
// We send this array to the backend so the AI remembers past messages.
let conversation = [];

// Listen for the form submission (when user presses Enter or clicks Send)
form.addEventListener('submit', async function (e) {
  e.preventDefault(); // Prevents the page from refreshing on submit

  const userMessage = input.value.trim(); // Get the message and remove extra spaces
  if (!userMessage) return; // Stop if the input is empty

  // 1. Display the user's message on the screen
  appendMessage('user', userMessage);
  
  // 2. Add the user's message to our conversation history array
  conversation.push({ role: 'user', text: userMessage });
  
  // 3. Clear the input field for the next message
  input.value = '';

  // 4. Show a temporary "Thinking..." message while we wait for the AI
  const thinkingElement = appendMessage('model', 'Thinking...');
  
  try {
    // 5. Send a POST request to our backend API (/api/chat)
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json' // Tell the server we are sending JSON data
      },
      // Convert our conversation array into a JSON string to send it in the request body
      body: JSON.stringify({ conversation })
    });

    // Check if the server responded with an error (e.g., 400 or 500 status code)
    if (!response.ok) {
      throw new Error('Failed to get response from server.');
    }

    // Parse the JSON data sent back from the server
    const data = await response.json();
    
    if (data.result) {
      const aiMessage = data.result;
      
      // 6. Update the "Thinking..." message with the actual AI response
      if (typeof marked !== 'undefined') {
        thinkingElement.innerHTML = marked.parse(aiMessage);
      } else {
        thinkingElement.textContent = aiMessage;
      }
      
      // 7. Save the AI's response to the conversation history
      conversation.push({ role: 'model', text: aiMessage });
    } else {
      throw new Error('Sorry, no response received.');
    }
  } catch (error) {
    console.error("Error communicating with AI:", error);
    // If something goes wrong, show the error message on the screen
    thinkingElement.textContent = error.message || 'Sorry, no response received.';
  }
});

// Appends a message to the chat box and returns the DOM element
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  
  if (typeof marked !== 'undefined' && sender === 'model' && text !== 'Thinking...') {
    msg.innerHTML = marked.parse(text);
  } else {
    msg.textContent = text;
  }
  
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

// =========================================
// Theme Toggle Logic
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// SVG paths for sun and moon icons
const sunIcon = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
const moonIcon = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;

// Check local storage for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
  document.body.classList.add('light-theme');
  themeIcon.innerHTML = moonIcon;
}

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  
  if (document.body.classList.contains('light-theme')) {
    themeIcon.innerHTML = moonIcon;
    localStorage.setItem('theme', 'light');
  } else {
    themeIcon.innerHTML = sunIcon;
    localStorage.setItem('theme', 'dark');
  }
});
