const axios = require('axios');

const HYPERLIQUID_API = 'https://api.hyperliquid.xyz';

async function fetchRecentTrades() {
  try {
    console.log('Hyperliquid Whale Bot Starting...');
    console.log('Monitoring for whale activity...\n');
    
    console.log('Bot is ready. Waiting for configuration...');
    console.log('Add your whale tracking logic here.');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

fetchRecentTrades();

setInterval(() => {
  console.log('Bot is running... (add whale monitoring logic)');
}, 30000);
