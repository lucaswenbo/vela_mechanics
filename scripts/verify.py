"""Check the signed debug package, its entry point and all local artwork."""
import hashlib
import json
import zipfile
from pathlib import Path

manifest = json.loads(Path("src/manifest.json").read_text())
file = Path("dist") / f"{manifest['package']}.debug.{manifest['versionName']}.rpk"
with zipfile.ZipFile(file) as archive:
    if archive.testzip() is not None:
        raise ValueError("CRC mismatch")
    for entry in ["META-INF/CERT", "manifest.json", "app.js", "pages/Museum/index.js",
                  *("art/" + p.name for p in Path("src/art").glob("*.png"))]:
        if not archive.read(entry):
            raise ValueError(entry)
    if json.loads(archive.read("manifest.json"))["package"] != manifest["package"]:
        raise ValueError("Unexpected package")
print(file, file.stat().st_size, "bytes SHA-256", hashlib.sha256(file.read_bytes()).hexdigest())
