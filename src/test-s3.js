import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import path from "path";

/**
 * CONFIG
 */
const BUCKET = "test-bucket";
const LOCAL_FOLDER = "./data"; // folder to upload
const S3_PREFIX = "uploads"; // folder name in S3 (optional)

/**
 * LocalStack S3 client
 */
const s3 = new S3Client({
  region: "us-east-1",
  endpoint: "http://localhost:4566",
  forcePathStyle: true,
  credentials: {
    accessKeyId: "test",
    secretAccessKey: "test",
  },
});

/**
 * Recursively read files from a directory
 */
function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      getAllFiles(fullPath, fileList);
    } else {
      fileList.push(fullPath);
    }
  }

  return fileList;
}

/**
 * Upload folder
 */
async function uploadFolder() {
  const files = getAllFiles(LOCAL_FOLDER);

  for (const filePath of files) {
    const fileStream = fs.createReadStream(filePath);

    // Preserve folder structure
    const relativePath = path
      .relative(LOCAL_FOLDER, filePath)
      .replace(/\\/g, "/");

    const s3Key = S3_PREFIX ? `${S3_PREFIX}/${relativePath}` : relativePath;

    console.log(`Uploading: ${s3Key}`);

    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: s3Key,
        Body: fileStream,
      })
    );
  }

  console.log("✅ Folder upload complete");
}

uploadFolder().catch(console.error);
