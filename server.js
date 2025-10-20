const express = require('express');
const cors = require('cors');
const CryptoJS = require('crypto-js');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Caesar Cipher encryption
function caesarEncrypt(text, shift = 3) {
  return text.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const isUpperCase = code >= 65 && code <= 90;
      const base = isUpperCase ? 65 : 97;
      return String.fromCharCode(((code - base + shift) % 26) + base);
    }
    return char;
  }).join('');
}

// Caesar Cipher decryption
function caesarDecrypt(text, shift = 3) {
  return caesarEncrypt(text, 26 - shift);
}

// Encryption endpoint
app.post('/api/encrypt', (req, res) => {
  try {
    const { text, algorithm, key } = req.body;

    // Validation
    if (!text || !algorithm) {
      return res.status(400).json({ 
        error: 'Text and algorithm are required' 
      });
    }

    let result;

    switch (algorithm) {
      case 'caesar':
        result = caesarEncrypt(text);
        break;

      case 'aes':
        const aesKey = key || 'default-secret-key-123';
        result = CryptoJS.AES.encrypt(text, aesKey).toString();
        break;

      case 'des':
        const desKey = key || 'default-secret-key-123';
        result = CryptoJS.TripleDES.encrypt(text, desKey).toString();
        break;

      case 'base64':
        result = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(text));
        break;

      case 'sha256':
        result = CryptoJS.SHA256(text).toString();
        break;

      case 'md5':
        result = CryptoJS.MD5(text).toString();
        break;

      default:
        return res.status(400).json({ 
          error: 'Invalid algorithm selected' 
        });
    }

    res.json({ 
      success: true, 
      result,
      algorithm,
      isHash: algorithm === 'sha256' || algorithm === 'md5'
    });

  } catch (error) {
    console.error('Encryption error:', error);
    res.status(500).json({ 
      error: 'Encryption failed: ' + error.message 
    });
  }
});

// Decryption endpoint
app.post('/api/decrypt', (req, res) => {
  try {
    const { text, algorithm, key } = req.body;

    // Validation
    if (!text || !algorithm) {
      return res.status(400).json({ 
        error: 'Text and algorithm are required' 
      });
    }

    // Check if algorithm is a hash (cannot be decrypted)
    if (algorithm === 'sha256' || algorithm === 'md5') {
      return res.status(400).json({ 
        error: 'Hash functions cannot be decrypted (one-way only)' 
      });
    }

    let result;

    switch (algorithm) {
      case 'caesar':
        result = caesarDecrypt(text);
        break;

      case 'aes':
        const aesKey = key || 'default-secret-key-123';
        const decryptedAES = CryptoJS.AES.decrypt(text, aesKey);
        result = decryptedAES.toString(CryptoJS.enc.Utf8);
        if (!result) {
          throw new Error('Decryption failed - invalid key or corrupted data');
        }
        break;

      case 'des':
        const desKey = key || 'default-secret-key-123';
        const decryptedDES = CryptoJS.TripleDES.decrypt(text, desKey);
        result = decryptedDES.toString(CryptoJS.enc.Utf8);
        if (!result) {
          throw new Error('Decryption failed - invalid key or corrupted data');
        }
        break;

      case 'base64':
        result = CryptoJS.enc.Base64.parse(text).toString(CryptoJS.enc.Utf8);
        break;

      default:
        return res.status(400).json({ 
          error: 'Invalid algorithm selected' 
        });
    }

    res.json({ 
      success: true, 
      result,
      algorithm 
    });

  } catch (error) {
    console.error('Decryption error:', error);
    res.status(500).json({ 
      error: 'Decryption failed: ' + error.message 
    });
  }
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🔐 Encryption Tool Server running on http://localhost:${PORT}`);
});

