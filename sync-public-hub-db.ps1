# Syncs the embedded gzipped game database from public_hub.html into assets/data/wc-public-db-gz.js
# Note: When hosted on GitHub Pages (HTTPS), asset-briefs-v2.html reads ./public_hub.html directly!
# Run this script only if you want local file:/// offline previews to reflect a newly updated public_hub.html.
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $repo 'public_hub.html'
$dataDir = Join-Path $repo 'assets\data'
New-Item -ItemType Directory -Force -Path $dataDir | Out-Null

$lines = [System.IO.File]::ReadAllLines($src)
$gzLine = $lines | Where-Object { $_ -match 'id="wc-embedded-db-gz"' } | Select-Object -First 1
if (-not $gzLine) { throw "Could not find <script id='wc-embedded-db-gz'> in public_hub.html" }
$b64 = (($gzLine -replace '^.*<script id="wc-embedded-db-gz"[^>]*>', '') -replace '</script>.*$', '').Trim()

$jsOut = Join-Path $dataDir 'wc-public-db-gz.js'
$jsContent = "// Auto-extracted from public_hub.html for file:/// offline fallback (HTTP/GitHub Pages auto-fetches ./public_hub.html live)`r`nwindow.WTR_PUBLIC_HUB_GZ = `"$b64`";`r`n"
[System.IO.File]::WriteAllText($jsOut, $jsContent, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Synced public_hub.html -> assets/data/wc-public-db-gz.js ($($b64.Length) base64 chars)" -ForegroundColor Green
