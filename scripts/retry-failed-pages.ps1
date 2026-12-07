$ErrorActionPreference = "Continue"
$Snapshot = "20260208233729"
$Site = "https://seorankguru.com"
$OutRoot = Join-Path $PSScriptRoot "..\site"
$DelayMs = 800

function Get-LocalPath([string]$Url) {
    $u = [Uri]$Url
    $p = [Uri]::UnescapeDataString($u.AbsolutePath)
    if ($p.EndsWith("/")) { $p += "index.html" }
    elseif (-not [IO.Path]::HasExtension($p)) { $p += "/index.html" }
    return ($p.TrimStart("/") -replace ":", "_")
}

function Get-WaybackText([string]$Url) {
    $wb = "https://web.archive.org/web/${Snapshot}id_/${Url}"
    Start-Sleep -Milliseconds $DelayMs
    for ($i = 0; $i -lt 4; $i++) {
        try {
            $r = Invoke-WebRequest -Uri $wb -UseBasicParsing -TimeoutSec 120
            return $r.Content
        } catch {
            if ($i -eq 3) { throw }
            Start-Sleep -Seconds (2 * ($i + 1))
        }
    }
}

$sitemapIndex = Get-WaybackText "$Site/sitemap_index.xml"
$smUrls = [regex]::Matches($sitemapIndex, '<loc>([^<]+)</loc>') | ForEach-Object { $_.Groups[1].Value }
$pageUrls = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
[void]$pageUrls.Add("$Site/")

foreach ($sm in $smUrls) {
    if ($sm -notmatch "seorankguru\.com") { continue }
    $xml = Get-WaybackText $sm
    foreach ($m in [regex]::Matches($xml, '<loc>([^<]+)</loc>')) {
        $loc = $m.Groups[1].Value.Split("?")[0]
        if ($loc -match "seorankguru\.com") { [void]$pageUrls.Add($loc) }
    }
}

$ok = 0; $fail = 0
foreach ($url in $pageUrls) {
    $rel = Get-LocalPath $url
    $full = Join-Path $OutRoot $rel
    if (Test-Path $full) { $ok++; continue }
    try {
        $html = Get-WaybackText $url
        $dir = Split-Path $full -Parent
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        [IO.File]::WriteAllText($full, $html)
        Write-Host "OK $url"
        $ok++
    } catch {
        Write-Warning "FAIL $url : $($_.Exception.Message)"
        $fail++
    }
}
Write-Host "Complete: $ok ok, $fail failed, total $($pageUrls.Count)"