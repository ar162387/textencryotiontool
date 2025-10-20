# Web-Based Text Encryption Tool

A comprehensive single-page web application for encrypting and decrypting text using various cryptographic algorithms.

## 🚀 Features

### Core Features
- ✅ **Multiple Encryption Algorithms**:
  - Caesar Cipher (Classical substitution cipher)
  - AES (Advanced Encryption Standard)
  - 3DES (Triple Data Encryption Standard)
  - Base64 (Encoding)
  - SHA-256 (Cryptographic hash)
  - MD5 (Message digest)

- ✅ **Encryption & Decryption**: Full support for both operations
- ✅ **Custom Secret Keys**: Use your own keys for AES and 3DES
- ✅ **Input Validation**: Prevents empty inputs and ensures algorithm selection
- ✅ **Copy to Clipboard**: One-click copy functionality
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Modern UI**: Beautiful, intuitive interface

### Advanced Features
- Hash algorithms (SHA-256, MD5) for one-way encryption
- Visual mode switching between encrypt/decrypt
- Real-time algorithm information
- Error handling and user feedback
- Automatic result display

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Encryption**: CryptoJS library
- **Design**: Modern CSS with animations and responsive layout

## 📦 Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   ```
   http://localhost:3000
   ```

## 🎯 Usage

### Encrypting Text
1. Select "Encrypt" mode (default)
2. Enter your plain text in the input field
3. Choose an encryption algorithm from the dropdown
4. (Optional) Enter a custom secret key for AES/3DES
5. Click "Encrypt" button
6. Copy the encrypted result

### Decrypting Text
1. Select "Decrypt" mode
2. Paste the encrypted text
3. Select the same algorithm used for encryption
4. (Optional) Enter the same secret key if one was used
5. Click "Decrypt" button
6. View the decrypted message

### Important Notes
- **Hash Functions (SHA-256, MD5)**: These are one-way only and cannot be decrypted
- **Secret Keys**: Remember your custom keys for AES/3DES - you'll need them for decryption
- **Caesar Cipher**: Uses a fixed shift of 3 for simplicity
- **Base64**: This is encoding, not encryption (easily reversible)

## 📁 Project Structure

```
is02/
├── server.js           # Express server with encryption/decryption logic
├── package.json        # Node.js dependencies
├── public/
│   ├── index.html     # Main HTML page
│   ├── styles.css     # Styling and animations
│   └── app.js         # Client-side JavaScript
└── README.md          # This file
```

## 🔐 Algorithm Details

### Caesar Cipher
- **Type**: Substitution cipher
- **Security**: Low (educational purposes)
- **Use Case**: Understanding basic cryptography

### AES (Advanced Encryption Standard)
- **Type**: Symmetric encryption
- **Security**: High (industry standard)
- **Use Case**: Secure data encryption

### 3DES (Triple DES)
- **Type**: Symmetric encryption
- **Security**: Medium-High
- **Use Case**: Legacy system compatibility

### Base64
- **Type**: Encoding (not encryption)
- **Security**: None (easily reversible)
- **Use Case**: Data transmission, encoding binary data

### SHA-256
- **Type**: Cryptographic hash
- **Security**: Very High
- **Use Case**: Password hashing, data integrity

### MD5
- **Type**: Message digest
- **Security**: Low (deprecated for security)
- **Use Case**: Checksums, non-critical hashing

## 🎨 UI Features

- **Mode Switching**: Toggle between encrypt/decrypt modes
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Feedback**: Animations and color-coded alerts
- **Copy Functionality**: One-click copy with visual confirmation
- **Algorithm Info Cards**: Learn about each encryption method

## 🔧 API Endpoints

### POST /api/encrypt
Encrypts text using the specified algorithm.

**Request Body**:
```json
{
  "text": "Hello World",
  "algorithm": "aes",
  "key": "optional-secret-key"
}
```

**Response**:
```json
{
  "success": true,
  "result": "encrypted-text",
  "algorithm": "aes",
  "isHash": false
}
```

### POST /api/decrypt
Decrypts text using the specified algorithm.

**Request Body**:
```json
{
  "text": "encrypted-text",
  "algorithm": "aes",
  "key": "optional-secret-key"
}
```

**Response**:
```json
{
  "success": true,
  "result": "Hello World",
  "algorithm": "aes"
}
```

## 🚦 Error Handling

The application includes comprehensive error handling:
- Empty input validation
- Algorithm selection validation
- Hash decryption prevention
- Invalid key detection
- Server error messages
- User-friendly error display

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

ISC

## 👨‍💻 Development

Built as an educational project to demonstrate:
- Frontend/backend integration
- RESTful API design
- Cryptographic implementations
- Modern web development practices
- User experience design

## 🎓 Educational Value

This tool helps students understand:
- Different types of encryption algorithms
- Symmetric vs asymmetric encryption
- Hashing vs encryption
- Client-server architecture
- API development
- Frontend JavaScript
- CSS animations and responsive design

---

**Note**: This is an educational tool. For production applications, use established cryptographic libraries and follow security best practices.

