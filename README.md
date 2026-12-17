# VastraAI Mobile (React Native / Expo)

Modular Android & iOS mobile app for **VastraAI** — Smart In-Store Visual Search & Try-On.

## Architecture
- `src/shared/` — Centralized camera/gallery scanner (`ScannerModule`, `useScanner`) and API client (`apiClient.ts`)
- `src/customer/` — Customer profile screens (scan shirt & view ranked matches)
- `src/merchant/` — Merchant profile screens (scan product, tag ID, store & view JSON)
