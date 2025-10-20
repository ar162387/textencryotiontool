const API_URL = 'http://localhost:3000/api';

// DOM Elements
const form = document.getElementById('cryptoForm');
const inputText = document.getElementById('inputText');
const algorithm = document.getElementById('algorithm');
const secretKey = document.getElementById('secretKey');
const submitBtn = document.getElementById('submitBtn');
const clearBtn = document.getElementById('clearBtn');
const resultCard = document.getElementById('resultCard');
const resultText = document.getElementById('resultText');
const copyBtn = document.getElementById('copyBtn');
const alertBox = document.getElementById('alert');
const modeBtns = document.querySelectorAll('.mode-btn');
const inputLabel = document.getElementById('inputLabel');
const btnText = document.getElementById('btnText');
const resultTitle = document.getElementById('resultTitle');
const resultInfo = document.getElementById('resultInfo');
const keyGroup = document.getElementById('keyGroup');

let currentMode = 'encrypt';

// Mode switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentMode = btn.dataset.mode;
        
        // Update active state
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update UI text
        if (currentMode === 'encrypt') {
            inputLabel.textContent = 'Enter Text to Encrypt:';
            btnText.textContent = 'Encrypt';
            submitBtn.querySelector('.icon').textContent = '🔒';
            inputText.placeholder = 'Type your message here...';
        } else {
            inputLabel.textContent = 'Enter Text to Decrypt:';
            btnText.textContent = 'Decrypt';
            submitBtn.querySelector('.icon').textContent = '🔓';
            inputText.placeholder = 'Paste your encrypted text here...';
        }
        
        // Reset result
        hideResult();
        hideAlert();
    });
});

// Show/hide key input based on algorithm
algorithm.addEventListener('change', () => {
    const selectedAlgo = algorithm.value;
    
    // Show key input for AES and DES
    if (selectedAlgo === 'aes' || selectedAlgo === 'des') {
        keyGroup.classList.remove('hidden');
    } else {
        keyGroup.classList.add('hidden');
    }
    
    // Disable decrypt mode for hash algorithms
    if ((selectedAlgo === 'sha256' || selectedAlgo === 'md5') && currentMode === 'decrypt') {
        showAlert('Hash functions cannot be decrypted. Please switch to Encrypt mode.', 'error');
    }
});

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const text = inputText.value.trim();
    const algo = algorithm.value;
    const key = secretKey.value.trim();
    
    // Validation
    if (!text) {
        showAlert('Please enter some text', 'error');
        return;
    }
    
    if (!algo) {
        showAlert('Please select an algorithm', 'error');
        return;
    }
    
    // Prevent decryption of hash
    if ((algo === 'sha256' || algo === 'md5') && currentMode === 'decrypt') {
        showAlert('Hash functions cannot be decrypted (one-way only)', 'error');
        return;
    }
    
    // Disable button and show loading
    submitBtn.disabled = true;
    const originalBtnText = btnText.textContent;
    btnText.textContent = 'Processing...';
    
    try {
        const endpoint = currentMode === 'encrypt' ? '/encrypt' : '/decrypt';
        const response = await fetch(API_URL + endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text, algorithm: algo, key })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Operation failed');
        }
        
        // Display result
        showResult(data.result, algo, data.isHash);
        showAlert(`${currentMode === 'encrypt' ? 'Encryption' : 'Decryption'} successful!`, 'success');
        
    } catch (error) {
        showAlert(error.message, 'error');
        hideResult();
    } finally {
        submitBtn.disabled = false;
        btnText.textContent = originalBtnText;
    }
});

// Clear button
clearBtn.addEventListener('click', () => {
    form.reset();
    hideResult();
    hideAlert();
    keyGroup.classList.add('hidden');
});

// Copy button
copyBtn.addEventListener('click', async () => {
    const text = resultText.value;
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Visual feedback
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<span class="icon">✓</span> Copied!';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
        
    } catch (error) {
        // Fallback for older browsers
        resultText.select();
        document.execCommand('copy');
        showAlert('Copied to clipboard!', 'success');
    }
});

// Helper functions
function showResult(result, algo, isHash = false) {
    resultText.value = result;
    resultCard.style.display = 'block';
    
    if (currentMode === 'encrypt') {
        resultTitle.textContent = 'Encrypted Text';
    } else {
        resultTitle.textContent = 'Decrypted Text';
    }
    
    // Show algorithm info
    const algoNames = {
        'caesar': 'Caesar Cipher',
        'aes': 'AES Encryption',
        'des': '3DES Encryption',
        'base64': 'Base64 Encoding',
        'sha256': 'SHA-256 Hash',
        'md5': 'MD5 Hash'
    };
    
    let infoHTML = `<strong>Algorithm:</strong> ${algoNames[algo] || algo.toUpperCase()}`;
    
    if (isHash) {
        infoHTML += '<br><strong>Note:</strong> This is a one-way hash and cannot be decrypted.';
    }
    
    if (algo === 'aes' || algo === 'des') {
        infoHTML += '<br><strong>Important:</strong> Remember your secret key for decryption!';
    }
    
    resultInfo.innerHTML = infoHTML;
    
    // Scroll to result
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideResult() {
    resultCard.style.display = 'none';
    resultText.value = '';
}

function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `alert ${type}`;
    alertBox.style.display = 'block';
    
    // Auto-hide success messages
    if (type === 'success') {
        setTimeout(() => {
            hideAlert();
        }, 3000);
    }
}

function hideAlert() {
    alertBox.style.display = 'none';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    keyGroup.classList.add('hidden');
    console.log('🔐 Text Encryption Tool initialized');
});

