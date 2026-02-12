import os
from html.parser import HTMLParser

class AccessibilityChecker(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.filename = filename
        self.missing_alt = []
        self.missing_title = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        if tag == 'img':
            if 'alt' not in attr_dict:
                self.missing_alt.append(self.getpos()[0])
        elif tag == 'input':
            if attr_dict.get('type') == 'image' and 'alt' not in attr_dict:
                self.missing_alt.append(self.getpos()[0])
        elif tag == 'area':
            if 'alt' not in attr_dict:
                self.missing_alt.append(self.getpos()[0])
        elif tag == 'iframe':
            if 'title' not in attr_dict:
                self.missing_title.append(self.getpos()[0])

def check_files():
    print("Scanning for accessibility issues...")
    issues_found = False
    for root, dirs, files in os.walk('.'):
        for file in files:
            if file.endswith('.html'):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                checker = AccessibilityChecker(filepath)
                checker.feed(content)
                
                if checker.missing_alt:
                    print(f"Missing alt in {filepath}: Lines {checker.missing_alt}")
                    issues_found = True
                if checker.missing_title:
                    print(f"Missing iframe title in {filepath}: Lines {checker.missing_title}")
                    issues_found = True
                    
    if not issues_found:
        print("No accessibility issues found!")

if __name__ == "__main__":
    check_files()
