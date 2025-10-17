# Customer Support Chatbot Frontend

A professional React-based chat interface that **replaces n8n's built-in chat widget** with your custom frontend. This connects to your n8n RAG chatbot workflow to provide a seamless, customizable customer support experience.

> **🔄 Replaces n8n Chat Widget**: This frontend completely replaces n8n's built-in chat interface with a professional, customizable React application.

## Features

- 🎨 **Professional Design**: Clean, modern interface with customer support theming
- 💬 **Real-time Chat**: Instant messaging with typing indicators
- 📱 **Responsive**: Works perfectly on desktop and mobile devices
- 🔄 **Error Handling**: Robust error handling and user feedback
- ⚡ **Fast & Lightweight**: Optimized for performance
- 🎯 **Easy Integration**: Simple setup with your n8n workflow

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Your n8n instance with the RAG chatbot workflow running
- **Important**: You need to modify your n8n workflow to replace the chat trigger with a webhook trigger

## Quick Start

> **📖 For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

1. **Update your n8n workflow** (replace chat trigger with webhook)
2. **Install and configure the React frontend**
3. **Deploy and test the integration**

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure the webhook URL:**
   - Copy `env.example` to `.env`
   - Update the `REACT_APP_N8N_WEBHOOK_URL` with your actual n8n webhook URL
   
   ```bash
   cp env.example .env
   ```
   
   Then edit `.env` and replace the URL with your n8n webhook:
   ```
   REACT_APP_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/5f1c0c82-0ff9-40c7-9e2e-b1a96ffe24cd
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Configuration

### n8n Webhook Setup

Your n8n workflow should be configured with:
- **Webhook ID**: `5f1c0c82-0ff9-40c7-9e2e-b1a96ffe24cd` (from your workflow)
- **Trigger**: "When chat message received" node
- **Response Format**: The webhook should return a JSON response with a message field

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_N8N_WEBHOOK_URL` | Your n8n webhook URL | `https://app.n8n.cloud/webhook/5f1c0c82-0ff9-40c7-9e2e-b1a96ffe24cd` |

## Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Static Hosting

You can deploy the built files to any static hosting service:
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `build` folder contents
- **AWS S3**: Upload the `build` folder contents

### Environment Variables in Production

Make sure to set the `REACT_APP_N8N_WEBHOOK_URL` environment variable in your hosting platform.

## Customization

### Styling

The chatbot uses CSS custom properties for easy theming. Key colors can be modified in `src/components/ChatInterface.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --background-color: #f9fafb;
  --text-color: #374151;
}
```

### Branding

Update the following files to match your brand:
- `public/index.html` - Page title and meta description
- `src/components/ChatInterface.js` - Header text and bot name
- `public/manifest.json` - App name and description

## Troubleshooting

### Common Issues

1. **"Network error: Unable to connect to the server"**
   - Check your n8n webhook URL in the `.env` file
   - Ensure your n8n instance is running and accessible
   - Verify the webhook ID matches your workflow

2. **"Server error: 404"**
   - The webhook URL might be incorrect
   - Check if the n8n workflow is active
   - Verify the webhook trigger is properly configured

3. **"CORS error"**
   - Your n8n instance needs to allow CORS requests
   - Add your frontend domain to n8n's CORS settings

### Testing the Connection

You can test your webhook URL directly:

```bash
curl -X POST https://your-n8n-instance.com/webhook/5f1c0c82-0ff9-40c7-9e2e-b1a96ffe24cd \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, test message"}'
```

## Project Structure

```
src/
├── components/
│   ├── ChatInterface.js      # Main chat component
│   └── ChatInterface.css     # Chat styling
├── services/
│   └── chatService.js        # n8n webhook integration
├── App.js                    # Main app component
├── App.css                   # App styling
├── index.js                  # React entry point
└── index.css                 # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
