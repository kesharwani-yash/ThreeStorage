document.addEventListener('DOMContentLoaded', () => {
    function setCookie(name, value, {days, path = '/', sameSite = 'Lax', secure = location.protocol === 'https:'} = {}) {
        let cookie = encodeURIComponent(name) + '=' + encodeURIComponent(value);
        if (Number.isFinite(days)) {
            const d = new Date();
            d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
            cookie += '; expires=' + d.toUTCString();
        }
        cookie += '; path=' + path + '; SameSite=' + sameSite;
        if (secure) cookie += '; Secure';
        document.cookie = cookie;
        
        // Debug log to verify cookie is being set
        console.log('Setting cookie:', name, '=', value);
    }
    
    function getCookie(name) {
        const target = encodeURIComponent(name) + '=';
        const result = document.cookie.split('; ').reduce((acc, pair) => {
            if (pair.startsWith(target)) return decodeURIComponent(pair.substring(target.length));
            return acc;
        }, null);
        
        // Debug log to verify cookie is being read
        console.log('Getting cookie:', name, '=', result);
        return result;
    }

    const LS_KEY = 'smartnotes:notes';
    const SS_DRAFT_KEY = 'smartnotes:draft';
    const THEME_COOKIE = 'smartnotes_theme';
    const CONSENT_COOKIE = 'smartnotes_consent';

    const notesList = document.getElementById('notesList');
    const countBadge = document.getElementById('countBadge');
    const draftEl = document.getElementById('draft');
    const charCount = document.getElementById('charCount');
    const saveBtn = document.getElementById('saveNote');
    const clearDraftBtn = document.getElementById('clearDraft');
    const clearAllBtn = document.getElementById('clearAll');
    const themeBtn = document.getElementById('toggleTheme');
    const cookieBar = document.getElementById('cookieBar');
    const acceptCookiesBtn = document.getElementById('acceptCookies');

    function applyTheme(theme) {
        console.log('Applying theme:', theme);
        document.documentElement.setAttribute('data-theme', theme);
        const isDark = theme === 'dark';
        
        if (themeBtn) {
            themeBtn.textContent = isDark ? '🌙' : '☀️';
            themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
    }
    
    function currentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'dark';
    }
    
    function toggleTheme() {
        const next = currentTheme() === 'dark' ? 'light' : 'dark';
        console.log('Toggling theme to:', next);
        applyTheme(next);
        setCookie(THEME_COOKIE, next, { days: 120 });
    }

    function loadNotes(){ 
        try { 
            return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); 
        } catch { 
            return []; 
        } 
    }
    function saveNotes(n){ localStorage.setItem(LS_KEY, JSON.stringify(n)); }
    function loadDraft(){ return sessionStorage.getItem(SS_DRAFT_KEY) || ''; }
    function saveDraft(v){ sessionStorage.setItem(SS_DRAFT_KEY, v); }
    function clearDraftStorage(){ sessionStorage.removeItem(SS_DRAFT_KEY); }

    function renderCount(len){ 
        if (countBadge) countBadge.textContent = len + (len === 1 ? ' note' : ' notes'); 
    }

    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            if (countBadge) {
                countBadge.textContent = 'Copied!';
                setTimeout(() => renderCount(loadNotes().length), 800);
            }
        } catch (e) {
            alert('Copy failed. Browser permissions may block it.');
        }
    }

    // ENHANCED: Long text handling with truncation and expand/collapse
    function renderNotes() {
        const notes = loadNotes();
        renderCount(notes.length);
        notesList.innerHTML = '';
        
        if (notes.length === 0) {
            const li = document.createElement('li');
            li.className = 'note-card glass rounded-xl p-5 opacity-70 animate-in inner-border';
            li.innerHTML = 'No notes yet. <span class="opacity-80">Write a thought and press Save.</span>';
            notesList.appendChild(li);
            return;
        }
        
        notes.forEach((n, idx) => {
            const li = document.createElement('li');
            li.className = 'note-card glass rounded-2xl p-4 md:p-5 flex items-start justify-between gap-4 animate-in inner-border';
            
            // Create content wrapper with proper overflow handling
            const contentWrapper = document.createElement('div');
            contentWrapper.className = 'note-wrapper';
            
            // Create text content with smart truncation
            const text = document.createElement('div');
            text.className = 'note-content whitespace-pre-wrap leading-relaxed text-[15px] md:text-[16px]';
            
            // Smart text truncation logic
            const maxLength = 500; // Maximum characters to show initially
            const isLongText = n.text.length > maxLength;
            
            if (isLongText) {
                text.classList.add('expandable', 'truncated');
                const truncatedText = n.text.substring(0, maxLength) + '...';
                text.textContent = truncatedText;
                text.title = 'Click to expand full text';
                text.style.cursor = 'pointer';
                
                // Add click to expand functionality
                let isExpanded = false;
                text.onclick = () => {
                    if (!isExpanded) {
                        text.textContent = n.text;
                        text.title = 'Click to collapse';
                        text.classList.remove('truncated');
                        isExpanded = true;
                    } else {
                        text.textContent = truncatedText;
                        text.title = 'Click to expand full text';
                        text.classList.add('truncated');
                        isExpanded = false;
                    }
                };
            } else {
                text.textContent = n.text;
            }
            
            contentWrapper.appendChild(text);
            
            // Character count display for long notes
            if (n.text.length > 100) {
                const charCount = document.createElement('div');
                charCount.className = 'char-count';
                charCount.textContent = `${n.text.length} characters`;
                
                // Add timestamp if available
                if (n.ts) {
                    const date = new Date(n.ts);
                    charCount.textContent += ` • ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
                }
                
                contentWrapper.appendChild(charCount);
            }
            
            // Actions container
            const actions = document.createElement('div');
            actions.className = 'flex items-center gap-2 shrink-0';
            
            // Copy button with enhanced feedback
            const copyBtn = document.createElement('button');
            copyBtn.className = 'px-3 py-1.5 rounded-lg glass-soft text-sm hover:shadow-lg transition active:scale-95';
            copyBtn.textContent = 'Copy';
            copyBtn.title = 'Copy note to clipboard';
            copyBtn.onclick = async () => {
                await copyToClipboard(n.text);
                copyBtn.textContent = '✓';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy';
                }, 1000);
            };
            
            // Delete button with confirmation for long notes
            const del = document.createElement('button');
            del.className = 'px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold shadow-md hover:shadow-lg transition active:scale-95';
            del.textContent = 'Delete';
            del.onclick = () => {
                // Extra confirmation for long notes
                const confirmMessage = n.text.length > 500 
                    ? `This is a long note (${n.text.length} characters). Are you sure you want to delete it?`
                    : 'Delete this note?';
                    
                if (!confirm(confirmMessage)) return;
                
                li.style.transition = 'transform .18s ease, opacity .18s ease';
                li.style.transform = 'scale(0.98) translateY(6px)';
                li.style.opacity = '0';
                setTimeout(() => {
                    const updated = loadNotes().filter((_, i) => i !== idx);
                    saveNotes(updated);
                    renderNotes();
                }, 160);
            };
            
            actions.appendChild(copyBtn);
            actions.appendChild(del);
            li.appendChild(contentWrapper);
            li.appendChild(actions);
            notesList.appendChild(li);
        });
    }

    function maybeShowCookieBar() {
        console.log('Checking consent cookie:', getCookie(CONSENT_COOKIE));
        if (!getCookie(CONSENT_COOKIE) && cookieBar) {
            console.log('Showing cookie bar');
            cookieBar.classList.remove('hidden');
        }
    }
    
    function acceptCookies() {
        console.log('Accepting cookies');
        setCookie(CONSENT_COOKIE, 'true', { days: 365 });
        if (cookieBar) cookieBar.classList.add('hidden');
    }

    // Initialize theme from cookie or default to dark
    const savedTheme = getCookie(THEME_COOKIE) || 'dark';
    console.log('Initial theme from cookie:', savedTheme);
    applyTheme(savedTheme);
    
    // Initialize draft from sessionStorage
    if (draftEl) {
        draftEl.value = loadDraft();
        if (charCount) charCount.textContent = draftEl.value.length + ' chars';
    }

    // ENHANCED: Event listeners with better feedback
    if (draftEl) {
        draftEl.addEventListener('input', () => {
            saveDraft(draftEl.value);
            if (charCount) {
                const length = draftEl.value.length;
                let countText = length + ' chars';
                
                // Add warnings for very long text
                if (length > 2000) {
                    countText += ' (Very long!)';
                    charCount.className = 'text-xs opacity-70 char-count warning';
                } else if (length > 1000) {
                    countText += ' (Long)';
                    charCount.className = 'text-xs opacity-70 char-count long';
                } else {
                    charCount.className = 'text-xs opacity-70';
                }
                
                charCount.textContent = countText;
            }
        });
        
        // Add paste event handler to warn about very long content
        draftEl.addEventListener('paste', (e) => {
            setTimeout(() => {
                if (draftEl.value.length > 5000) {
                    alert('⚠️ Very long text detected! Consider breaking it into smaller notes for better readability.');
                }
            }, 100);
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const text = draftEl.value.trim();
            if (!text) return;
            
            // Warning for extremely long notes
            if (text.length > 10000) {
                if (!confirm(`This note is very long (${text.length} characters). Save anyway?`)) {
                    return;
                }
            }
            
            const notes = loadNotes();
            notes.unshift({ text, ts: Date.now() });
            saveNotes(notes);
            renderNotes();
            draftEl.value = '';
            if (charCount) {
                charCount.textContent = '0 chars';
                charCount.className = 'text-xs opacity-70';
            }
            clearDraftStorage();
            
            // Enhanced feedback animation
            if (countBadge) {
                countBadge.style.transform = 'scale(1.06)';
                countBadge.style.background = '#10b981';
                setTimeout(() => {
                    countBadge.style.transform = '';
                    countBadge.style.background = '';
                }, 140);
            }
        });
    }

    if (clearDraftBtn) {
        clearDraftBtn.addEventListener('click', () => {
            if (draftEl.value.length > 500) {
                if (!confirm('Clear this long draft?')) return;
            }
            
            draftEl.value = '';
            if (charCount) {
                charCount.textContent = '0 chars';
                charCount.className = 'text-xs opacity-70';
            }
            clearDraftStorage();
        });
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            const notes = loadNotes();
            const totalChars = notes.reduce((sum, note) => sum + note.text.length, 0);
            const confirmMessage = totalChars > 1000 
                ? `Delete all ${notes.length} notes (${totalChars} total characters)?`
                : `Delete all ${notes.length} saved notes?`;
                
            if (!confirm(confirmMessage)) return;
            saveNotes([]);
            renderNotes();
        });
    }

    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (acceptCookiesBtn) acceptCookiesBtn.addEventListener('click', acceptCookies);

    // Initialize the app
    maybeShowCookieBar();
    renderNotes();

    // ---------- Learn modal (three concept buttons) ----------
    const learnLocalBtn = document.getElementById('learnLocal');
    const learnSessionBtn = document.getElementById('learnSession');
    const learnCookiesBtn = document.getElementById('learnCookies');
    const learnModal = document.getElementById('learnModal');
    const learnTitle = document.getElementById('learnTitle');
    const learnBody = document.getElementById('learnBody');
    const closeLearn = document.getElementById('closeLearn');

    const sections = {
    localStorage: {
        title: 'Learn: localStorage',
        html: `<div class="space-y-4">
            <div class="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-blue-400 mb-2">🏪 Think of localStorage as your browser's personal storage box</h4>
                <p>It's like a magic box that keeps your stuff safe forever! Even if you close your browser, turn off your computer, or come back next week - your data will still be there.</p>
                <p class="mt-2 text-sm opacity-80"><strong>How much can it hold?</strong> About 5-10MB (that's a lot of notes!)</p>
            </div>
            
            <div class="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-green-400 mb-2">💡 See it in action right here!</h4>
                <p>When you write a note and click "Save Note", we put it in localStorage. That's why your notes are still here when you:</p>
                <ul class="list-disc pl-5 mt-2 space-y-1 text-sm">
                    <li>🔄 Refresh this page</li>
                    <li>❌ Close your browser and open it again</li>
                    <li>🔌 Even restart your computer!</li>
                </ul>
                <p class="mt-2 text-xs opacity-60">We save your notes with the key: <code class="bg-white/10 px-1 rounded">${LS_KEY}</code></p>
            </div>

            <div class="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-purple-400 mb-2">🔬 Try this experiment!</h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Step 1:</strong> Write something in the textarea above and click "Save Note"</p>
                    <p><strong>Step 2:</strong> Now refresh this page (press F5 or Ctrl+R)</p>
                    <p><strong>Step 3:</strong> Ta-da! Your note is still here! 🎉</p>
                    <p><strong>Step 4:</strong> Want to see the magic? Press F12 → Application tab → Local Storage</p>
                </div>
            </div>

            <div class="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-orange-400 mb-2">🤔 Why not use cookies instead?</h4>
                <p class="text-sm">Imagine sending a letter with a huge photo attached every time you visit a website - that would be slow! Cookies get sent with every request, but localStorage stays in your browser, making things faster.</p>
            </div>
        </div>`
    },
    sessionStorage: {
        title: 'Learn: sessionStorage',
        html: `<div class="space-y-4">
            <div class="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-cyan-400 mb-2">📑 Think of sessionStorage as a sticky note on your browser tab</h4>
                <p>It remembers things only while your browser tab is open. Close the tab? Poof! The sticky note disappears. It's perfect for temporary stuff you don't want to keep forever.</p>
                <p class="mt-2 text-sm opacity-80"><strong>How much can it hold?</strong> About 5MB per tab</p>
            </div>
            
            <div class="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-green-400 mb-2">💡 See it working in the draft area above!</h4>
                <p>Every time you type in the "Draft" box, we automatically save it to sessionStorage. This way, if you accidentally refresh the page, your work isn't lost!</p>
                <p class="mt-2 text-xs opacity-60">We save your draft with the key: <code class="bg-white/10 px-1 rounded">${SS_DRAFT_KEY}</code></p>
            </div>

            <div class="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-purple-400 mb-2">🔬 Try this cool experiment!</h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Step 1:</strong> Type something in the "Draft" textarea above</p>
                    <p><strong>Step 2:</strong> Refresh this page - your text is still there! ✨</p>
                    <p><strong>Step 3:</strong> Open this website in a NEW tab - the draft will be empty there!</p>
                    <p><strong>Step 4:</strong> Close this tab and reopen the website - your draft is gone!</p>
                </div>
            </div>

            <div class="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-orange-400 mb-2">🤔 Why not use localStorage for drafts?</h4>
                <p class="text-sm">Imagine writing different letters in different rooms. sessionStorage is like each room having its own notepad - perfect for keeping different drafts separate!</p>
            </div>
        </div>`
    },
    cookies: {
        title: 'Learn: cookies',
        html: `<div class="space-y-4">
            <div class="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-yellow-400 mb-2">🍪 Think of cookies as tiny notes that travel with you</h4>
                <p>Every time you visit a website, these tiny notes get sent along automatically. They're small but very useful for remembering things like "Hey, this person likes dark mode!"</p>
                <p class="mt-2 text-sm opacity-80"><strong>How much can they hold?</strong> About 4KB each (very tiny!)</p>
            </div>
            
            <div class="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-green-400 mb-2">💡 We use cookies for your preferences here</h4>
                <p>This website uses just 2 small cookies:</p>
                <ul class="list-disc pl-5 mt-2 space-y-1 text-sm">
                    <li>🌙 <strong>Theme cookie:</strong> Remembers if you like dark or light mode (for 120 days)</li>
                    <li>✅ <strong>Consent cookie:</strong> Remembers you clicked "Got it" (for 365 days)</li>
                </ul>
            </div>

            <div class="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-purple-400 mb-2">🔬 Try this simple test!</h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Step 1:</strong> Click the 🌙/☀️ button above to change themes</p>
                    <p><strong>Step 2:</strong> Refresh the page - your theme choice is remembered! 🎨</p>
                    <p><strong>Step 3:</strong> Press F12 → Application tab → Cookies to see them</p>
                    <p class="text-xs opacity-60">Pretty cool, right? The website "remembers" your choice!</p>
                </div>
            </div>

            <div class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-red-400 mb-2">⚠️ Good to know about cookies</h4>
                <ul class="list-disc pl-5 space-y-1 text-sm">
                    <li>They travel with every request (like carrying a business card everywhere)</li>
                    <li>They're tiny, so don't use them for big data</li>
                    <li>Websites need your permission to use them (that's why you see cookie banners!)</li>
                    <li>They're essential for things like "staying logged in"</li>
                </ul>
            </div>

            <div class="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 class="font-semibold text-blue-400 mb-2">🎓 Quick summary</h4>
                <div class="text-sm space-y-1">
                    <p>💾 <strong>localStorage:</strong> "Remember this forever!"</p>
                    <p>📝 <strong>sessionStorage:</strong> "Remember this until I close the tab"</p>
                    <p>🍪 <strong>Cookies:</strong> "Take this note with you everywhere"</p>
                </div>
            </div>
        </div>`
    }
};


    function openLearn(which) {
        const sec = sections[which];
        if (!sec) return;
        learnTitle.textContent = sec.title;
        learnBody.innerHTML = sec.html;
        learnModal.classList.remove('hidden');
    }
    
    function closeLearnModal() {
        learnModal.classList.add('hidden');
    }

    if (learnLocalBtn) learnLocalBtn.addEventListener('click', () => openLearn('localStorage'));
    if (learnSessionBtn) learnSessionBtn.addEventListener('click', () => openLearn('sessionStorage'));
    if (learnCookiesBtn) learnCookiesBtn.addEventListener('click', () => openLearn('cookies'));
    if (closeLearn) closeLearn.addEventListener('click', closeLearnModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !learnModal.classList.contains('hidden')) closeLearnModal();
    });
});
