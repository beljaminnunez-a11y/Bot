import axios from "axios";

// === CONFIG ===
const TELEGRAM_BOT_TOKEN = "8350781794:AAEQRIJGepqtz-etdjGq8VRTm3FHT3_bJZw";   // 🔹 Token bot Telegram
const TELEGRAM_CHAT_ID = "4968459972";             // 🔹 Chat ID của bạn
const USD_THRESHOLD = 1_000_000;                     // 🔹 Báo khi > 1 triệu USD
const SYMBOL = "BTC-USD";                            // 🔹 Symbol theo dõi
const CHECK_INTERVAL = 5000;                         // 🔹 Kiểm tra mỗi 5 giây
let lastTradeId = 0;                                 // để tránh báo trùng

// === GỬI THÔNG BÁO TELEGRAM ===
async function sendTelegramAlert(msg) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  await axios.post(url, { chat_id: TELEGRAM_CHAT_ID, text: msg, parse_mode: "HTML" });
}

// === KIỂM TRA GIAO DỊCH MỚI ===
async function checkTrades() {
  try {
    // API Hyperliquid public: trả về các lệnh gần nhất
    const url = "https://api.hyperliquid.xyz/info";
    const coin = SYMBOL.replace("-USD", "");
    
    const res = await axios.post(url, {
      type: "recentTrades",
      coin: coin
    });
    const trades = res.data || [];

    for (const t of trades) {
      // Ví dụ dữ liệu trả về từ recentTrades:
      // { coin, side, px, sz, time, hash, tid, users }

      const tradeId = t.tid || t.time;
      if (tradeId <= lastTradeId) continue; // bỏ qua trùng
      lastTradeId = tradeId;

      const notional = Number(t.sz) * Number(t.px);
      if (notional >= USD_THRESHOLD) {
        const userInfo = t.users && t.users.length > 0 
          ? `<b>Traders:</b> ${t.users.map(u => `<a href="https://hypurrscan.io/address/${u}">${u.slice(0,8)}...</a>`).join(', ')}\n`
          : '';
        
        const msg = `
🚨 <b>Whale Alert</b> (${SYMBOL})
<b>Side:</b> ${t.side === 'B' ? 'BUY 🟢' : 'SELL 🔴'}
<b>Size:</b> ${Number(t.sz).toFixed(4)} BTC
<b>Price:</b> $${Number(t.px).toLocaleString()}
<b>Notional:</b> $${notional.toLocaleString()}
${userInfo}<b>Tx:</b> <a href="https://hypurrscan.io/tx/${t.hash}">View on HypurrScan</a>
⏰ ${new Date(t.time).toLocaleString("en-GB")}
`;
        await sendTelegramAlert(msg);
        console.log(`🔔 WHALE DETECTED! ${t.side === 'B' ? 'BUY' : 'SELL'} $${notional.toLocaleString()}`);
      }
    }
  } catch (err) {
    console.error("❌ Error fetching trades:", err.message);
    if (err.response) {
      console.error("Response status:", err.response.status);
      console.error("Response data:", JSON.stringify(err.response.data));
    }
  }
}

// === CHẠY LIÊN TỤC ===
console.log(`🚀 Hyperliquid Whale Bot started — watching ${SYMBOL}`);
setInterval(checkTrades, CHECK_INTERVAL);
