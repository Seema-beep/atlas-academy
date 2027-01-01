$ws = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
if ([string]::IsNullOrWhiteSpace($desktop) -or -not (Test-Path $desktop)) {
    $desktop = Join-Path $env:USERPROFILE 'Desktop'
}
$shortcutPath = Join-Path $desktop 'Atlas Academy.lnk'
$s = $ws.CreateShortcut($shortcutPath)
$s.TargetPath = 'C:\Users\catch\.gemini\antigravity\scratch\atlas-academy\launch_atlas.bat'
$s.WorkingDirectory = 'C:\Users\catch\.gemini\antigravity\scratch\atlas-academy'
$s.IconLocation = 'C:\Users\catch\.gemini\antigravity\scratch\atlas-academy\web\atlas.ico'
$s.Description = 'Atlas Academy — Offline Desktop Learning Studio'
$s.Save()
Write-Host "Shortcut created at: $shortcutPath"
