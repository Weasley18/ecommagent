import { GoogleGenerativeAI } from '@google/generative-ai';
import { getFullPrompt } from './prompts';
import { AIResponse } from '../types';

// Initialize the Generative AI API
// This should be replaced with a valid API key
const API_KEY = 'YOUR_GOOGLE_GENERATIVE_AI_API_KEY';
const genAI = new GoogleGenerativeAI(API_KEY);

export const processVoiceCommand = async (
  transcript: string,
  currentPage: string,
  availableProducts?: string,
  currentFilters?: string
): Promise<AIResponse> => {
  try {
    // Get the full prompt
    const prompt = getFullPrompt(currentPage, availableProducts, currentFilters);
    
    // Get the Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    // Generate content
    const result = await model.generateContent(prompt + `\nUser query: "${transcript}"`);
    const response = await result.response;
    const text = response.text();
    
    // Parse the response
    try {
      // Remove markdown formatting if present
      const jsonString = text.replace(/```json|```/g, '').trim();
      const parsedResponse = JSON.parse(jsonString);
      return parsedResponse;
    } catch (error) {
      console.error('Failed to parse AI response:', error);
      return {
        intent: 'unknown',
        entities: {},
        response: 'I\'m sorry, I couldn\'t understand that. Could you try again?'
      };
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return {
      intent: 'unknown',
      entities: {},
      response: 'I\'m sorry, I had trouble processing your request. Please try again later.'
    };
  }
};

// Mock function for development without API key
export const mockProcessVoiceCommand = async (
  transcript: string,
  currentPage: string
): Promise<AIResponse> => {
  console.log('Processing voice command:', transcript, 'on page:', currentPage);
  
  const lowerTranscript = transcript.toLowerCase();
  
  // Simple intent detection based on keywords
  if (lowerTranscript.includes('go to') || lowerTranscript.includes('navigate')) {
    if (lowerTranscript.includes('home') || lowerTranscript.includes('intro')) {
      return {
        intent: 'navigate',
        entities: { page: 'home' },
        response: 'Taking you to the home page.'
      };
    } else if (lowerTranscript.includes('cart')) {
      return {
        intent: 'navigate',
        entities: { page: 'cart' },
        response: 'Here\'s your shopping cart.'
      };
    } else if (lowerTranscript.includes('yoga')) {
      return {
        intent: 'navigate',
        entities: { page: 'category', category: 'yoga' },
        response: 'Showing you yoga products.'
      };
    } else if (lowerTranscript.includes('running')) {
      return {
        intent: 'navigate',
        entities: { page: 'category', category: 'running' },
        response: 'Here are our running products.'
      };
    } else if (lowerTranscript.includes('gym')) {
      return {
        intent: 'navigate',
        entities: { page: 'category', category: 'gym' },
        response: 'Showing gym equipment and apparel.'
      };
    } else if (lowerTranscript.includes('checkout') || lowerTranscript.includes('payment')) {
      return {
        intent: 'navigate',
        entities: { page: 'checkout' },
        response: 'Taking you to checkout.'
      };
    }
  } else if (lowerTranscript.includes('add') && lowerTranscript.includes('cart')) {
    return {
      intent: 'cart_action',
      entities: { action: 'add' },
      response: 'Added to your cart.'
    };
  } else if (lowerTranscript.includes('filter') || lowerTranscript.includes('show me')) {
    let color = '';
    if (lowerTranscript.includes('red')) color = 'red';
    if (lowerTranscript.includes('blue')) color = 'blue';
    if (lowerTranscript.includes('black')) color = 'black';
    
    if (color) {
      return {
        intent: 'filter',
        entities: { color },
        response: `Filtering for ${color} items.`
      };
    }
    
    if (lowerTranscript.includes('clear filters')) {
      return {
        intent: 'filter',
        entities: { action: 'clear' },
        response: 'Cleared all filters.'
      };
    }
  }
  
  return {
    intent: 'unknown',
    entities: {},
    response: 'I\'m not sure what you want to do. Could you try again?'
  };
};
