# dancetech-agentic-commerce-snuh6k

Agentic commerce skill for dance move verification using USDC/x402.

## Setup

1. npm install
2. Create a Privy wallet: node createWallet.js (requires PRIVY_APP_ID and PRIVY_APP_SECRET)
3. Set WALLET_ADDRESS in .env
4. npm start

## API

POST /verify with JSON body { style, move_name }.
Include header X-402-Payment: {"txHash":"...","signature":"..."} after paying 0.01 USDC to the wallet.

## License

MIT