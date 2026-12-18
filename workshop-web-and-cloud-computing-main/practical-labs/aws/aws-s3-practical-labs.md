# **AWS S3 Practical Lab**

**Instructions:**

-   Wherever applicable, perform the task using **both AWS Management Console and AWS CLI**.

-   Use your own bucket names. Remember that S3 bucket names must be globally unique.

-   Official AWS CLI Reference: [AWS CLI – S3 Commands](https://docs.aws.amazon.com/cli/latest/reference/s3/?utm_source=chatgpt.com) and [AWS CLI – S3API Commands](https://docs.aws.amazon.com/cli/latest/reference/s3api/?utm_source=chatgpt.com).

    Refer to the official documentation for command syntax, available options, examples and additional S3 operations.

## **Practical Labs**

1.  Create an S3 bucket with a unique name.

2.  Identify the AWS Region in which your bucket was created.

3.  Upload a file of your choice into the bucket.

4.  Create a folder inside the bucket and upload another file into it.

5.  Download an uploaded file to your local machine.

6.  Rename an uploaded object.

7.  Copy an object from one folder to another within the same bucket.

8.  Explore the different storage classes available in S3 and identify the storage class assigned to your objects.

9.  Change the storage class of one of your uploaded objects.

10. Explore the permissions and public access settings of your bucket. Understand why newly created buckets are not publicly accessible by default.

11. Enable bucket versioning and upload a modified version of an existing file.

12. Explore the different versions of your object and restore an earlier version.

13. List all your S3 buckets.

14. List the contents of your bucket, including files inside folders.

15. Upload and download files using AWS CLI.

16. Create another S3 bucket and copy an object from your first bucket into the second bucket.

17. Delete the objects and buckets created during this practical.

18. Configure Static Website Hosting on S3 and make your HTML page publicly accessible through the S3 website endpoint.

## **Detailed Hints**

**1. Create an S3 bucket**

-   Console: Search for S3 → Create bucket → Enter a globally unique name → Select Region → Create bucket.

-   CLI:

```         
aws s3 mb s3://YOUR-BUCKET-NAME --region ap-south-1
```

**2. Identify the AWS Region**

-   Console: Open your bucket → Properties → Check AWS Region.

-   CLI:

```         
aws s3api get-bucket-location --bucket YOUR-BUCKET-NAME
```

**3. Upload a file**

-   Console: Open bucket → Upload → Add files → Select file → Upload.

-   CLI:

```         
aws s3 cp sample.txt s3://YOUR-BUCKET-NAME/
```

**4. Create a folder and upload a file**

-   Console: Open bucket → Create folder → Enter folder name → Create folder → Upload a file inside it.

-   CLI: S3 folders are represented by object key prefixes. Uploading a file using a folder path creates that logical folder.

```         
aws s3 cp sample.txt s3://YOUR-BUCKET-NAME/myfolder/sample.txt
```

**5. Download an uploaded file**

-   Console: Select the object → Download.

-   CLI:

```         
aws s3 cp s3://YOUR-BUCKET-NAME/sample.txt ./sample.txt
```

**6. Rename an object**

-   Console: Select object → Copy → Specify a new destination object name in the same bucket → Copy → Delete original.

-   CLI: Use `aws s3 mv`.

```         
aws s3 mv s3://YOUR-BUCKET-NAME/old.txt s3://YOUR-BUCKET-NAME/new.txt
```

**7. Copy an object between folders**

-   Console: Select object → Copy → Choose destination folder → Copy.

-   CLI:

```         
aws s3 cp s3://YOUR-BUCKET-NAME/sample.txt s3://YOUR-BUCKET-NAME/myfolder/sample.txt
```

**8. Explore storage classes**

-   Console: Open an object → Properties → Storage class.

-   CLI:

```         
aws s3api head-object --bucket YOUR-BUCKET-NAME --key sample.txt
```

Explore these storage classes:

-   S3 Standard

-   S3 Intelligent-Tiering

-   S3 Standard-IA

-   S3 One Zone-IA

-   S3 Glacier Instant Retrieval

-   S3 Glacier Flexible Retrieval

-   S3 Glacier Deep Archive

**9. Change storage class**

-   Console: Select object → Actions → Edit storage class → Select a different class → Save.

-   CLI: Use the `--storage-class` option with a self-copy.

```         
aws s3 cp s3://YOUR-BUCKET-NAME/sample.txt s3://YOUR-BUCKET-NAME/sample.txt --storage-class STANDARD_IA
```

Note: Some storage classes have minimum storage duration and retrieval charges.

**10. Explore permissions and public access**

-   Console: Open bucket → Permissions.

-   Explore Block Public Access, Bucket Policy and ACL settings.

-   Keep Block Public Access enabled.

-   CLI: Inspect public access block configuration.

```         
aws s3api get-public-access-block --bucket YOUR-BUCKET-NAME
```

Explore bucket policies:

```         
aws s3api get-bucket-policy --bucket YOUR-BUCKET-NAME
```

The second command may return an error if no bucket policy exists.

**11. Enable versioning and upload a modified file**

-   Console: Bucket → Properties → Bucket Versioning → Edit → Enable.

-   CLI:

```         
aws s3api put-bucket-versioning \
--bucket YOUR-BUCKET-NAME \
--versioning-configuration Status=Enabled
```

Upload the same file again after modifying its contents.

```         
aws s3 cp sample.txt s3://YOUR-BUCKET-NAME/
```

**12. Explore and restore object versions**

-   **Console:**

    1.  Open your bucket and enable **Show versions**.

    2.  Locate `sample.txt` and identify its older versions.

    3.  Select an older version and choose **Copy** from the Actions menu.

    4.  Set the destination to the same bucket and the same object name (`sample.txt`).

    5.  Complete the copy operation.

-   **CLI:** List available versions:

```         
aws s3api list-object-versions \
--bucket YOUR-BUCKET-NAME \
--prefix sample.txt
```

Identify an older `VersionId` and restore it:

```         
aws s3api copy-object \
--bucket YOUR-BUCKET-NAME \
--key sample.txt \
--copy-source "YOUR-BUCKET-NAME/sample.txt?versionId=VERSION-ID"
```

\- Verify that the restored content is now the latest version.

**Note:** Restoring an older version creates a new version. Existing versions are retained.

**13. List all S3 buckets**

-   Console: Open S3 and view the bucket list.

-   CLI:

```         
aws s3 ls
```

**14. List bucket contents**

-   Console: Open your bucket and explore its folders and objects.

-   CLI:

```         
aws s3 ls s3://YOUR-BUCKET-NAME/
```

To list recursively:

```         
aws s3 ls s3://YOUR-BUCKET-NAME/ --recursive
```

**15. Upload and download files using AWS CLI**

First, configure AWS CLI if you haven't already:

```         
aws configure
```

Upload:

```         
aws s3 cp sample.txt s3://YOUR-BUCKET-NAME/
```

Download:

```         
aws s3 cp s3://YOUR-BUCKET-NAME/sample.txt ./downloaded.txt
```

**16. Copy an object between two buckets**

-   Console: Create another bucket → Open the source bucket → Select object → Copy → Choose destination bucket → Copy.

-   CLI: Create another bucket:

```         
aws s3 mb s3://YOUR-SECOND-BUCKET
```

Copy the object:

```         
aws s3 cp \
s3://YOUR-BUCKET-NAME/sample.txt \
s3://YOUR-SECOND-BUCKET/sample.txt
```

Verify the destination object.

**17. Delete objects and buckets**

-   Console: Delete objects → Empty the bucket → Delete bucket.

-   CLI: Remove all objects:

```         
aws s3 rm s3://YOUR-BUCKET-NAME --recursive
```

Delete bucket:

```         
aws s3 rb s3://YOUR-BUCKET-NAME
```

Repeat for the second bucket.

**Important:** Since you enabled versioning, deleting objects normally creates delete markers. Previous versions remain stored. For complete cleanup, delete all object versions and delete markers before deleting the bucket.

### **18. Configure Static Website Hosting on S3**

**Console only:**

1.  Create a simple `index.html` file and upload it to your S3 bucket.

2.  Open your bucket → Properties → Static website hosting → Enable.

3.  Set `index.html` as the Index document and save.

4.  Navigate to Permissions → Block Public Access → Edit. Disable the relevant settings to allow public access.

5.  Navigate to Permissions → Bucket policy → Edit.

6.  Add the following bucket policy, replacing `YOUR-BUCKET-NAME` with your actual bucket name.

**Bucket Policy:**

```         
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadAccess",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

7.  Save the bucket policy.

8.  Return to Properties → Static website hosting and open the **Bucket website endpoint**.

**Expected outcome:** Your HTML page should be accessible through the S3 website endpoint.

**Note:** This makes objects in the bucket publicly readable. Use only a dedicated practice bucket with non-sensitive files. Restore Block Public Access settings after completing the exercise.