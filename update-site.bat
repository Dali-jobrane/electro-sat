@echo off
setlocal
cd /d "%~dp0"
title Electro-Sat site
set "LOG=site-log.txt"
echo Site update started %date% %time% > "%LOG%"
set "GIT_AUTHOR_NAME=Dali-jobrane"
set "GIT_AUTHOR_EMAIL=Dali-jobrane@users.noreply.github.com"
set "GIT_COMMITTER_NAME=Dali-jobrane"
set "GIT_COMMITTER_EMAIL=Dali-jobrane@users.noreply.github.com"
if exist ".git" goto ready
git init -b main >> "%LOG%" 2>&1
if errorlevel 1 goto failed
git remote add origin https://github.com/Dali-jobrane/electro-sat.git >> "%LOG%" 2>&1
:ready
rem These moved into the site folder.
for %%f in (style.css page.js logo.png share.png icon-180.png icon-192.png readex-bold.woff readex-regular.woff ReadexPro-OFL.txt) do if exist "site\%%f" if exist "%%f" del "%%f"
git add -A >> "%LOG%" 2>&1
git diff --cached --quiet
if errorlevel 1 git commit -q -m "Update the site" >> "%LOG%" 2>&1
git push origin HEAD:main >> "%LOG%" 2>&1
if errorlevel 1 goto failed
echo RESULT: OK >> "%LOG%"
echo DONE. The site is on GitHub.
pause
exit /b 0
:failed
echo RESULT: FAILED >> "%LOG%"
echo STOPPED. Nothing is lost. Tell Claude, who can read %LOG%
pause
exit /b 1
