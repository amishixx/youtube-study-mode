function applyStudyMode(isEnabled) {
  if (isEnabled) {
    document.body.classList.add("study-mode-on");
  } else {
    document.body.classList.remove("study-mode-on");
  }
}

// 1. Check saved setting when YouTube loads
chrome.storage.sync.get(["studyMode"], (result) => {
  applyStudyMode(Boolean(result.studyMode));
});

// 2. Listen for live toggle changes from the popup
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.studyMode) {
    applyStudyMode(Boolean(changes.studyMode.newValue));
  }
});