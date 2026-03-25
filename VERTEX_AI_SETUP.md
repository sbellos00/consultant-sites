# Vertex AI Setup Guide

This project uses Google Cloud Vertex AI to access Gemini models, allowing you to use your GCP $300 free credits.

## Prerequisites

1. **Google Cloud Project**: You need a GCP project with billing enabled
   - Sign up for $300 free credits: https://cloud.google.com/free
   - Create a project: https://console.cloud.google.com/projectcreate

2. **Enable Vertex AI API**:
   ```bash
   gcloud services enable aiplatform.googleapis.com
   ```

3. **Install Google Cloud CLI** (if not already installed):
   - Download: https://cloud.google.com/sdk/docs/install
   - Or use: `brew install google-cloud-sdk` (macOS)

## Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# Required: Your GCP Project ID
GCP_PROJECT=your-project-id

# Optional: GCP region (defaults to global)
GCP_LOCATION=global

# Optional: Model name (defaults to gemini-3-pro-preview)
GEMINI_MODEL=gemini-3-pro-preview
```

## Authentication Setup

You have three options for authentication:

### Option 1: Application Default Credentials (Recommended for Local Development)

This is the easiest method for local development and uses your personal GCP account:

```bash
gcloud auth application-default login
```

This command will:
- Open your browser to authenticate
- Store credentials locally
- Allow the Vertex AI SDK to automatically use these credentials

**Pros**: 
- Quick setup
- No need to manage service account keys
- Uses your existing GCP permissions

**Cons**: 
- Not suitable for production
- Credentials are tied to your personal account

### Option 2: Service Account Key (Recommended for Production)

For production deployments or CI/CD pipelines, use a service account:

1. **Create a Service Account**:
   ```bash
   gcloud iam service-accounts create vertex-ai-user \
     --display-name="Vertex AI User"
   ```

2. **Grant Vertex AI User Role**:
   ```bash
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="serviceAccount:vertex-ai-user@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
     --role="roles/aiplatform.user"
   ```

3. **Create and Download Key**:
   ```bash
   gcloud iam service-accounts keys create vertex-ai-key.json \
     --iam-account=vertex-ai-user@YOUR_PROJECT_ID.iam.gserviceaccount.com
   ```

4. **Set Environment Variable**:
   
   Add to your `.env.local`:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/vertex-ai-key.json
   ```
   
   Or export in your shell:
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS="/absolute/path/to/vertex-ai-key.json"
   ```

**Pros**: 
- Secure for production
- Fine-grained permission control
- Can be used in CI/CD

**Cons**: 
- More setup steps
- Need to securely manage the key file

### Option 3: Automatic (When Running on GCP)

If your application runs on Google Cloud Platform (Cloud Run, Cloud Functions, GKE, etc.), authentication is automatic. No additional setup needed!

The service will automatically use the attached service account.

## Installation

After setting up authentication, install the new dependencies:

```bash
npm install
```

This will install `@google-cloud/vertexai` instead of the old `@google/genai` package.

## Verify Setup

Test your configuration:

```bash
# Set your project ID
export GCP_PROJECT=your-project-id

# Run your application
npm run dev
```

The application will automatically use Vertex AI with your configured authentication.

## Troubleshooting

### Error: "GCP_PROJECT environment variable is not set"
- Make sure you've created a `.env.local` file with `GCP_PROJECT=your-project-id`
- Or export it: `export GCP_PROJECT=your-project-id`

### Error: "Could not load the default credentials"
- Run `gcloud auth application-default login`
- Or set `GOOGLE_APPLICATION_CREDENTIALS` to your service account key path

### Error: "Permission denied" or "403 Forbidden"
- Make sure Vertex AI API is enabled: `gcloud services enable aiplatform.googleapis.com`
- Verify your account/service account has the `roles/aiplatform.user` role

### Error: "Project not found"
- Verify your project ID is correct
- Check you have access: `gcloud projects describe YOUR_PROJECT_ID`

## Cost Information

Vertex AI pricing is pay-as-you-go. Check current pricing at:
https://cloud.google.com/vertex-ai/generative-ai/pricing

Your $300 free credits will cover significant usage. Monitor usage in the GCP Console:
https://console.cloud.google.com/billing

## Migration from Google AI Studio

### What Changed:

| Aspect | Google AI Studio | Vertex AI |
|--------|------------------|-----------|
| Package | `@google/genai` | `@google-cloud/vertexai` |
| Auth | API Key | GCP Authentication |
| Cost | Free tier + paid | GCP credits + pay-as-you-go |
| Initialization | `new GoogleGenAI({ apiKey })` | `new VertexAI({ project, location })` |
| Model Access | `ai.models.generateContent()` | `model.generateContent()` |

### Old Environment Variables (No Longer Needed):
- ~~`GOOGLE_CLOUD_API_KEY`~~ → Replaced by GCP authentication

### New Environment Variables:
- `GCP_PROJECT` (required)
- `GCP_LOCATION` (optional, defaults to `us-central1`)
- `GEMINI_MODEL` (optional, defaults to `gemini-1.5-pro`)

## Additional Resources

- [Vertex AI Documentation](https://cloud.google.com/vertex-ai/docs)
- [Vertex AI Node.js SDK](https://github.com/googleapis/nodejs-vertexai)
- [GCP Free Tier](https://cloud.google.com/free)
- [Vertex AI Pricing](https://cloud.google.com/vertex-ai/pricing)





