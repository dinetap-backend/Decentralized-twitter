# 🐦 Web3Twitter - Decentralized Social Network

![Web3Twitter Screenshot](link-to-your-screenshot-if-available)

A fully decentralized Twitter clone built on Ethereum. Users can post tweets, like content, and follow other users, all powered by smart contracts. The application features a professional black & gray aesthetic and automatic network switching.

**Live Demo:** [https://decentralized-twitter-six.vercel.app](https://decentralized-twitter-six.vercel.app)

## ✨ Features

- ✅ **Connect Wallet** - Seamless MetaMask integration
- ✅ **Create Tweets** - Post your thoughts (0.001 ETH fee)
- ✅ **Like/Unlike** - Engage with content
- ✅ **Follow/Unfollow** - Build your network
- ✅ **Real-time Feed** - See all tweets
- ✅ **Profile View** - Your stats and tweets
- ✅ **Auto Network Switch** - Automatically switches to Sepolia
- ✅ **Black & Gray Aesthetic** - Professional, modern design
- ✅ **Fully Responsive** - Works on mobile, tablet, desktop

## 🛠️ Tech Stack

- **Frontend Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **Blockchain Interaction:** [ethers.js](https://docs.ethers.org/)
- **Smart Contract:** Solidity (deployed on Sepolia)
- **Deployment:** [Vercel](https://vercel.com/)

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MetaMask](https://metamask.io/) browser extension
- Some SepoliaETH for transactions (get from a [faucet](https://sepoliafaucet.com/))

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/dinetap-backend/Decentralized-twitter.git
cd Decentralized-twitter

2. Install Dependencies
bash

cd frontend
npm install

3. Configure Environment

Create a .env.local file in the frontend directory:
env

NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourDeployedContractAddress
NEXT_PUBLIC_NETWORK_ID=11155111

4. Run the Development Server
bash

npm run dev

5. Open Your Browser

Navigate to http://localhost:3000
📁 Project Structure
text

Decentralized-twitter/
├── frontend/
│   ├── src/
│   │   ├── components/     # React components (TweetCard, Feed, etc.)
│   │   ├── context/        # Web3 context provider
│   │   ├── pages/          # Next.js pages (_app, index)
│   │   ├── styles/         # Global CSS with Tailwind
│   │   └── utils/          # ABI and helper functions
│   ├── public/             # Static assets
│   ├── .env.local          # Environment variables (not in repo)
│   └── package.json        # Frontend dependencies
└── README.md

🔧 Smart Contract

The application interacts with a custom Twitter smart contract deployed on the Sepolia testnet. Key functions include:

    createTweet(string memory _ipfsHash) - Creates a new tweet (requires 0.001 ETH)

    likeTweet(uint256 _tweetId) - Likes a tweet

    follow(address _user) - Follows another user

    unfollow(address _user) - Unfollows a user

🎨 Design Philosophy

    Dark Theme: Easy on the eyes for extended use

    Glassmorphism: Modern card designs with backdrop blur

    Smooth Animations: Subtle transitions for a polished feel

    Accessibility: High contrast and clear typography

🚢 Deployment

This project is configured for easy deployment on Vercel:

    Push your code to GitHub

    Import the project on Vercel

    Set the Root Directory to frontend

    Add environment variables:

        NEXT_PUBLIC_CONTRACT_ADDRESS

        NEXT_PUBLIC_NETWORK_ID

    Deploy!

Every push to the main branch will automatically redeploy.
⚠️ Troubleshooting
"Contract not initialized"

    Verify your contract address in .env.local

    Ensure you're connected to the Sepolia network

    Check that the contract is deployed correctly

"Transaction likely to fail"

    Make sure you have enough SepoliaETH

    The contract requires exactly 0.001 ETH per tweet

MetaMask issues

    The app will automatically prompt you to switch to Sepolia

    If stuck, try restarting your browser or reinstalling MetaMask

🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

    Fork the repository

    Create your feature branch (git checkout -b feature/AmazingFeature)

    Commit your changes (git commit -m 'Add some AmazingFeature')

    Push to the branch (git push origin feature/AmazingFeature)

    Open a Pull Request

📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
🙏 Acknowledgments

    Built with Next.js

    Styled with TailwindCSS

    Powered by Ethereum

    Deployed on Vercel

📞 Contact

Project Link: https://github.com/dinetap-backend/Decentralized-twitter

⭐ If you found this project helpful, please give it a star on GitHub!
text


### 📝 Instructions to Add This README

1. **Save the content above** to a file named `README.md` in your project's root directory.

2. **Add and commit it to GitHub**:
   ```bash
   # From your project root
   git add README.md
   git commit -m "Add comprehensive README with live demo link"
   git push origin main
