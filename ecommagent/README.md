# Voix Nova - Voice-Controlled E-Commerce for Gym Apparel

Voix Nova is a modern e-commerce platform for gym and fitness apparel featuring a sophisticated AI voice assistant for navigation and shopping. The application enables users to browse products, apply filters, add items to cart, and complete checkout—all using voice commands.

## Features

- **Voice-controlled navigation** - Navigate through all pages using voice commands
- **Context-aware voice assistant** - The assistant understands context based on the current page
- **Product browsing** - View products by category and apply filters with voice
- **Shopping cart** - Add products to cart, update quantities, and remove items using voice commands
- **User data persistence** - User information is saved in localStorage
- **Personalized experience** - Returning users are greeted by name

## Voice Commands

Here are some examples of voice commands you can use:

### Navigation
- "Show me my cart"
- "Go to the gym category"
- "Take me to the checkout page"
- "Go back"

### Shopping
- "Show me red yoga pants"
- "Filter by size medium"
- "Clear all filters"
- "Add this product to my cart"
- "Change quantity to 2"

### Checkout
- "Complete my purchase"
- "My name is John Doe"
- "My email is john@example.com"
- "My address is 123 Main Street"

## Tech Stack

- **Frontend Framework**: React with Vite and TypeScript
- **Styling**: Tailwind CSS with shadcn-ui components
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Voice Recognition**: Browser's webkitSpeechRecognition API
- **Natural Language Processing**: Google Generative AI (Gemini)
- **Speech Synthesis**: Browser's SpeechSynthesisUtterance API
- **Data Persistence**: localStorage

## Getting Started

### Prerequisites

- Node.js (v16 or above)
- npm (v7 or above)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/voix-nova.git
   cd voix-nova
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
voix-nova/
├── src/
│   ├── assets/              # Static assets
│   ├── components/          # UI components
│   │   ├── layout/          # Layout components
│   │   ├── ui/              # UI components
│   │   └── voice/           # Voice control components
│   ├── contexts/            # React context providers
│   ├── data/                # Mock data
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── pages/               # Page components
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Root component
│   └── main.tsx             # Entry point
├── public/                  # Public assets
└── package.json
```

## Configuration

To use the Google Generative AI (Gemini) features, you need to add your API key in `src/lib/geminiService.ts`.

## License

This project is licensed under the MIT License.