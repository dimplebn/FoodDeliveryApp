import urllib.request
import os

def download():
    url = "https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-modern-kitchen-40544-large.mp4"
    dest_dir = r"d:\Food delivery app\assets\video"
    os.makedirs(dest_dir, exist_ok=True)
    dest_path = os.path.join(dest_dir, "hero-food.mp4")
    
    print(f"Downloading video from: {url}")
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://mixkit.co/'
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            with open(dest_path, 'wb') as out_file:
                out_file.write(response.read())
            print(f"Successfully downloaded video and saved to: {dest_path}")
            print(f"File size: {os.path.getsize(dest_path)} bytes")
            return True
    except Exception as e:
        print(f"Error downloading: {e}")
        return False

if __name__ == "__main__":
    download()
