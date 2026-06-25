// ── House Rules – Storage Infrastructure ─────────────────────────────────────
// Deploys: Storage Account + Blob container for rules.json
// Run via: infra/deploy.ps1

@description('Azure region for resources')
param location string = resourceGroup().location

@description('Storage account name (globally unique, 3-24 chars, lowercase+numbers)')
param storageAccountName string = 'houserules${uniqueString(resourceGroup().id)}'

// ── Storage Account ───────────────────────────────────────────────────────────
resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: storageAccountName
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: {
    minimumTlsVersion: 'TLS1_2'
    supportsHttpsTrafficOnly: true
    allowBlobPublicAccess: false
    allowSharedKeyAccess: true   // Required for connection-string access from Functions
    accessTier: 'Hot'
    encryption: {
      services: {
        blob: { enabled: true }
      }
      keySource: 'Microsoft.Storage'
    }
  }
}

// ── Blob Service ──────────────────────────────────────────────────────────────
resource blobService 'Microsoft.Storage/storageAccounts/blobServices@2023-01-01' = {
  parent: storageAccount
  name: 'default'
  properties: {
    deleteRetentionPolicy: {
      enabled: true
      days: 14
    }
  }
}

// ── Container ─────────────────────────────────────────────────────────────────
resource container 'Microsoft.Storage/storageAccounts/blobServices/containers@2023-01-01' = {
  parent: blobService
  name: 'house-rules'
  properties: {
    publicAccess: 'None'
  }
}

// ── Outputs ───────────────────────────────────────────────────────────────────
output storageAccountName string = storageAccount.name

@description('Connection string — copy into SWA app settings as AZURE_STORAGE_CONNECTION_STRING. Retrieve via: az storage account show-connection-string -g <rg> -n <name> -o tsv')
output connectionStringCommand string = 'az storage account show-connection-string --resource-group ${resourceGroup().name} --name ${storageAccount.name} --query connectionString -o tsv'
