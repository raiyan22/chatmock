/**
 * ChatMock - Application Logic
 */

// --- Initial State ---
const state = {
    platform: 'imessage',
    contact: {
        name: 'Sarah',
        status: 'last seen 2 hours ago',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
    },
    messages: [
        { id: 1, sender: 'them', text: 'Hey! Are we still on for tonight?', time: '10:30 AM' },
        { id: 2, sender: 'me', text: 'Yeah absolutely!', time: '10:32 AM' },
        // Sample Image Message
        // { id: 3, sender: 'them', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', time: '10:33 AM' }, 
        { id: 4, sender: 'me', text: 'That looks delicious!', time: '10:35 AM' }
    ],
    settings: {
        timestamps: true,
        darkMode: false,
        backgroundImage: null
    }
};

let tempMsgImage = null; // Stores uploaded image data before adding

// --- Platform Configuration ---
const platforms = [
    { id: 'imessage', name: 'iMessage', color: 'bg-blue-500', icon: 'message-circle' },
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500', icon: 'instagram' },
    { id: 'tinder', name: 'Tinder', color: 'bg-rose-500', icon: 'flame' },
    { id: 'telegram', name: 'Telegram', color: 'bg-sky-500', icon: 'send' },
    { id: 'snapchat', name: 'Snapchat', color: 'bg-yellow-400', icon: 'ghost' },
    { id: 'twitter', name: 'X', color: 'bg-black', icon: 'twitter' },
];

// --- DOM Elements ---
const els = {
    platformBadge: document.getElementById('platform-badge'),
    platformSelector: document.getElementById('platform-selector'),
    contactName: document.getElementById('contact-name'),
    contactStatus: document.getElementById('contact-status'),
    contactAvatarUrl: document.getElementById('contact-avatar-url'),
    avatarUpload: document.getElementById('avatar-upload'),
    avatarPreview: document.getElementById('avatar-preview'),
    
    // Import
    jsonlInput: document.getElementById('jsonl-input'),
    jsonlFile: document.getElementById('jsonl-file'),
    btnProcessImport: document.getElementById('btn-process-import'),

    // Preview
    headerName: document.getElementById('header-name'),
    headerStatus: document.getElementById('header-status'),
    headerAvatar: document.getElementById('header-avatar'),
    msgContainer: document.getElementById('chat-messages-container'),
    msgListEditor: document.getElementById('message-editor-list'),
    msgCountBadge: document.getElementById('msg-count-badge'),
    
    // Inputs
    inputs: {
        sender: document.getElementById('new-msg-sender'),
        text: document.getElementById('new-msg-text'),
        time: document.getElementById('new-msg-time'),
        imageInput: document.getElementById('msg-image-input'),
        addBtn: document.getElementById('add-msg-btn'),
        stagingArea: document.getElementById('staging-area'),
        stagingImg: document.getElementById('staging-img'),
        clearStaging: document.getElementById('clear-staging')
    },
    
    toggles: {
        timestamps: document.getElementById('toggle-timestamps'),
        darkMode: document.getElementById('toggle-darkmode')
    },
    bgUpload: document.getElementById('bg-upload'),
    bgRemove: document.getElementById('bg-remove'),
    downloadBtn: document.getElementById('download-btn'),
    captureArea: document.getElementById('capture-area'),
    views: {
        editor: document.getElementById('mobile-editor-view'),
        preview: document.getElementById('mobile-preview-view')
    },
    nav: {
        editor: document.getElementById('nav-editor'),
        preview: document.getElementById('nav-preview')
    }
};

// --- Init ---
function init() {
    renderPlatformSelector();
    renderContactInfo();
    renderMessages();
    renderBackground();
    setupEventListeners();
    updateTheme();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// --- Render ---
function renderPlatformSelector() {
    els.platformSelector.innerHTML = platforms.map(p => {
        const isSelected = state.platform === p.id;
        const bgClass = isSelected ? p.color : 'bg-transparent border border-gray-200';
        const textClass = isSelected ? 'text-white' : 'text-gray-600';
        return `<button onclick="changePlatform('${p.id}')" class="${bgClass} ${textClass} rounded-full px-3 py-1.5 flex items-center gap-2 text-xs font-medium transition-all hover:opacity-90"><i data-lucide="${p.icon}" class="size-3"></i>${p.name}</button>`;
    }).join('');
    
    const currentPlatform = platforms.find(p => p.id === state.platform);
    if(els.platformBadge) {
        els.platformBadge.textContent = currentPlatform.name;
        els.platformBadge.className = `ml-2 px-2 py-0.5 text-[10px] uppercase font-bold text-white rounded hidden lg:inline-block ${currentPlatform.color}`;
    }
    lucide.createIcons();
}

function renderContactInfo() {
    els.headerName.textContent = state.contact.name;
    els.headerStatus.textContent = state.contact.status;
    els.headerAvatar.src = state.contact.avatar;
    els.avatarPreview.src = state.contact.avatar;
}

function renderBackground() {
    if (state.settings.backgroundImage) {
        els.msgContainer.style.backgroundImage = `url('${state.settings.backgroundImage}')`;
        els.msgContainer.style.backgroundSize = 'cover';
        els.msgContainer.style.backgroundPosition = 'center';
    } else {
        els.msgContainer.style.backgroundImage = 'none';
    }
}

function renderMessages() {
    els.msgContainer.innerHTML = `
        <div class="flex justify-center mb-4">
            <span class="text-[10px] font-medium text-gray-400 bg-gray-100/50 px-2 py-1 rounded-full backdrop-blur-sm">Today</span>
        </div>
    ` + state.messages.map(msg => {
        const isMe = msg.sender === 'me';
        const bubbleClass = isMe ? 'msg-sent' : 'msg-rcvd';
        
        // Determine Content: Image OR Text
        let contentHtml = '';
        if (msg.image) {
            contentHtml = `<img src="${msg.image}" class="msg-image" alt="Image">`;
        } else {
            contentHtml = msg.text;
        }
        
        return `
            <div class="flex w-full ${isMe ? 'justify-end' : 'justify-start'} mb-1">
                <div class="msg-bubble ${bubbleClass}">
                    ${contentHtml}
                    ${state.settings.timestamps ? `<span class="msg-time">${msg.time}</span>` : ''}
                </div>
            </div>
        `;
    }).join('');

    // Sidebar list
    els.msgListEditor.innerHTML = state.messages.map(msg => {
        const previewText = msg.image ? '📷 [Image]' : msg.text;
        return `
        <div class="flex items-center justify-between p-2 bg-gray-50 rounded border-l-2 ${msg.sender === 'me' ? 'border-blue-500' : 'border-gray-400'}">
            <div class="flex-1 min-w-0 pr-2">
                <p class="text-xs font-semibold truncate">${msg.sender === 'me' ? 'You' : state.contact.name} <span class="font-normal text-gray-400 text-[10px]">${msg.time}</span></p>
                <p class="text-[10px] text-gray-600 truncate">${previewText}</p>
            </div>
            <button onclick="deleteMessage(${msg.id})" class="text-gray-400 hover:text-red-500"><i data-lucide="trash-2" class="size-3"></i></button>
        </div>
    `}).join('');
    
    if(els.msgCountBadge) els.msgCountBadge.textContent = state.messages.length;
    els.msgContainer.scrollTop = els.msgContainer.scrollHeight;
    lucide.createIcons();
}

function updateTheme() {
    const container = document.querySelector('.chat-interface');
    container.setAttribute('data-theme', state.platform);
    if (state.settings.darkMode) container.setAttribute('data-mode', 'dark');
    else container.removeAttribute('data-mode');
}

// --- Logic ---
function parseAndLoadJSONL(text) {
    if(!text) return;
    try {
        const lines = text.trim().split('\n');
        const newMessages = [];
        lines.forEach((line, index) => {
            if(!line.trim()) return;
            const data = JSON.parse(line);
            if(data.text || data.image) {
                newMessages.push({
                    id: Date.now() + index,
                    sender: (data.sender === 'me' || data.sender === 'them') ? data.sender : 'them',
                    text: data.text || null,
                    image: data.image || null, // Support image import
                    time: data.time || 'Now'
                });
            }
        });
        if(newMessages.length > 0) {
            state.messages = newMessages;
            renderMessages();
            alert(`Imported ${newMessages.length} messages.`);
            els.jsonlInput.value = '';
        }
    } catch (e) {
        alert('Error parsing JSONL.');
    }
}

function handleFileRead(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsDataURL(file); // Ensure images read as base64 for src
}

// --- Events ---
function setupEventListeners() {
    document.querySelectorAll('.accordion-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.accordion-item');
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').classList.add('hidden');
            });
            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.accordion-content').classList.remove('hidden');
            }
        });
    });

    els.contactName.addEventListener('input', (e) => { state.contact.name = e.target.value; renderContactInfo(); renderMessages(); });
    els.contactStatus.addEventListener('input', (e) => { state.contact.status = e.target.value; renderContactInfo(); });
    els.contactAvatarUrl.addEventListener('input', (e) => { if(e.target.value) { state.contact.avatar = e.target.value; renderContactInfo(); } });
    els.avatarUpload.addEventListener('change', (e) => { if(e.target.files[0]) handleFileRead(e.target.files[0], (res) => { state.contact.avatar = res; renderContactInfo(); }); });
    
    // Import
    els.btnProcessImport.addEventListener('click', () => parseAndLoadJSONL(els.jsonlInput.value));
    els.jsonlFile.addEventListener('change', (e) => { if(e.target.files[0]) {
        // Read as text for JSONL structure
        const reader = new FileReader();
        reader.onload = (evt) => els.jsonlInput.value = evt.target.result;
        reader.readAsText(e.target.files[0]);
    }});

    // Background
    els.bgUpload.addEventListener('change', (e) => { if(e.target.files[0]) handleFileRead(e.target.files[0], (res) => { state.settings.backgroundImage = res; renderBackground(); }); });
    els.bgRemove.addEventListener('click', () => { state.settings.backgroundImage = null; renderBackground(); els.bgUpload.value = ''; });

    // --- Message Image Handling ---
    els.inputs.imageInput.addEventListener('change', (e) => {
        if(e.target.files[0]) {
            handleFileRead(e.target.files[0], (res) => {
                tempMsgImage = res;
                els.inputs.stagingImg.src = res;
                els.inputs.stagingArea.classList.remove('hidden');
            });
        }
    });

    els.inputs.clearStaging.addEventListener('click', () => {
        tempMsgImage = null;
        els.inputs.imageInput.value = '';
        els.inputs.stagingArea.classList.add('hidden');
    });

    // Add Message
    els.inputs.addBtn.addEventListener('click', () => {
        const text = els.inputs.text.value.trim();
        
        // Validation: Need either Text OR Image
        if (!text && !tempMsgImage) return;

        const newMsg = {
            id: Date.now(),
            sender: els.inputs.sender.value,
            text: text || null, // If empty, null
            image: tempMsgImage || null, // If empty, null
            time: els.inputs.time.value
        };

        state.messages.push(newMsg);
        renderMessages();
        
        // Reset Inputs
        els.inputs.text.value = '';
        tempMsgImage = null;
        els.inputs.imageInput.value = '';
        els.inputs.stagingArea.classList.add('hidden');
    });

    els.toggles.timestamps.addEventListener('change', (e) => { state.settings.timestamps = e.target.checked; renderMessages(); });
    els.toggles.darkMode.addEventListener('change', (e) => { state.settings.darkMode = e.target.checked; updateTheme(); });

    els.downloadBtn.addEventListener('click', () => {
        const btnContent = els.downloadBtn.innerHTML;
        els.downloadBtn.innerHTML = '<span class="animate-pulse">Processing...</span>';
        setTimeout(() => {
            html2canvas(els.captureArea, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: null, logging: false })
            .then(canvas => {
                const link = document.createElement('a');
                link.download = `chat-mockup-${state.platform}-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
                els.downloadBtn.innerHTML = btnContent;
            }).catch(() => { alert("Export failed."); els.downloadBtn.innerHTML = btnContent; });
        }, 100);
    });
}

// --- Global ---
window.changePlatform = (id) => { state.platform = id; renderPlatformSelector(); updateTheme(); };
window.deleteMessage = (id) => { state.messages = state.messages.filter(m => m.id !== id); renderMessages(); };
window.switchMobileView = (view) => {
    if (!els.views.editor || !els.views.preview) return;
    if (view === 'editor') {
        els.views.editor.classList.remove('hidden'); els.views.preview.classList.add('hidden'); els.views.preview.classList.remove('flex');
        els.nav.editor.classList.add('text-blue-600', 'bg-blue-50/50'); els.nav.editor.classList.remove('text-gray-500');
        els.nav.preview.classList.add('text-gray-500'); els.nav.preview.classList.remove('text-blue-600', 'bg-blue-50/50');
    } else {
        els.views.editor.classList.add('hidden'); els.views.preview.classList.remove('hidden'); els.views.preview.classList.add('flex');
        els.nav.preview.classList.add('text-blue-600', 'bg-blue-50/50'); els.nav.preview.classList.remove('text-gray-500');
        els.nav.editor.classList.add('text-gray-500'); els.nav.editor.classList.remove('text-blue-600', 'bg-blue-50/50');
    }
}

document.addEventListener('DOMContentLoaded', init);