# project/Main.dc.html から、単体で動く公開用ページ docs/index.html を作る
# 使い方: リポジトリのフォルダで  powershell -ExecutionPolicy Bypass -File tools\build.ps1
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$enc = New-Object System.Text.UTF8Encoding($false)
$src = [IO.File]::ReadAllText((Join-Path $repo 'project\Main.dc.html'), $enc)
$shell = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'shell.html'), $enc)

$helmet = [regex]::Match($src, '(?s)<helmet>(.*?)</helmet>').Groups[1].Value.Trim()
$body = [regex]::Match($src, '(?s)</helmet>(.*?)</x-dc>').Groups[1].Value.Trim()
$logic = [regex]::Match($src, '(?s)<script type="text/x-dc"[^>]*>(.*?)</script>').Groups[1].Value.Trim()
if (-not $helmet -or -not $body -or -not $logic) { throw 'Could not extract helmet/body/logic from Main.dc.html' }

$out = $shell.Replace('%%HELMET%%', $helmet).Replace('%%BODY%%', $body).Replace('%%LOGIC%%', $logic)
$docs = Join-Path $repo 'docs'
New-Item -ItemType Directory -Force $docs | Out-Null
[IO.File]::WriteAllText((Join-Path $docs 'index.html'), $out, $enc)
[IO.File]::WriteAllText((Join-Path $docs '.nojekyll'), '', $enc)
Write-Output "Built docs/index.html ($($out.Length) chars)"
