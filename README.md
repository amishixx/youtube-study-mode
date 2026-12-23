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

🚀 How to Install Locally
Clone or download this repository:

Bash
git clone [https://github.com/amishixx/youtube-study-mode.git](https://github.com/amishixx/youtube-study-mode.git)
Open Google Chrome and go to chrome://extensions.

Enable Developer mode (top-right toggle).

Click Load unpacked (top-left) and select the youtube-study-mode folder.

Open YouTube, click the YouTube Study Mode icon in your toolbar, and hit Turn ON!

👤 Author
Built by Amishi Srivastava (@amishixx)


### How to add it to your repo
In your VS Code terminal (inside `youtube-study-mode`), create the file with `ni README.md`, paste the content above, save (`Ctrl + S`), and push:
```powershell
git add README.md
git commit -m "docs: add README"
git push

```text
youtube-study-mode/
├── manifest.json   # Extension configuration & permissions
├── popup.html      # Extension popup UI
├── popup.js        # Toggle logic & storage sync
├── content.js      # Applies/removes Study Mode class on YouTube
└── style.css       # CSS rules to hide distractions
