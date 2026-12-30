#!/usr/bin/env python3
"""Ghép src/ thành index.html (một file, chạy được khi mở trực tiếp)."""
import pathlib
r = pathlib.Path(__file__).parent
read = lambda n: (r / "src" / n).read_text(encoding="utf-8")
html = f"""<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Sổ Tay Nghiên Cứu</title>
<style>{read("style.css")}</style></head><body>
<header><div class="brand"><b>Sổ Tay Nghiên Cứu</b><button id="th" aria-label="Đổi nền sáng/tối">◐</button></div><nav></nav></header>
<main id="m"></main>
<script>{read("data.js")}
{read("app.js")}</script>
</body></html>
"""
(r / "index.html").write_text(html, encoding="utf-8")
print(len(html), "bytes")
