@echo off
cd /d "%~dp0"
node -e "const q=require('./questions.json');if(!q.every(x=>x.options.length===4 && x.concepts.length===2 && x.options[x.answer]) || new Set(q.map(x=>x.id)).size!==q.length)throw Error('Invalid question');require('fs').writeFileSync('bank.js','const sample='+JSON.stringify(q))"
if errorlevel 1 (
pause
exit /b 1
)
start "" "index.html"
