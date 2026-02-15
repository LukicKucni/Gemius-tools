// === FUNKCIJA ZA OTVARANJE ALATA ===
function openTool(toolId) {
    if (toolId === 'url-replacer') {
        showUrlReplacer();
    }
}

// === FUNKCIJA ZA PRIKAZ URL REPLACER ALATA ===
function showUrlReplacer() {
    const toolHTML = `
        <div class="tool-container">
            <div class="tool-header">
                <button class="back-btn" id="backBtn">
                    ← Back to Tools
                </button>
                <h1 class="tool-title">URL Character Replacer</h1>
                <p class="tool-subtitle">Replace specific characters in URLs and UTM parameters</p>
            </div>

            <div class="tool-content">
                <div class="input-group">
                    <label for="urlInput">Enter URL:</label>
                    <textarea 
                        id="urlInput" 
                        placeholder="https://example.com?utm_source=newsletter&utm_medium=email"
                        rows="4"
                    ></textarea>
                </div>

                <div class="replace-inputs">
                    <div class="input-group">
                        <label for="findChar">Character to replace:</label>
                        <input 
                            type="text" 
                            id="findChar" 
                            placeholder=""/, (, ), %...""
                            maxlength="10"
                        >
                    </div>

                    <div class="replace-arrow">→</div>

                    <div class="input-group">
                        <label for="replaceChar">Replace with:</label>
                        <input 
                            type="text" 
                            id="replaceChar" 
                            placeholder=""/, (, ), %...""
                            maxlength="10"
                        >
                    </div>
                </div>

                <button class="btn btn-primary btn-replace" id="replaceBtn">
                    Replace Characters
                </button>

                <div id="resultSection" class="result-section" style="display: none;">
                    <div class="result-header">
                        <h3>Result:</h3>
                        <button class="btn-copy" id="copyBtn">
                            Copy
                        </button>
                    </div>
                    <textarea 
                        id="resultOutput" 
                        readonly
                        rows="4"
                    ></textarea>
                    <p class="result-info">
                        <span id="replaceCount">0</span> replacement(s) made
                    </p>
                </div>
            </div>
        </div>
    `;

    const mainSection = document.querySelector('.main .container');
    mainSection.innerHTML = toolHTML;

    // Dodaj event listeners POSLE što se HTML doda
    document.getElementById('backBtn').addEventListener('click', goBack);
    document.getElementById('replaceBtn').addEventListener('click', replaceCharacters);
    document.getElementById('copyBtn').addEventListener('click', copyResult);
}

// === FUNKCIJA ZA ZAMENU KARAKTERA ===
function replaceCharacters() {
    const urlInput = document.getElementById('urlInput').value;
    const findChar = document.getElementById('findChar').value;
    const replaceChar = document.getElementById('replaceChar').value;

    if (!urlInput) {
        alert('Please enter a URL');
        return;
    }

    if (!findChar) {
        alert('Please enter a character to replace');
        return;
    }

    const result = urlInput.split(findChar).join(replaceChar);
    const count = (urlInput.match(new RegExp(escapeRegex(findChar), 'g')) || []).length;

    document.getElementById('resultOutput').value = result;
    document.getElementById('replaceCount').textContent = count;
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
}

// === HELPER FUNKCIJA ===
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// === FUNKCIJA ZA KOPIRANJE ===
function copyResult() {
    const resultOutput = document.getElementById('resultOutput');
    resultOutput.select();
    document.execCommand('copy');

    const copyBtn = document.getElementById('copyBtn');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = '✓ Copied!';
    copyBtn.style.background = '#10b981';

    setTimeout(function() {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '';
    }, 2000);
}

// === FUNKCIJA ZA POVRATAK ===
function goBack() {
    location.reload();
}