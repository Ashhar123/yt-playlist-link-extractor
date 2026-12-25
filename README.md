# YouTube Playlist Link Extractor

Extract every video URL from any YouTube playlist and copy them straight to your clipboard—one link per line—for instant pasting into **NotebookLM (Gemini Notebook)**, Notion, or spreadsheets.

## Browser Extension (Recommended)
1-click extraction right inside your browser—100% client-side, zero tracking.

* **Microsoft Edge (1-click install):** [YT Playlist to NotebookLM on Edge Add-ons Store](https://microsoftedge.microsoft.com/addons/detail/yt-playlist-to-notebooklm/jiphdljpjjnleenjkgakhalnbgiifffa)
* **Chrome / Brave (manual install):** Download this repo, open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the `extension/` folder.

### How to use the extension
1. Open any YouTube playlist page (if it's long, scroll down once so all videos load).
2. Click the extension icon in your toolbar.
3. Click **Copy** to grab every video URL at once.
4. Paste into NotebookLM → **Add source** → **YouTube**.

## Python CLI Tool
Prefer the terminal? Run the Python script directly with `yt-dlp`:

## If this tool saved you some time, you can support the project here:
** [Buy Me a Coffee](buymeacoffee.com/ashhar996ar)

```bash
pip install -r requirements.txt
python yt.py
