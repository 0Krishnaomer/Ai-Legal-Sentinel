@echo off
set "DB_URL=file:./dev.db"
call .\node_modules\.bin\prisma.cmd generate > prisma_debug.log 2>&1
if %ERRORLEVEL% equ 0 (
    echo Generation Successful
) else (
    echo Generation Failed
    exit /b %ERRORLEVEL%
)
