Set-Location "C:\Users\Loq\OneDrive\Desktop\ai legal sentinel\frontend 2"
& ".\node_modules\.bin\prisma.cmd" generate --schema=".\prisma\schema.prisma"
if ($LASTEXITCODE -eq 0) {
    Write-Host "Prisma generation successful."
} else {
    Write-Host "Prisma generation failed."
    exit 1
}
