const toggleBtn = document.getElementById("toggleBtn");
const statusText = document.getElementById("status");

function updateUI(isEnabled) {
  if (isEnabled) {
    toggleBtn.textContent = "Turn OFF";
    toggleBtn.className = "on";
    statusText.textContent = "Focus Mode Active ✨";
  } else {
    toggleBtn.textContent = "Turn ON";
    toggleBtn.className = "off";
    statusText.textContent = "Distractions are visible";
  }
}

// Load saved state when popup opens
chrome.storage.sync.get(["studyMode"], (result) => {
  updateUI(Boolean(result.studyMode));
});

// Toggle state on button click
toggleBtn.addEventListener("click", () => {
  chrome.storage.sync.get(["studyMode"], (result) => {
    const newState = !result.studyMode;
    chrome.storage.sync.set({ studyMode: newState }, () => {
      updateUI(newState);
    });
  });
});