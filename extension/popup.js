document.getElementById("copyBtn").addEventListener("click", async () => {
  const status = document.getElementById("status");
  status.textContent = "Grabbing links...";

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url || !tab.url.includes("youtube.com")) {
      status.textContent = "Open a YouTube playlist first!";
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const selector = [
          'ytd-playlist-panel-video-renderer a#wc-endpoint',
          'ytd-playlist-panel-video-renderer a#thumbnail',
          'ytd-playlist-video-renderer a#video-title',
          'ytd-playlist-video-renderer a#thumbnail'
        ].join(', ');

        const anchors = document.querySelectorAll(selector);
        const uniqueLinks = new Set();

        anchors.forEach((a) => {
          if (a.href && a.href.includes("watch?v=")) {
            const videoId = new URL(a.href).searchParams.get("v");
            if (videoId) {
              uniqueLinks.add("https://www.youtube.com/watch?v=" + videoId);
            }
          }
        });

        return Array.from(uniqueLinks);
      }
    });

    const links = results[0]?.result || [];

    if (links.length === 0) {
      status.textContent = "No playlist videos found.";
      return;
    }

    await navigator.clipboard.writeText(links.join("\n"));
    status.textContent = "Copied " + links.length + " links!";
  } catch (err) {
    status.textContent = "Error: " + err.message;
  }
});
