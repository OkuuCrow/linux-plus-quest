# Signing the Windows builds

Unsigned Windows apps trigger a SmartScreen warning ("Windows protected your PC"). Signing the files proves who made them. The workflow in `.github/workflows/windows.yml` signs every `.exe` automatically once the secrets below exist. Until then it still builds, just unsigned.

## 1. Get a signing account

The cheapest option is **Azure Artifact Signing** (formerly Trusted Signing), about $9.99 a month on the Basic tier. Individual developers in the US and Canada can verify with a photo ID and a selfie.

1. Create an Azure account and an **Artifact Signing account** in the Azure portal.
2. Complete **identity validation** for an individual.
3. Create a **certificate profile** of type *Public Trust*.
4. Note the account's **endpoint**, which depends on the region, for example `https://eus.codesigning.azure.net/`.

## 2. Create an identity for GitHub

1. In Microsoft Entra ID, create an **app registration** and a **client secret** for it.
2. On the signing account, give that app the role **Artifact Signing Certificate Profile Signer**.

## 3. Add the secrets to GitHub

In the repository, open **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
|---|---|
| `AZURE_TENANT_ID` | Directory (tenant) ID of the app registration |
| `AZURE_CLIENT_ID` | Application (client) ID |
| `AZURE_CLIENT_SECRET` | The client secret value |
| `AZURE_SIGNING_ENDPOINT` | e.g. `https://eus.codesigning.azure.net/` |
| `AZURE_SIGNING_ACCOUNT` | Your Artifact Signing account name |
| `AZURE_CERT_PROFILE` | Your certificate profile name |

Never paste these values into an issue, a chat or a commit. They only belong in GitHub secrets.

## 4. Run it

- **Actions → Windows build → Run workflow** builds on demand. The signed `.exe` files appear under the run's artifacts.
- Pushing a tag like `v5.7.0` builds the files and attaches them to that release.

To check a file on Windows, right-click it, choose **Properties → Digital Signatures**, and your name should appear there. New certificates build SmartScreen reputation over the first few downloads.

## Alternatives

- **SignPath Foundation**: free signing for open-source projects, but the repository has to be public with an OSI license.
- **Certum Open Source certificate**: a one-time cost, using a smart card or cloud key. Signing with it would need a different signing step.
