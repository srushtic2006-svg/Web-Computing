# Static Website CI/CD Pipeline (Amazon S3 + GitHub Actions)

Automated CI/CD pipeline that validates and deploys a static HTML website to Amazon S3 whenever changes are pushed to the `main` branch.

## Architecture & Workflow
1. **Build:** Verifies the project directory and `index.html` exist.
2. **Unit Tests:** Confirms `index.html` is present and non-empty.
3. **Deploy:** Authenticates with AWS using IAM credentials stored in GitHub Secrets and syncs files to S3 (`aws s3 sync --delete`).
4. **Deployment Summary:** Logs the final deployment status.
5. **Notify Team:** Outputs deployment confirmation.

## Tech Stack
- **Hosting:** Amazon S3 (Static Website Hosting)
- **Security:** AWS IAM (least-privilege bucket policy) & GitHub Secrets
- **CI/CD:** GitHub Actions

## Outputs & Screenshots

### 1. GitHub Actions Pipeline (All 5 Jobs Passing)
![GitHub Actions Success](screenshots/pipeline.jpeg)

### 2. Deployed Live Website
![Live Website](screenshots/static_1.jpeg)

### 3. S3 Bucket Contents
![S3 Bucket](screenshots/bucket_indexfile.jpeg)

## Cleanup Note
The S3 bucket and IAM access keys were deleted after verifying the deployment to follow AWS best practices and prevent unintended charges.