const fetch = globalThis.fetch;
const { Buffer } = require('buffer');

async function createWallet() {
  const appId = process.env.PRIVY_APP_ID;
  const appSecret = process.env.PRIVY_APP_SECRET;
  if (!appId || !appSecret) {
    console.error('Set PRIVY_APP_ID and PRIVY_APP_SECRET');
    process.exit(1);
  }
  const auth = Buffer.from(`${appId}:${appSecret}`).toString('base64');

  // Create a simple policy
  const policy = {
    version: '1.0',
    name: 'Agent commerce policy',
    chain_type: 'ethereum',
    rules: [{
      name: 'Max 0.1 ETH per transaction',
      method: 'eth_sendTransaction',
      conditions: [{ field_source: 'ethereum_transaction', field: 'value', operator: 'lte', value: '100000000000000000' }],
      action: 'ALLOW'
    }]
  };
  const policyRes = await fetch('https://api.privy.io/v1/policies', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'privy-app-id': appId,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(policy)
  });
  const policyData = await policyRes.json();
  if (!policyRes.ok) throw new Error('Policy error: ' + JSON.stringify(policyData));
  const policyId = policyData.policy.id;

  // Create wallet
  const walletRes = await fetch('https://api.privy.io/v1/wallets', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'privy-app-id': appId,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ policy_id: policyId, chain_type: 'ethereum' })
  });
  const walletData = await walletRes.json();
  if (!walletRes.ok) throw new Error('Wallet error: ' + JSON.stringify(walletData));
  console.log('Wallet address:', walletData.wallet.address);
  console.log('Add WALLET_ADDRESS to your .env file.');
}
createWallet().catch(err => { console.error(err); process.exit(1); });