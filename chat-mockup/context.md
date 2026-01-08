

// ============================================
// CHAT MOCKUP GENERATOR - Main Application
// ============================================

// State Management
const state = {
    platform: 'imessage',
    messages: [],
    contact: {
        name: 'Alex',
        status: 'Online',
        avatar: ''
    },
    settings: {
        showTimestamps: true,
        showStatus: true,
        darkMode: false
    },
    view: 'mobile'
};

// Platform Configurations
const platformConfig = {
    imessage: {
        name: 'iMessage',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
        `,
        supportsDarkMode: false,
        statusOptions: ['Online', 'Delivered', 'Read']
    },
    instagram: {
        name: 'Instagram',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
        `,
        supportsDarkMode: true,
        statusOptions: ['Active now', 'Active 1h ago', 'Active today']
    },
    tinder: {
        name: 'Tinder',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
                <circle cx="12" cy="13" r="3"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
        `,
        supportsDarkMode: false,
        statusOptions: ['Online', 'Recently active']
    },
    telegram: {
        name: 'Telegram',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
        `,
        supportsDarkMode: false,
        statusOptions: ['online', 'last seen recently', 'last seen within a week']
    },
    snapchat: {
        name: 'Snapchat',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
        `,
        supportsDarkMode: false,
        statusOptions: ['', 'Just now', 'Typing...']
    },
    twitter: {
        name: 'X',
        headerActions: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
        `,
        inputLeft: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
                <circle cx="12" cy="13" r="3"/>
            </svg>
        `,
        inputRight: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
        `,
        supportsDarkMode: true,
        statusOptions: ['', 'Active now', '@handle']
    }
};

// DOM Elements
const elements = {
    platformBtns: document.querySelectorAll('.platform-btn'),
    contactName: document.getElementById('contactName'),
    contactStatus: document.getElementById('contactStatus'),
    contactAvatar: document.getElementById('contactAvatar'),
    messagesList: document.getElementById('messagesList'),
    messageCount: document.getElementById('messageCount'),
    messageSender: document.getElementById('messageSender'),
    messageTime: document.getElementById('messageTime'),
    messageText: document.getElementById('messageText'),
    addMessageBtn: document.getElementById('addMessageBtn'),
    showTimestamps: document.getElementById('showTimestamps'),
    showStatus: document.getElementById('showStatus'),
    darkMode: document.getElementById('darkMode'),
    chatContainer: document.getElementById('chatContainer'),
    chatHeader: document.getElementById('chatHeader'),
    chatMessages: document.getElementById('chatMessages'),
    chatInput: document.getElementById('chatInput'),
    headerName: document.getElementById('headerName'),
    headerStatus: document.getElementById('headerStatus'),
    headerAvatar: document.getElementById('headerAvatar'),
    avatarInitial: document.getElementById('avatarInitial'),
    headerActions: document.getElementById('headerActions'),
    inputLeft: document.getElementById('inputLeft'),
    inputRight: document.getElementById('inputRight'),
    emptyState: document.getElementById('emptyState'),
    viewBtns: document.querySelectorAll('.view-btn'),
    phoneMockup: document.getElementById('phoneMockup'),
    exportPNG: document.getElementById('exportPNG'),
    exportJPG: document.getElementById('exportJPG')
};

// ============================================
// INITIALIZATION
// ============================================

function init() {
    // Set default time to current time
    const now = new Date();
    elements.messageTime.value = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Add event listeners
    setupEventListeners();
    
    // Initial render
    updatePlatform('imessage');
    updateContactInfo();
    
    // Add sample messages
    addSampleMessages();
}

function setupEventListeners() {
    // Platform selection
    elements.platformBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.platformBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updatePlatform(btn.dataset.platform);
        });
    });
    
    // Contact info
    elements.contactName.addEventListener('input', updateContactInfo);
    elements.contactStatus.addEventListener('input', updateContactInfo);
    elements.contactAvatar.addEventListener('input', updateContactInfo);
    
    // Add message
    elements.addMessageBtn.addEventListener('click', addMessage);
    elements.messageText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addMessage();
        }
    });
    
    // Settings
    elements.showTimestamps.addEventListener('change', () => {
        state.settings.showTimestamps = elements.showTimestamps.checked;
        renderMessages();
    });
    
    elements.showStatus.addEventListener('change', () => {
        state.settings.showStatus = elements.showStatus.checked;
        renderMessages();
    });
    
    elements.darkMode.addEventListener('change', () => {
        state.settings.darkMode = elements.darkMode.checked;
        updatePlatformTheme();
    });
    
    // View toggle
    elements.viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.view = btn.dataset.view;
            updateView();
        });
    });
    
    // Export buttons
    elements.exportPNG.addEventListener('click', () => exportImage('png'));
    elements.exportJPG.addEventListener('click', () => exportImage('jpeg'));
}

// ============================================
// PLATFORM MANAGEMENT
// ============================================

function updatePlatform(platform) {
    state.platform = platform;
    const config = platformConfig[platform];
    
    // Update chat container class
    elements.chatContainer.className = `chat-container ${platform}`;
    
    // Update dark mode availability
    elements.darkMode.disabled = !config.supportsDarkMode;
    if (!config.supportsDarkMode) {
        elements.darkMode.checked = false;
        state.settings.darkMode = false;
    }
    
    // Update header actions
    elements.headerActions.innerHTML = config.headerActions;
    
    // Update input icons
    elements.inputLeft.innerHTML = config.inputLeft;
    elements.inputRight.innerHTML = config.inputRight;
    
    // Update theme
    updatePlatformTheme();
    
    // Re-render messages for platform-specific styling
    renderMessages();
}

function updatePlatformTheme() {
    const config = platformConfig[state.platform];
    
    if (state.settings.darkMode && config.supportsDarkMode) {
        elements.chatContainer.classList.add('dark');
    } else {
        elements.chatContainer.classList.remove('dark');
    }
}

// ============================================
// CONTACT MANAGEMENT
// ============================================

function updateContactInfo() {
    state.contact.name = elements.contactName.value || 'Contact';
    state.contact.status = elements.contactStatus.value || '';
    state.contact.avatar = elements.contactAvatar.value || '';
    
    // Update header
    elements.headerName.textContent = state.contact.name;
    elements.headerStatus.textContent = state.contact.status;
    
    // Update avatar
    if (state.contact.avatar) {
        elements.headerAvatar.innerHTML = `<img src="${state.contact.avatar}" alt="${state.contact.name}" onerror="this.parentElement.innerHTML='<span>${state.contact.name.charAt(0).toUpperCase()}</span>'">`;
    } else {
        elements.headerAvatar.innerHTML = `<span>${state.contact.name.charAt(0).toUpperCase()}</span>`;
    }
}

// ============================================
// MESSAGE MANAGEMENT
// ============================================

function addMessage() {
    const text = elements.messageText.value.trim();
    if (!text) return;
    
    const message = {
        id: Date.now(),
        text: text,
        sender: elements.messageSender.value,
        time: elements.messageTime.value,
        status: 'read'
    };
    
    state.messages.push(message);
    
    // Clear input
    elements.messageText.value = '';
    
    // Update UI
    renderMessagesList();
    renderMessages();
    updateMessageCount();
}

function deleteMessage(id) {
    state.messages = state.messages.filter(m => m.id !== id);
    renderMessagesList();
    renderMessages();
    updateMessageCount();
}

function updateMessageCount() {
    elements.messageCount.textContent = state.messages.length;
}

function renderMessagesList() {
    if (state.messages.length === 0) {
        elements.messagesList.innerHTML = '<p class="empty-message" style="color: var(--text-muted); font-size: 0.875rem; text-align: center; padding: 1rem;">No messages yet</p>';
        return;
    }
    
    elements.messagesList.innerHTML = state.messages.map(msg => `
        <div class="message-item ${msg.sender}">
            <div class="message-content">
                <div class="message-text">${escapeHtml(msg.text)}</div>
                <div class="message-meta">${msg.sender === 'sender' ? 'You' : state.contact.name} • ${msg.time}</div>
            </div>
            <div class="message-actions">
                <button class="btn btn-danger" onclick="deleteMessage(${msg.id})" title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

function renderMessages() {
    if (state.messages.length === 0) {
        elements.emptyState.style.display = 'flex';
        elements.chatMessages.innerHTML = '';
        elements.chatMessages.appendChild(elements.emptyState);
        return;
    }
    
    elements.emptyState.style.display = 'none';
    
    const messagesHTML = state.messages.map(msg => {
        const timeHTML = state.settings.showTimestamps ? `<span class="bubble-time">${msg.time}</span>` : '';
        const statusHTML = state.settings.showStatus && msg.sender === 'sender' ? getStatusIcon() : '';
        
        return `
            <div class="chat-bubble ${msg.sender === 'sender' ? 'sent' : 'received'}">
                <div class="bubble-content">${escapeHtml(msg.text)}</div>
                ${timeHTML}${statusHTML}
            </div>
        `;
    }).join('');
    
    elements.chatMessages.innerHTML = messagesHTML;
    
    // Scroll to bottom
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function getStatusIcon() {
    // Double check mark for "read" status
    return `
        <span class="bubble-status">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 6L9 17l-5-5"/>
                <path d="M20 6L9 17" transform="translate(-5, 0)"/>
            </svg>
        </span>
    `;
}

function addSampleMessages() {
    const sampleMessages = [
        { text: "Hey! How are you?", sender: "receiver", time: "10:30" },
        { text: "I'm doing great! Just finished that project we talked about.", sender: "sender", time: "10:32" },
        { text: "That's awesome! Can't wait to see it 🎉", sender: "receiver", time: "10:33" },
        { text: "I'll send you the link soon!", sender: "sender", time: "10:35" }
    ];
    
    sampleMessages.forEach(msg => {
        state.messages.push({
            id: Date.now() + Math.random(),
            ...msg,
            status: 'read'
        });
    });
    
    renderMessagesList();
    renderMessages();
    updateMessageCount();
}

// ============================================
// VIEW MANAGEMENT
// ============================================

function updateView() {
    if (state.view === 'desktop') {
        elements.phoneMockup.classList.add('desktop-view');
    } else {
        elements.phoneMockup.classList.remove('desktop-view');
    }
}

// ============================================
// EXPORT FUNCTIONALITY
// ============================================

async function exportImage(format) {
    try {
        // Get the chat container element
        const element = elements.phoneMockup;
        
        // Configure html2canvas options
        const options = {
            scale: 2, // Higher quality
            useCORS: true,
            allowTaint: true,
            backgroundColor: format === 'jpeg' ? '#ffffff' : null,
            logging: false
        };
        
        // Capture the element
        const canvas = await html2canvas(element, options);
        
        // Convert to image
        const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
        const quality = format === 'jpeg' ? 0.95 : undefined;
        const dataUrl = canvas.toDataURL(mimeType, quality);
        
        // Create download link
        const link = document.createElement('a');
        link.download = `chat-mockup-${state.platform}-${Date.now()}.${format}`;
        link.href = dataUrl;
        link.click();
        
    } catch (error) {
        console.error('Export failed:', error);
        alert('Failed to export image. Please try again.');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make deleteMessage available globally
window.deleteMessage = deleteMessage;

// ============================================
// START APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', init);




























=============




# Comprehensive Prompt for Mockly-Style Chat Mockup Generator

Use this prompt when you're ready to continue:

---

## PROMPT TO USE LATER:

```
I need you to update my Chat Mockup Generator project to match the Mockly interface design exactly. The project has 3 files: index.html, css/styles.css, and js/app.js. Keep the same file structure but completely rewrite the content to match this design specification:

## LAYOUT STRUCTURE

**Grid Layout:**
- Use CSS Grid with 6 columns
- Sidebar: col-span-3 on mobile, col-span-2 on large screens (lg:col-span-2)
- Preview area: col-span-3 on mobile, col-span-4 on large screens (lg:col-span-4)
- Full viewport height (min-h-screen / 100vh)
- Sidebar has white background, preview area has gray-100 background (#f5f5f5)

## LEFT SIDEBAR DESIGN

**Header Section:**
- Logo text "ChatMock" (styled, could be an h1)
- Horizontal separator line below header
- Padding: px-6, pt-4, pb-2

**Accordion Sections (collapsible panels):**
Each section has:
- Icon (16px/size-4) + Title + Badge showing current value
- Chevron arrow that rotates 180° when expanded
- Click to expand/collapse with smooth animation
- Border-bottom between sections
- Padding: px-6, py-4

**Section 1 - "App" (Platform Selection):**
- Icon: tablet-smartphone icon
- Badge: Shows currently selected platform icon with brand color background
- Content: Flex-wrap grid of platform pill buttons
- Platforms to include: Tinder, iMessage, Instagram, Telegram, Snapchat, X (Twitter)
- Each button:
  - Rounded-full (pill shape)
  - Has platform SVG icon (16px) + platform name
  - Unselected: transparent bg with light border, text in brand color
  - Selected: solid brand color background, white text, white icon
  - Hover effect: slight transform or border color change
  - Gap between buttons: 8px (gap-2)
  - Max-width: 50% so 2 per row, but flex-wrap to flow

**Section 2 - "People" (Contact Settings):**
- Icon: users icon
- Badge: Shows "2" (you + contact)
- Content when expanded:
  - Input: Contact Name (text input)
  - Input: Status text (e.g., "Online", "Active now")
  - Input: Avatar URL (optional, with placeholder)
  - Small avatar preview circle

**Section 3 - "Messages":**
- Icon: messages-square icon
- Badge: Shows message count number
- Content when expanded:
  - Scrollable list of added messages
  - Each message item shows:
    - Left border (blue for sender, gray for receiver)
    - Message preview text (truncated)
    - "You" or contact name + timestamp
    - Delete button (trash icon)
  - Add message form at bottom:
    - Dropdown: Sender selection (You/Them)
    - Time input
    - Textarea for message
    - "Add Message" button (primary style, full width)

**Section 4 - "Settings":**
- Icon: info circle icon
- Collapsible settings:
  - Checkbox: Show timestamps
  - Checkbox: Show read status
  - Checkbox: Dark mode (disabled for platforms that don't support it)

**Sidebar Footer:**
- Centered text links: "Terms · Privacy"
- Small muted text (text-xs, text-gray-500)
- Padding: p-4

## RIGHT PREVIEW AREA

**Container:**
- Full height with overflow handling
- Gray-100 background
- Padding: p-6
- Flex column layout

**Phone Mockup Container:**
- Centered horizontally (mx-auto)
- Max-width: 374px
- Full height available
- Rounded-lg corners
- NO black phone frame - chat interface shows directly
- Overflow hidden

**Chat Interface (inside phone mockup):**
Uses CSS custom properties for theming per platform:
```css
--chat-background
--chat-foreground
--chat-header-background
--chat-header-foreground
--chat-header-muted
--chat-header-border
--chat-message-sender-background
--chat-message-sender-foreground
--chat-message-sender-border
--chat-message-receiver-background
--chat-message-receiver-foreground
--chat-message-receiver-border
--chat-message-timestamp-sender
--chat-message-timestamp-receiver
--chat-footer-background
--chat-footer-border
--chat-footer-muted
--chat-footer-input-background
--chat-footer-input-border
--chat-footer-input-foreground
--chat-section-header-background
--chat-section-header-foreground
--chat-section-header-border
```

**Chat Header:**
- Flex row, justify-between
- Left side: Back arrow icon, Avatar circle with initial, Name (semibold), Status (small, muted)
- Right side: Platform-specific action icons (video, phone, etc.)
- Padding: px-4 py-3
- Border-bottom

**Chat Messages Area:**
- Flex-1, overflow-y-auto
- Padding: px-4 py-2
- Gap between messages: gap-1 (4px)

**Date Separator:**
- Centered
- Rounded pill badge
- Light background
- Small text showing date (e.g., "January 8, 2026")

**Message Bubbles:**
- Max-width: 80% (max-w-4/5)
- Sender messages: align right (self-end, flex-row-reverse)
- Receiver messages: align left
- Rounded-xl with one corner less rounded (rounded-br-none for sender, rounded-bl-none for receiver)
- Inside each bubble:
  - Message text
  - Timestamp (small, right-aligned, slightly muted)
- Padding: px-3 py-1

**Chat Input Footer:**
- Flex row, items-center
- Left: Plus icon, attachment icons
- Center: Rounded-full text input (disabled, just for display)
- Right: Camera icon, Mic icon
- Padding: px-4 py-2
- Border-top

## BOTTOM ACTION BAR

**Floating Pill Bar:**
- Fixed at bottom of preview area
- Centered (mx-auto, max-w-fit)
- Rounded-full
- White background
- Border
- Shadow-lg
- Padding: px-4 py-2
- Flex with gap-3

**Contents (left to right):**
1. View Toggle (desktop only, hidden on mobile):
   - Two connected buttons (Desktop/Mobile icons)
   - Active button has secondary background
   - Rounded-r-none for left, rounded-l-none for right
   
2. Vertical divider line (h-6, w-px, bg-gray-200)

3. Settings button (gear icon, rounded-full, ghost style)

4. Play button (for animation preview, rounded-full, ghost style)

5. Download button:
   - Primary style (dark background, white text)
   - Rounded-full
   - Download icon + "Download" text
   - This single button triggers format selection or defaults to PNG

## PLATFORM THEME SPECIFICATIONS

**iMessage:**
- Sender: #007AFF (blue), white text
- Receiver: #E5E5EA (light gray), black text
- Header: Light gray background
- Clean iOS style

**Instagram:**
- Sender: #3797F0 (Instagram blue), white text
- Receiver: #EFEFEF, black text
- Supports dark mode
- Header: White or black based on mode

**Tinder:**
- Sender: Gradient #FD297B → #FF5864, white text
- Receiver: #E8E8E8, black text
- Pink/coral accent colors

**Telegram:**
- Sender: #EEFFDE (light green), black text
- Receiver: #FFFFFF, black text
- Header: #517DA2 (blue), white text
- Messages background: Light blue with subtle pattern

**Snapchat:**
- Sender: #0FADFF (Snapchat blue), white text
- Receiver: #E8E8E8, black text
- Yellow avatar backgrounds

**X (Twitter):**
- Sender: #1D9BF0, white text
- Receiver: #EFF3F4, dark text
- Supports dark mode
- Clean minimal style

## RESPONSIVE BEHAVIOR

**Desktop (lg and up):**
- Sidebar: 2/6 columns (~33%)
- Preview: 4/6 columns (~67%)
- Action bar shows view toggle

**Tablet/Mobile:**
- Sidebar: 3/6 columns (50%)
- Preview: 3/6 columns (50%)
- Or consider stacked layout on very small screens
- Action bar hides view toggle, shows only essential buttons

## ANIMATIONS

- Accordion expand/collapse: 200ms ease
- Message bubble appear: fadeIn with slight translateY
- Button hover: subtle transform or opacity change
- Platform switch: smooth theme transition

## EXPORT FUNCTIONALITY

- Use html2canvas library (already included via CDN)
- Export the phone mockup container (not the whole page)
- Support PNG and JPG formats
- Scale: 2x for high quality
- Filename: chat-mockup-{platform}-{timestamp}.{format}

## SAMPLE DATA ON LOAD

Pre-populate with 4-5 sample messages showing a realistic conversation so the preview isn't empty when the page loads.

## ICONS

Use inline SVG icons throughout (Lucide icon style):
- arrow-left, chevron-down, users, messages-square, tablet-smartphone
- video, phone, plus, camera, mic
- settings, play, download, trash, monitor, smartphone
- Platform brand icons (Tinder flame, Apple logo, Instagram, Telegram, Snapchat ghost, X logo)

Please provide the complete updated code for all 3 files (index.html, css/styles.css, js/app.js) that implements this exact Mockly-style interface.
```

---

## Key Points to Remember:

1. **No phone frame** - The chat preview shows directly without the black iPhone-style border
2. **Accordion-style sidebar** - Collapsible sections, not all visible at once
3. **Pill buttons for platforms** - Rounded-full, flex-wrap layout
4. **CSS custom properties for themes** - Makes switching platforms clean
5. **Floating action bar** - Pill-shaped, centered at bottom with shadow
6. **6-column grid layout** - Responsive column spans
7. **Only 6 platforms**: Tinder, iMessage, Instagram, Telegram, Snapchat, X
8. **Only DM mode** - No group chat complexity
9. **Export via html2canvas** - PNG/JPG support




==========
next
==========


I am working on a "ChatMock Generator" (a Mockly-style chat mockup tool). The application is fully functional with vanilla JS, Tailwind CSS, and HTML5.

**Current Features:**
1.  **Layout:** Split-screen on Desktop (Editor Left, Preview Right), Tabbed view on Mobile.
2.  **Logic:** JSONL Import, Image/Text Messages, Avatar Uploads, Chat Backgrounds, Export to PNG.
3.  **Platforms:** iMessage, Instagram, Tinder, Telegram, Snapchat, X (Twitter).

**My Goal Now:**
I need to focus exclusively on **UI/UX Refinement for specific platforms**. The logic works, but the visual fidelity (fonts, bubble shapes, header icons, colors) needs to match the real apps exactly.

Here is the current code base. Please analyze it and wait for my specific instructions on which platform to revamp first.