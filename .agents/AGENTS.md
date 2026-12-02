# Confession Card Project Rules (Antigravity Exclusive)

## Core Project Information
- BOY: DOB `06/09/2007` (Name: Sirius, Helmet: blue-mint, vehicle: black Sirius motorcycle)
- GIRL: DOB `23/11/2007` (Helmet: pink-pastel, hairstyle: long hair with cute "rau tôm" strands)
- Confession Anniversary Date: `05/10/2024` (Used for love clock ticker calculation)
- Unlock PIN: `1314` (Or secondary backup `0510`)
- AI Assistant Name: Antigravity (Strict rule: This name must be used exclusively to refer to the developer assistant)

## Design System & UI Invariants
- **Palette**: Sweet pastel pink gradients (`--pink-*`), soft blue-mint accents (`--mint-*`), and glassmorphism.
- **Paginated Happy Ending**: Happy Ending card is split into 4 distinct tabs (`🕰️ Đồng Hồ`, `📖 Kỷ Niệm`, `🌸 Vườn Yêu`, `🌠 Điều Ước`) to prevent long vertical scrolling on desktop.
- **Symmetric Calendars**: Both Anh and Em DOB calendar pickers are 100% equal in width, padding, and height on desktop (`min-width: 600px`).
- **No Overlapping Window Reading**: When reading letter (`.letter-reading`), Spotify player and lyrics overlay are hidden (`.hide-for-letter`) to give a 100% focused reading viewport.
- **No Cold Rejection Counters**: Technical counters like "Đã từ chối X/10" are removed for romantic aesthetic.
- **No Redundant Edge Progress Bars**: Top and bottom viewports are kept free of unnecessary progress bars.

## Code Architecture Rules
1. **Interactive Lyrics**: Synced using `bgMusic.currentTime` tracking. The database is defined inside the `timeupdate` handler in `script.js` and projects text to `#lyrics-overlay`.
2. **Reject Button Evasion**: The `evade` handler appends the `btnNo` button to `document.body` and sets `position: fixed` to escape transform/overflow boundaries of the letter modal.
3. **PWA Integration**: Caching and installation files (`manifest.json`, `sw.js`, and `assets/icon.svg`) remain intact to support mobile add-to-home-screen installations.
