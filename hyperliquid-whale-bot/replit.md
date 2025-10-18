# Hyperliquid Whale Bot

## Overview
A Node.js bot that monitors large trades (whales) on Hyperliquid exchange and sends real-time alerts to Telegram.

## Features
- Monitors BTC-USD trades on Hyperliquid
- Sends Telegram alerts for trades > $1,000,000 USD
- Checks every 5 seconds for new trades
- Includes trader addresses and transaction links

## Project Structure
- `index.js` - Main bot with Hyperliquid API integration
- `package.json` - Node.js dependencies (ES6 modules)

## Configuration
- **Whale Threshold**: $1,000,000 USD
- **Symbol**: BTC-USD
- **Check Interval**: 5 seconds
- **Telegram Bot Token**: Configured
- **Chat ID**: Configured

## Status
✅ **ACTIVE** - Bot is running and monitoring trades
- Successfully fetching 10 recent trades every 5 seconds
- API integration working correctly
- Telegram alerts configured and ready
- Waiting for whale-sized trades to trigger alerts

## Technical Details
- Uses Hyperliquid's `recentTrades` API endpoint (POST)
- API URL: https://api.hyperliquid.xyz/info
- Prevents duplicate alerts using trade ID tracking
- Formats alerts with trade details, links to HypurrScan explorer

## Recent Changes
- October 18, 2025: Initial setup and full implementation
- Fixed API endpoint from GET to POST request
- Added proper error handling and logging
- Enhanced alert format with trader addresses and better formatting
