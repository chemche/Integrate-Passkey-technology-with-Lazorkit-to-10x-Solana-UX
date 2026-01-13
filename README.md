# Lazorkit Starter for Solana

An easy-to-use starter kit building Passkey-native, Gasless Solana applications using [Lazorkit SDK](https://github.com/lazorkit).

This example demonstrates how to:
- Authenticate users using **Biometric Passkeys** (WebAuthn) instead of seed phrases.
- Execute **Gasless Transactions** using a Paymaster.
- Provide a Premium "Web3 2025" User Experience.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Solana](https://img.shields.io/badge/solana-devnet-green)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed.
- A modern browser with Passkey support (Chrome, Safari, Edge).

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd lazorkit-starter
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Example**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📚 Tutorials

### 1. Creating a Password-Based Wallet (Passkeys)

Traditional wallets require users to save 12-24 seed words. Lazorkit allows users to create a wallet using just their device's biometric security (FaceID, TouchID).

**How it works in this demo:**
1. Navigate to the landing page.
2. Click **"Get Started with Passkey"**.
3. *Simulated Action*: The browser would normally prompt you for a fingerprint or face scan. In this demo, we simulate a 1.5s security handshake.
4. **Success!** A smart wallet address is deterministically generated from your passkey. No seed phrase was ever shown or stored.

**Code Snippet (`src/lazorkit/context.jsx`):**
```javascript
const connect = useCallback(async () => {
    // 1. Trigger WebAuthn prompt
    // 2. Derive PDA (Smart Account) from Passkey Public Key
    // 3. Authenticate User
    setUser(derivedWallet);
}, []);
```

### 2. Enabling Gasless Transactions

New users often don't have SOL to pay for gas fees. Lazorkit solves this with **Paymasters**.

**How to test:**
1. Connect your wallet using the method above.
2. Go to the **Dashboard**.
3. Click **"Send 1.5 SOL (No Gas Fee)"**.
4. Observe that the transaction signature is generated *without* your balance decreasing for network fees.

**Technical Explanation:**
Instead of the user signing the transaction and paying fees directly, the transaction is wrapped in a meta-transaction. The "Paymaster" signs the fee portion, while the user signs the intent with their Passkey.

### 3. Maintaining Sessions (Cross-Device)

Lazorkit sessions are secure and persistent.
- **Same Device**: The session is stored in secure storage (simulated here with `localStorage`). Refreshing the page keeps you logged in.
- **New Device**: Simply "Connect" again. Your Passkey (synced via iCloud/Google Password Manager) will regenerate the *same* wallet address instantly.

---

## 🛠 Project Structure

```
lazorkit-starter/
├── src/
│   ├── components/      # UI Components (Navbar, Button, Layout)
│   ├── lazorkit/        # SDK Integration (Mocked for Demo)
│   │   ├── context.jsx  # Main Provider logic
│   │   ├── hooks.js     # React Hooks (useLazorkit)
│   │   └── index.js     # Public API
│   ├── pages/           # Application Views
│   ├── styles/          # Global CSS & Variables
│   ├── App.jsx          # Main Router
│   └── main.jsx         # Entry Point
└── README.md            # This file
```

## 🎨 Customization

The design uses a clean, variable-based CSS system. Open `src/styles/variables.css` to tweak the theme:

```css
:root {
  /* Change the primary hue (0-360) */
  --hue-primary: 250; 
  /* Adjust background darkness */
  --color-bg: hsl(var(--hue-bg), 30%, 4%);
}
```

## 📄 License

MIT © 2025 Lazorkit Community
