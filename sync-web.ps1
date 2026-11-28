$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$www = Join-Path $root "www"

$sourceIndex = Join-Path $root "index.html"
$sourceCss = Join-Path $root "css\style.css"
$sourceJs = Join-Path $root "js"
$sourceAssets = Join-Path $root "assets"

$required = @($sourceIndex, $sourceCss, $sourceJs, $sourceAssets)

foreach ($path in $required) {
    if (-not (Test-Path $path)) {
        throw "Required website file or folder is missing: $path"
    }
}

$wwwCss = Join-Path $www "css"
$wwwJs = Join-Path $www "js"
$wwwAssets = Join-Path $www "assets"

New-Item -ItemType Directory -Force -Path $wwwCss, $wwwJs, $wwwAssets | Out-Null

Copy-Item $sourceIndex (Join-Path $www "index.html") -Force
Copy-Item $sourceCss (Join-Path $wwwCss "style.css") -Force

Get-ChildItem $sourceJs -File -Filter "*.js" |
    Copy-Item -Destination $wwwJs -Force

Get-ChildItem $sourceAssets -Force |
    Copy-Item -Destination $wwwAssets -Recurse -Force

Write-Host "`nWebsite files copied into www successfully."
