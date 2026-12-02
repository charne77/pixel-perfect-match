### Overview

The **AI Workplace Productivity Assistant** brings three useful
workplace tools together in one simple dashboard:

**- Smart Email Generator** --- create professional emails using a
  selected writing tone.
	
**- Meeting Notes Summarizer** --- turn meeting notes into summaries,
  decisions, and action items.
	
**- AI Research Assistant** --- organise research into summaries,
  insights, and recommendations.
	
The interface uses an emerald green and warm beige colour palette with a
clean, responsive layout.

### Features

✉️ **Smart Email Generator**

- Generate email drafts from user-provided context.
- Select a Formal, Friendly, or Persuasive tone.
- Review and edit the draft before using it.
  
📝 **Meeting Notes Summarizer**

- Summarise notes into clear sections.
- Extract decisions and action items.
- Include owners and deadlines when they are present in the source
  notes.
- Avoid making up missing meeting details.
  
🔎 **AI Research Assistant**

- Summarise a topic or supplied source material.
- Identify key insights and recommendations.
- Clearly distinguish supported information from assumptions.
  
🎨 **User Interface**

- Emerald green, beige, cream, and white colour palette.
- Responsive design for desktop, tablet, and mobile.
- Dashboard-style navigation.
- Editable outputs and convenient copy actions.
  
### AI Functionality and Security

The user interface by itself does not generate genuine AI responses. To
enable context-aware email drafts, meeting summaries, and research
results, connect the application to a compatible AI model or service.

This project is intended to work without a custom backend. However,
**never place a private AI API key in frontend code**: browser-side
credentials can be exposed to users. Use a secure, platform-supported AI
integration that protects credentials, and check its current plan limits
and pricing.

When an AI integration is not configured, the app should clearly
indicate that AI generation is unavailable rather than presenting static
templates as AI-generated content.

### Getting Started

1. Clone this repository:
   git clone https://charneworkplace-7.lovable.app
2. Open the project folder: .lovable
   cd 
3. Open the application using your preferred code editor or local
   development environment.
4. Configure a compatible, secure AI integration if you want live
   AI-generated responses.
5. Run and test the application using the instructions for the
   project's frontend tooling.
**Note:** Update the clone URL and repository name above after
creating your GitHub repository. Add any framework-specific install
and run commands once your project's tooling is confirmed.

### Responsible Use

- Review AI-generated content before sending, publishing, or relying
  on it.
- Do not enter confidential or sensitive workplace information unless
  your organisation's policies and the AI provider's terms permit it.
- Verify important facts, deadlines, decisions, and recommendations.
- Treat AI output as assistance; it may contain mistakes.
  
### Project Status

This is a front-end productivity assistant project. Live AI capabilities
depend on configuring a compatible and secure AI integration.

### Contributing

Contributions and suggestions are welcome:
1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request describing your improvements.
   
### License

Choose and add a licence before distributing this project. If you intend
to use the MIT License, add a LICENSE file containing the official MIT
License text.
