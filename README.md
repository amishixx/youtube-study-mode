# 🎯 YouTube Study Mode

A lightweight **Manifest V3 Chrome Extension** that helps you stay focused on YouTube by hiding distractions—leaving only the search bar and video player.

## ✨ Features
- **One-Click Toggle:** Turn Study Mode ON/OFF instantly from the extension popup.
- **Distraction-Free Interface:** Hides the Home feed, Shorts shelf & sidebar link, recommended videos sidebar, and comments section.
- **Persistent State:** Remembers your preference across tabs and browser restarts using `chrome.storage.sync`.
- **Live Updates:** Applies or removes the focus CSS in real time without needing to reload YouTube.

## 🛠️ Tech Stack
- **Manifest V3** (Chrome Extensions API)
- **HTML / CSS** (Popup UI & YouTube style overrides)
- **JavaScript** (Content script, popup logic, `chrome.storage.sync`)

## 📂 Project Structure
```text
youtube-study-mode/
├── manifest.json   # Extension configuration & permissions
├── popup.html      # Extension popup UI
├── popup.js        # Toggle logic & storage sync
├── content.js      # Applies/removes Study Mode class on YouTube
└── style.css       # CSS rules to hide distractions
