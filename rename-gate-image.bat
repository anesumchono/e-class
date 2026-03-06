@echo off
echo Renaming mtc-gate.jpeg to college-gate.jpg...
cd public
if exist mtc-gate.jpeg (
    copy mtc-gate.jpeg college-gate.jpg
    echo Success! Created college-gate.jpg
    echo You can now use this in your code
) else (
    echo Error: mtc-gate.jpeg not found in public folder
)
pause