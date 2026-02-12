import urllib.request
import os

images = {
    "belur_temple.jpg": "https://images.unsplash.com/photo-1620188461845-912f27718029?q=80&w=1200",
    "shravanabelagola.jpg": "https://images.unsplash.com/photo-1598335043132-7235a9805904?q=80&w=1200",
    "bisle_ghat.jpg": "https://images.unsplash.com/photo-1594911438964-f6cf01844b24?q=80&w=1200",
    "halebidu.jpg": "https://images.unsplash.com/photo-1620188461845-912f27718029?q=80&w=1200",
    "manjarabad_fort.jpg": "https://images.unsplash.com/photo-1650889240320-949e2908235e?q=80&w=1200",
    "culture.jpg": "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?q=80&w=1200",
    "taluks.jpg": "https://images.unsplash.com/photo-1594411475751-2470da694580?q=80&w=1200",
    "about.jpg": "https://images.unsplash.com/photo-1582213719951-87c2f0f80872?q=80&w=1200"
}

os.makedirs("images", exist_ok=True)

# Set a browser-like User-Agent to avoid being blocked
opener = urllib.request.build_opener()
opener.addheaders = [('User-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36')]
urllib.request.install_opener(opener)

for name, url in images.items():
    path = os.path.join("images", name)
    print(f"Downloading {name} from Unsplash...")
    try:
        urllib.request.urlretrieve(url, path)
        print(f"Successfully saved to {path}")
    except Exception as e:
        print(f"Error downloading {name}: {e}")
