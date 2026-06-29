$env:PATH = "C:\Program Files\nodejs\;" + $env:PATH
Set-Location "C:\Users\PC\lidcombe-tracker"
& "C:\Program Files\nodejs\npm.cmd" run dev -- --port 5175
