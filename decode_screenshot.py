from pathlib import Path
import re
import base64
import sys

input_path = Path(sys.argv[1])
output_path = Path(sys.argv[2])
text = input_path.read_text(encoding='utf-8', errors='replace').strip()

# strip wrapper if any
if text.startswith('Result: "') and text.endswith('"'):
    text = text[len('Result: "'):-1]
elif text.startswith('"') and text.endswith('"'):
    text = text[1:-1]

# normalize newlines/spaces
text = text.replace('\n', '').replace('\r', '').strip()
# sometimes the content contains a prefix line
match = re.search(r'([A-Za-z0-9+/=]+)$', text)
if match:
    text = match.group(1)

output_path.write_bytes(base64.b64decode(text))
print('saved', output_path)