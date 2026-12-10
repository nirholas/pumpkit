# Frequently Asked Questions

> Quick answers about PumpKit. The same list appears in the [README](../README.md#faq).

### What is PumpKit?

A TypeScript framework for Telegram bots that follow PumpFun on Solana. `@pumpkit/core` provides the shared pieces (bot setup with grammy, Solana RPC with fallback, event decoders, HTML message formatters, file and SQLite storage, health server) and the monitor, channel, claim and tracker packages are bots built on it.

### Is PumpKit the official PumpFun SDK?

No. It is an independent open-source project that reads PumpFun's on-chain programs (Pump, PumpSwap AMM and PumpFees). Its quote and price helpers bridge to the optional peer dependencies `@nirholas/pump-sdk` and `@pump-fun/pump-sdk`.

### How do I run a PumpFun Telegram bot with it?

Clone the repo, run `npm install`, copy `packages/monitor/.env.example` to `.env`, set `TELEGRAM_BOT_TOKEN` and `SOLANA_RPC_URL`, then run `npm run dev --workspace=@pumpkit/monitor`. The channel bot additionally needs `CHANNEL_ID`. The tracker bot needs only `TELEGRAM_BOT_TOKEN`.

### Which events can it detect?

Fee claims (creator fees, PumpSwap creator fees, cashback and social fees), token launches, graduations from the bonding curve to the PumpSwap AMM, large trades above `WHALE_THRESHOLD_SOL`, creator transfers (CTO) and creator fee distributions. They are decoded from program logs by `ClaimMonitor`, `LaunchMonitor`, `GraduationMonitor`, `WhaleMonitor`, `CTOMonitor` and `FeeDistMonitor` in `@pumpkit/core`.

### Do I need a paid Solana RPC?

The `.env.example` files default to the public `https://api.mainnet-beta.solana.com`. The monitor uses a WebSocket subscription only when `SOLANA_WS_URL` is set and otherwise polls every `POLL_INTERVAL_SECONDS`. A paid RPC with WebSocket support is recommended for real-time use. `SOLANA_RPC_URLS` accepts comma-separated fallback endpoints.

### Does PumpKit hold private keys or trade for me?

No. The packages contain no keypair handling and no transaction signing or sending. They decode on-chain events, read prices and quotes, and send Telegram messages.

### Is it on npm?

Not yet. `npm view @pumpkit/core` returns 404 as of 2026-12-10. Use the workspace as shown above; [npm Packages](npm.md) has the publishing plan.

### Which Node.js version do I need?

`^22.20.0 || >=24.5.0`, as declared in the root `package.json` engines field. The channel package declares `>=24.0.0`.

### Can I use it in my own project?

Read [LICENSE](../LICENSE) first. It is an all-rights-reserved notice, so ask the author for permission before copying, modifying or redistributing the code.

### Where do I report a security problem?

Through GitHub private vulnerability reporting, as described in [SECURITY.md](../SECURITY.md).
