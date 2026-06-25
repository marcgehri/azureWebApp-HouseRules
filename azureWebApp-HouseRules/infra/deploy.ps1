<#
.SYNOPSIS
    Deploys House Rules infrastructure and configures Azure Static Web App settings.

.DESCRIPTION
    1. Creates the Azure Storage Account + blob container (via Bicep)
    2. Retrieves the storage connection string
    3. Sets required app settings on the Static Web App

.PREREQUISITES
    - Azure CLI installed and logged in  (az login)
    - Subscription set                   (az account set --subscription <id>)
    - Resource group already exists      (az group create -n <rg> -l <location>)

.PARAMETER ResourceGroup
    Name of the resource group where the SWA and storage account live.

.PARAMETER SwaName
    Name of the Azure Static Web App resource.

.PARAMETER TenantId
    Entra ID tenant ID for authentication.
    Find it at: https://portal.azure.com → Entra ID → Overview → Tenant ID

.PARAMETER AadClientId
    App registration Client ID.
    Steps: Entra ID → App registrations → New → set Redirect URI to
    https://<your-swa-hostname>/.auth/login/aad/callback

.PARAMETER AadClientSecret
    App registration Client Secret.
    Steps: App registration → Certificates & secrets → New client secret

.EXAMPLE
    .\infra\deploy.ps1 `
        -ResourceGroup "rg-houserules" `
        -SwaName "polite-glacier-01d75f003" `
        -TenantId "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" `
        -AadClientId "yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy" `
        -AadClientSecret "your-secret-value"
#>

[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$ResourceGroup,
    [Parameter(Mandatory)][string]$SwaName,
    [Parameter(Mandatory)][string]$TenantId,
    [Parameter(Mandatory)][string]$AadClientId,
    [Parameter(Mandatory)][string]$AadClientSecret
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$bicepFile  = Join-Path $scriptDir 'main.bicep'

Write-Host "`n=== Step 1: Deploy storage infrastructure ===" -ForegroundColor Cyan

$deployOutput = az deployment group create `
    --resource-group $ResourceGroup `
    --template-file $bicepFile `
    --output json | ConvertFrom-Json

if ($LASTEXITCODE -ne 0) { throw "Bicep deployment failed." }

$storageAccountName = $deployOutput.properties.outputs.storageAccountName.value

Write-Host "  Storage account: $storageAccountName" -ForegroundColor Green

# Fetch connection string separately (avoids exposing secrets in Bicep outputs)
$connectionString = az storage account show-connection-string `
    --resource-group $ResourceGroup `
    --name $storageAccountName `
    --query connectionString -o tsv

if ($LASTEXITCODE -ne 0) { throw "Failed to retrieve storage connection string." }

Write-Host "`n=== Step 2: Configure Static Web App settings ===" -ForegroundColor Cyan

az staticwebapp appsettings set `
    --name $SwaName `
    --resource-group $ResourceGroup `
    --setting-names `
        "AZURE_STORAGE_CONNECTION_STRING=$connectionString" `
        "AAD_CLIENT_ID=$AadClientId" `
        "AAD_CLIENT_SECRET=$AadClientSecret"

if ($LASTEXITCODE -ne 0) { throw "Failed to set SWA app settings." }

Write-Host "  App settings configured." -ForegroundColor Green

Write-Host "`n=== Done! ===" -ForegroundColor Green
Write-Host @"

Next steps:
  1. Update staticwebapp.config.json: replace YOUR_TENANT_ID with: $TenantId
  2. Commit and push – the CI/CD pipeline will deploy the updated config.
  3. Browse to https://<your-swa-hostname>/admin to sign in.

"@ -ForegroundColor White
