import yt_dlp
import pyperclip

url = input("please enter your playlist URL: ")

ydl_opts = {
    "extract_flat": True,
    
}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    info = ydl.extract_info(url, download=False)
    links=[]

for video in info["entries"]:
    links.append(video["url"])
    all_links = "\n".join(links)  
pyperclip.copy(all_links)
print(f"Copied {len(links)} links!")
   