# Amazon S3 Hands-On Lab

Practical implementation of **Amazon S3** covering bucket creation, object management, storage classes, versioning, AWS CloudShell CLI operations, cross-bucket copying, and static website hosting.

## Lab Environment
* **Primary Bucket:** `srushti-bucket-lab`
* **Secondary Bucket:** `srushti-bucket-lab-2`
* **AWS Region:** `ap-south-1` (Asia Pacific - Mumbai)
* **Static Website Endpoint:** `http://srushti-bucket-lab.s3-website.ap-south-1.amazonaws.com`

---

## 1. Bucket Creation & Initial Upload 
Created `srushti-bucket-lab` in `ap-south-1`, uploaded `hello.txt` (`22.0 B`, `Standard` storage class) at the root level, and created `Folder/` containing `hello_2.txt`.

![Initial Bucket Contents](screenshots/01-initial-objects.jpeg)

---

## 2. Object Operations, Storage Classes & Versioning 
* **Renamed:** `hello.txt` → `renamed-file.txt`
* **Copied:** `renamed-file.txt` into `backup-folder/`
* **Storage Class Changed:** Updated the original version of `renamed-file.txt` (`22.0 B`, Version ID `null`) from `Standard` to `Standard-IA`
* **Versioning Enabled:** Uploaded a modified `renamed-file.txt` (`51.0 B`, Version ID `mu_exWxVauKvh3ZVNOBhPSUucw_pHYyZ`), preserving both the old and new versions
* **Additional Objects:** `cli-upload.txt` (`15.0 B`) and `index.html` (`48.0 B`)

![Object Versions and Storage Classes](screenshots/02-versions-storage-class.jpeg)

---

## 3. AWS CloudShell / CLI Operations 
Used AWS CloudShell in `ap-south-1` to list objects recursively, upload and download files via CLI, create a second bucket, and copy an object across buckets:

```bash
# List all contents including folders
aws s3 ls s3://srushti-bucket-lab --recursive

# Create, upload, and download a test file
echo hello from cli > cli-upload.txt
aws s3 cp cli-upload.txt s3://srushti-bucket-lab/cli-upload.txt
aws s3 cp s3://srushti-bucket-lab/cli-upload.txt cli-download.txt

# Create second bucket and copy object between buckets
aws s3 mb s3://srushti-bucket-lab-2 --region ap-south-1
aws s3 cp s3://srushti-bucket-lab/cli-upload.txt s3://srushti-bucket-lab-2/cli-upload.txt
aws s3 ls s3://srushti-bucket-lab-2
```

![CloudShell CLI Output](screenshots/03-cli-operations.jpeg)

---

## 4. Permissions & Static Website Hosting 
Enabled Static Website Hosting with `index.html` as the index document, turned **Block all public access** to **Off**, and attached a public read bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::srushti-bucket-lab/*"
    }
  ]
}
```

![Bucket Policy and Public Access Settings](screenshots/04-bucket-policy.jpeg)

### Live Output
Accessed via `http://srushti-bucket-lab.s3-website.ap-south-1.amazonaws.com`:

![Hosted S3 Static Website](screenshots/05-live-website.jpeg)

---
