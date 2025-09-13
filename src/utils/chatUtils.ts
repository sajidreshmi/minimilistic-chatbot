// Generate a unique ID for messages and sessions
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// Simulate bot response (replace this with actual API call to your Python backend)
export async function simulateBotResponse(userMessage: string): Promise<string> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  // Simple response logic - replace with your Python backend API call
  const responses = {
    greetings: [
      "Hello! How can I assist you today? 🚀",
      "Hi there! I'm here to help with whatever you need. ✨",
      "Greetings! What would you like to explore today? 🌟",
      "Hey! Ready to dive into some interesting conversations? 💫",
    ],
    questions: [
      "That's an interesting question! Let me think about that... 🤔",
      "Great question! Here's my take on it... 💭",
      "I love curious minds! Here's what I think... 🧠",
      "Excellent inquiry! Allow me to elaborate... 📚",
    ],
    creative: [
      "Let's get creative! Here are some ideas... 🎨",
      "I love brainstorming! How about we explore... 💡",
      "Time to think outside the box! Consider this... 🌈",
      "Creative mode activated! Let me suggest... ✨",
    ],
    general: [
      "I understand what you're saying. Let me provide some insights... 🔍",
      "That's a thoughtful point. Here's my perspective... 💬",
      "I can definitely help with that! Let me explain... 📖",
      "Absolutely! Here's what I can share about that topic... 🚀",
    ],
  };

  const lowerMessage = userMessage.toLowerCase();

  // Determine response category based on keywords
  let category: keyof typeof responses = 'general';
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('greetings')) {
    category = 'greetings';
  } else if (lowerMessage.includes('?') || lowerMessage.includes('what') || lowerMessage.includes('how') || lowerMessage.includes('why') || lowerMessage.includes('when') || lowerMessage.includes('where')) {
    category = 'questions';
  } else if (lowerMessage.includes('creative') || lowerMessage.includes('idea') || lowerMessage.includes('brainstorm') || lowerMessage.includes('imagine')) {
    category = 'creative';
  }

  // Select random response from category
  const categoryResponses = responses[category];
  const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

  // Add some context based on the user's message
  const contextualResponse = addContextualResponse(userMessage, randomResponse);

  return contextualResponse;
}

function addContextualResponse(userMessage: string, baseResponse: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  // Add specific responses for common topics
  if (lowerMessage.includes('weather')) {
    return baseResponse + " Though I can't check the current weather for you, I'd recommend checking a reliable weather app or website for the most accurate forecast! 🌤️";
  }
  
  if (lowerMessage.includes('time')) {
    return baseResponse + " I don't have access to real-time information, but you can check your device's clock for the current time! ⏰";
  }
  
  if (lowerMessage.includes('joke')) {
    const jokes = [
      "Why don't robots ever panic? Because they have nerves of steel! 🤖",
      "What do you call a robot who likes to garden? A plant-droid! 🌱",
      "Why did the AI go to therapy? It had too many deep learning issues! 😄",
    ];
    return baseResponse + " Here's a tech joke for you: " + jokes[Math.floor(Math.random() * jokes.length)];
  }
  
  if (lowerMessage.includes('help')) {
    return baseResponse + " I'm here to chat, answer questions, help brainstorm ideas, or just have an interesting conversation. What would you like to explore? 💪";
  }

  // For longer messages, acknowledge their detail
  if (userMessage.length > 100) {
    return baseResponse + " I appreciate you sharing those details with me. It helps me understand your perspective better! 📝";
  }

  return baseResponse + " Feel free to ask me anything else you're curious about! 😊";
}

// API placeholder function for when you connect your Python backend
export async function sendMessageToBackend(message: string): Promise<string> {
  // This is where you'll make the actual API call to your Python backend
  // Example:
  /*
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to send message to backend');
  }
  
  const data = await response.json();
  return data.response;
  */
  
  // For now, use the simulation
  return simulateBotResponse(message);
}

// Utility function to format session names based on first message
export function generateSessionName(firstMessage: string): string {
  const maxLength = 30;
  let name = firstMessage.trim();
  
  if (name.length > maxLength) {
    name = name.substring(0, maxLength) + '...';
  }
  
  return name || 'New Chat';
}