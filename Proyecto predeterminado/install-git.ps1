$url = "https://github.com/git-for-windows/git/releases/download/v2.47.1.windows.1/Git-2.47.1-64-bit.exe"
$out = "$env:TEMP\Git-2.47.1-64-bit.exe"
Write-Host "Descargando Git..."
Invoke-WebRequest -Uri $url -OutFile $out
Write-Host "Instalando Git..."
Start-Process -FilePath $out -ArgumentList "/VERYSILENT /NORESTART /NOCANCEL /SP- /CLOSEAPPLICATIONS /RESTARTAPPLICATIONS" -Wait
Write-Host "Git instalado. Verificando..."
& "C:\Program Files\Git\bin\git.exe" --version