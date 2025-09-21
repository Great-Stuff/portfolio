import os, json

files_raw = os.listdir("/Users/davidjassen/Desktop/code/react-ttp/photography-portfolio/src/assets/images/")
for file in files_raw:
    if os.path.splitext(file)[1] != ".jpeg":
        files_raw.remove(file)
files = json.dumps(files_raw)
print(f"\033[92m{files}\033[0m")