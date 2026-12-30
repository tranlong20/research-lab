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
<meta name="claude:search" content="Sổ tay phương pháp nghiên cứu khoa học bằng tiếng Việt: từ điển thuật ngữ, bài học, tra cứu tạp chí từ file CSV, công cụ tính cỡ mẫu, PRISMA, DAG và mô phỏng.">
<style>{read("style.css")}</style></head><body>
<header><div class="brand"><b>Sổ Tay Nghiên Cứu</b><button id="th" aria-label="Đổi nền sáng/tối">◐</button></div><nav></nav></header>
<main id="m"></main>
<script>{read("data.js")}
{read("detail.js")}
{read("app.js")}</script>
</body></html>
"""
(r / "index.html").write_text(html, encoding="utf-8")
print(len(html), "bytes")
