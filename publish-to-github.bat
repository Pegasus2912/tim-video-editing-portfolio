@echo off
rem Windows: copies THIS folder (including all sub-folders) into a clone of your GitHub repository, commits and pushes.
rem Needs "Git for Windows" (https://git-scm.com/download/win). A browser window may ask you to sign in to GitHub once.
setlocal
where git >nul 2>nul || (echo Git is not installed. Install "Git for Windows" and run this file again. & pause & exit /b 1)
set /p REPO=Paste your GitHub repository URL (https://github.com/USER/REPO.git): 
set "SRC=%~dp0"
set "TMPD=%TEMP%\pegasus-publish"
rmdir /s /q "%TMPD%" 2>nul
git clone "%REPO%" "%TMPD%\repo" || (echo Clone failed. Check the URL. & pause & exit /b 1)
pushd "%TMPD%\repo"
git rm -r -q --ignore-unmatch . >nul 2>nul
popd
robocopy "%SRC%." "%TMPD%\repo" /E /XD ".git" "node_modules" ".vercel" /NFL /NDL /NJH /NJS >nul
pushd "%TMPD%\repo"
git add -A
git diff --cached --quiet && (echo Nothing changed: the repository already matches this folder.) || (git commit -q -m "Update Pegasus2912 website" && git push || (echo Push failed. & pause & exit /b 1))
popd
echo Done. Vercel deploys automatically. Then open YOUR-DOMAIN/deploy-check.html
pause
