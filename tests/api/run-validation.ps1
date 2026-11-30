param(
    [string]$BaseUrl = "http://127.0.0.1:8000"
)

$collection = Join-Path $PSScriptRoot "postman_collection.json"
$environment = Join-Path $PSScriptRoot "postman_environment.json"
$reportDir = Join-Path $PSScriptRoot "reports"
New-Item -ItemType Directory -Force -Path $reportDir | Out-Null

npx newman run $collection -e $environment --env-var "baseUrl=$BaseUrl" --reporters cli,html,junit --reporter-html-export "$reportDir\report.html" --reporter-junit-export "$reportDir\report.xml"
