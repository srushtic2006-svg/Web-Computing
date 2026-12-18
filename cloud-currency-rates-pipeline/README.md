# AWS Serverless Currency Rates ETL Pipeline

A serverless ETL (Extract, Transform, Load) pipeline built on AWS that fetches live foreign exchange rates against **INR**, stores the processed JSON output in **Amazon S3** organized by date, and delivers a real-time email notification via **Amazon SNS**.

## Architecture

`Exchange Rate API` → `AWS Lambda (Node.js 24.x)` → `Amazon S3 (JSON)` + `Amazon SNS (Email)`

## AWS Services Used
- **AWS Lambda (`currency-rates-etl`):** Executes the serverless ES module (`index.mjs`) on Node.js 24.x (Mumbai `ap-south-1`).
- **Amazon S3 (`srushti-etl-bucket`):** Stores timestamped JSON files under `YYYY/MM/DD/currency-rates-HHMMSS.json`.
- **Amazon SNS (`srushti-currency-rates`):** Standard topic in `ap-south-1` delivering email notifications.
- **AWS IAM (`currency-rates-etl-role-37s6x4pp`):** Execution role granting S3, SNS, Lambda, and custom inline `iam` permissions.

---

## Execution Walkthrough

### Step 1: Configure IAM Execution Role Permissions
Attach `AmazonS3FullAccess`, `AmazonSNSFullAccess`, `AWSLambda_FullAccess`, `AWSLambdaBasicExecutionRole`, and the custom inline `iam` policy to the Lambda execution role (`currency-rates-etl-role-37s6x4pp`) so the function can write to S3 and publish to SNS.

![IAM Role Permissions](screenshots/03-iam-permissions.jpeg)

---

### Step 2: Create the Amazon SNS Topic & Confirm Email Subscription
Create the standard SNS topic `srushti-currency-rates` in `ap-south-1`, add an Email subscription, and confirm it so its status reads **Confirmed**.

![SNS Topic & Confirmed Subscription](screenshots/sns_subscription.jpeg)

---

### Step 3: Deploy & Test the Lambda Function
Deploy `index.mjs` to `currency-rates-etl` and execute test event `test1`. The function fetches live rates from `https://open.er-api.com/v6/latest/INR`, transforms them against INR, uploads the JSON to S3, and publishes the SNS notification (`Status: Succeeded`).

![Lambda Execution Result](screenshots/lambda_1_execution.jpeg)

---

### Step 4: Verify JSON Output Saved in Amazon S3
Confirm that timestamped JSON files (`currency-rates-065352.json`, `currency-rates-065817.json`) were uploaded into `srushti-etl-bucket/2026/12/16/`.

![S3 Bucket Output](screenshots/s3_output.jpeg)

---

### Step 5: Verify Real-Time Email Notification
Confirm that Amazon SNS delivered the formatted INR exchange rates directly to the subscribed email inbox. The notification arrives from `no-reply@sns.amazonaws.com` with the subject **"Currency Rates pipeline"** and confirms successful execution of the ETL pipeline along with the latest USD, GBP, SGD, AED, and JPY rates against INR.

![Email Notification](screenshots/email_notification.jpeg)

Sample contents saved in `sample-output.json`:

```json
[
  { "currency": "USD", "rate": "INR 92.08" },
  { "currency": "GBP", "rate": "INR 118.08" },
  { "currency": "SGD", "rate": "INR 70.75" },
  { "currency": "AED", "rate": "INR 25.07" },
  { "currency": "JPY", "rate": "INR 0.57" }
]