@echo off
cd /d "C:\GitHub\presta"
start cmd /k "npm run dev"
timeout /t 5 /nobreak > nul
start http://localhost:8080
