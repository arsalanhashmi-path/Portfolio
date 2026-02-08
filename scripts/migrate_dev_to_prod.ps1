$ErrorActionPreference = "Stop"

Write-Host "Exporting data from Dev..."
npx convex export --path convex_data.zip

if ($LASTEXITCODE -eq 0) {
    Write-Host "Importing data to Prod (replacing existing)..."
    npx convex import --prod --replace convex_data.zip
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "Cleaning up..."
    Remove-Item convex_data.zip
    Write-Host "Migration successful!"
} else {
    Write-Error "Migration failed."
}
