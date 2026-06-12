"# reporting_tool_front_end

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure API URL:
   - Copy `.env.example` to `.env`
   - Update `NEXT_PUBLIC_API_AUTH_URL` to point to your API server
   - For development: `http://localhost:3001/api`
   - For production: `https://your-api-domain.com/api`

3. Start development server:
   ```bash
   npm run dev
   ```

## API Configuration

The application requires a backend API server. Make sure your API server is running and accessible at the URL specified in `NEXT_PUBLIC_API_AUTH_URL`.

### Common Issues

- **"API Request Error: {}"**: Check that your API server is running and the URL is correct
- **401 Unauthorized**: Token expired, user needs to login again
- **500 Internal Server Error**: API server error, check server logs"
  "# Report_craft"
  "# Report_craft"
  "# Report_craft"
  "# Report_craft-version1.0"

## CI-CD Safe Deploy (Build First)

This repository now includes a GitHub Actions workflow at `.github/workflows/ci-cd.yml` with the following behavior:

1. On every push and pull request, it runs `npm ci` and `npm run build`.
2. Deployment runs only when:
   - Build is successful
   - Branch is `main`
   - GitHub repository variable `DEPLOY_COMMAND` is configured
3. If build fails, deploy is skipped, so your currently deployed version keeps running.

### Configure Deployment Command

In GitHub: `Settings -> Secrets and variables -> Actions -> Variables`, add:

- `DEPLOY_COMMAND` = your production deploy command

Examples:

- Vercel: `npx vercel deploy --prod --token $VERCEL_TOKEN`
- SSH deploy script: `bash ./scripts/deploy.sh`

### Recommended Protection

Enable branch protection for `main` and require the `Build Validation` check before merge.
"# report-craft-2.0" 
