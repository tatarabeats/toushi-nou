New-NetFirewallRule -DisplayName "Tech Quiz Dev Server" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 5173,5174 -Profile Private
Write-Host "Firewall rule added! Your phone can now access the quiz." -ForegroundColor Green
Write-Host "Open on your phone: http://192.168.0.214:5174/" -ForegroundColor Cyan
pause
