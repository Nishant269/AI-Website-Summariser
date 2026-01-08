const summarizeBtn = document.getElementById("summarizeBtn");
const urlInput = document.getElementById("urlInput");
const summaryOutput = document.getElementById("summary");
const loading = document.getElementById("loading");

// Handle Enter key press
urlInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    summarizeBtn.click();
  }
});

summarizeBtn.addEventListener("click", async () => {
  const url = urlInput.value.trim();
  
  // Validate URL
  if (!url) {
    showError("Please enter a URL");
    return;
  }
  
  // Basic URL validation
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    showError("Please enter a valid URL starting with http:// or https://");
    return;
  }

  // Show loading, hide summary
  loading.style.display = "block";
  summaryOutput.style.display = "none";
  summaryOutput.innerHTML = "";
  summarizeBtn.disabled = true;

  try {
    const response = await fetch("http://localhost:5001/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const data = await response.json();

    // Hide loading
    loading.style.display = "none";
    summarizeBtn.disabled = false;

    if (data.error) {
      showError(data.error);
    } else {
      showSummary(data.summary, url);
    }
  } catch (err) {
    loading.style.display = "none";
    summarizeBtn.disabled = false;
    showError("Failed to connect to server. Make sure the backend is running.");
  }
});

function showSummary(text, url) {
  summaryOutput.style.display = "block";
  summaryOutput.className = "summary-box success";
  
  const urlDomain = new URL(url).hostname;
  
  summaryOutput.innerHTML = `
    <div class="summary-header">
      <span class="icon">✅</span>
      <h3>Summary</h3>
    </div>
    <div class="summary-meta">
      <strong>Website:</strong> ${urlDomain}
    </div>
    <div class="summary-content">
      ${text}
    </div>
  `;
}

function showError(message) {
  summaryOutput.style.display = "block";
  summaryOutput.className = "summary-box error";
  summaryOutput.innerHTML = `
    <div class="summary-header">
      <span class="icon">❌</span>
      <h3>Error</h3>
    </div>
    <div class="summary-content">
      ${message}
    </div>
  `;
}
