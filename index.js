require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const USDC_CONTRACT = '0x036CbD53842c5426634e7929541eC2318f3dCF7e'; // Base Sepolia USDC

function verifyMove(input) {
  // Integration point: call Dance Verify API in production
  return {
    status: 'recorded',
    confidence: 0.85,
    style_valid: true,
    move_name: input.move_name,
    style: input.style
  };
}

function paymentRequired(amount, payee, token) {
  return { error: 'Payment Required', payment: { amount: amount.toString(), token, payee } };
}

app.post('/verify', (req, res) => {
  const paymentHeader = req.headers['x-402-payment'];
  if (!paymentHeader) {
    return res.status(402).json(paymentRequired(10000, process.env.WALLET_ADDRESS || '0xSimulated', USDC_CONTRACT));
  }
  // In production, validate the payment proof cryptographically
  const result = verifyMove(req.body);
  res.json({ receipt_id: 'dv_' + Date.now(), result });
});

app.listen(PORT, () => console.log(`Commerce server listening on ${PORT}`));