# ALU Stacks | Builder Passport

ALU Stacks is a premium web application dashboard built for the Stacks Talent Protocol Builder event. It serves as a decentralized "Builder Passport" where developers can showcase their Stacks ecosystem contributions, Talent Protocol reputation, and securely connect their Stacks-compatible wallets.

## Features
- **Premium Design:** Implements a visually stunning dark mode UI using vanilla CSS, glassmorphism, dynamic gradients, and micro-animations.
- **Stacks Wallet Connection:** Fully integrated with `@stacks/connect` and `@stacks/network` to allow users to connect their Stacks mainnet wallets (e.g., Leather, Xverse).
- **Builder Dashboard:** A responsive grid displaying Talent Protocol reputation scores and recent Stacks on-chain activities (simulated data).
- **Vite + React:** Built for speed and optimal developer experience.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Stacks-compatible wallet extension (e.g., Leather Wallet, Xverse)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Earnwithalee7890/-ALU-Stacks.git
   cd -ALU-Stacks
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173`).

## Connecting a Wallet
Click the **"Connect Wallet"** button in the top right corner. This will prompt your installed Stacks wallet extension to authenticate. Once connected, your Stacks Mainnet address will be displayed.

## Tech Stack
- React 19
- Vite
- Vanilla CSS (Custom Design System)
- `@stacks/connect`
- `lucide-react` (Icons)
