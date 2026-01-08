
# ChatMock Generator 📱💬

**ChatMock** is a lightweight, browser-based tool designed to generate realistic chat interface mockups. Create fake conversations for iMessage, Instagram, Tinder, Telegram, Snapchat, and X (Twitter) and export them as high-quality images for memes, presentations, or design mockups.

## ✨ Features

- **6 Platform Themes:** Support for iMessage, Instagram, Tinder, Telegram, Snapchat, and X (Twitter).
- **Real-time Preview:** Visualizes changes instantly as you edit.
- **Fully Customizable:**
  - Change Contact Name & Status (e.g., "Last seen 2 hours ago").
  - **Avatar Upload:** Use any image for the contact's profile picture.
  - **Wallpaper Support:** Upload custom backgrounds for the chat window.
- **Bulk Import (JSONL):** Paste or upload entire conversation histories using JSONL format.
- **Export:** High-resolution PNG download via `html2canvas`.
- **Responsive Design:**
  - **Desktop:** Split-screen layout (Editor on left, Preview on right).
  - **Mobile:** Tabbed interface for editing on the go.
- **Dark Mode:** Toggle dark themes for supported platforms.

## 🚀 How to Run

Since this project uses vanilla JavaScript and CDN-hosted libraries (TailwindCSS, Lucide Icons, html2canvas), there is no build process required.

1. **Download** or Clone this repository.
2. **Open `index.html`** directly in your web browser (Chrome, Firefox, Safari, Edge).
3. Start creating!

> **Note:** An internet connection is required to load the Tailwind CSS and Icon libraries via CDN.

## 📄 Data Import Format (JSONL)

You can bulk import messages using the **Import Data** section in the sidebar. The tool accepts **JSONL** (JSON Lines), where each line is a valid JSON object.

### Supported Fields:
- `sender`: Either `"me"` or `"them"`.
- `text`: The message content.
- `image`: The mesimage content.
- `time`: String representing the timestamp (e.g., "10:00 AM").

### Example Data:

Copy and paste this into the Import text area:

```json
{"sender": "them", "text": "Hey! Are you free this weekend?", "time": "9:41 AM"}
{"sender": "me", "text": "Yeah, I think so. What's up?", "time": "9:45 AM"}
{"sender": "them", "text": "Thinking of checking out that new burger place. 🍔", "time": "9:46 AM"}
{"sender": "me", "text": "Let's do it!", "time": "9:50 AM"}
{"sender": "me", "image": "https://placehold.co/400x300.png", "time": "9:50 AM"}
{"sender": "them", "text": "Wow nice picture!", "time": "9:51 AM"}
```

## 📂 Project Structure

```
/
├── index.html        # Main DOM structure, Tailwind config, and layout
├── css/
│   └── styles.css    # Custom scrollbar hiding, chat bubble styling, theme variables
└── js/
    └── app.js        # State management, JSONL parsing, Event listeners, Export logic
```

## 🛠 Technologies Used

- HTML5 / CSS3
- JavaScript (ES6+)
- Tailwind CSS (via CDN) - Utility-first styling.
- Lucide Icons - Beautiful, consistent SVG icons.
- html2canvas - For rendering the DOM to an image.

## 📝 License

Free to use for personal and commercial projects.

