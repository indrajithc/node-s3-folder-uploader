# node-s3-folder-uploader

A simple Node.js utility to upload a **local folder (recursively)** to an **S3 bucket**.

This project is designed to:

- Work with **LocalStack** for local development
- Work with **AWS S3** without code changes
- Preserve folder structure during upload

---

## ✨ Features

- 📁 Upload entire folders recursively
- 🧩 Preserves directory structure in S3
- ⚡ Lightweight and minimal dependencies
- 🧪 LocalStack compatible
- ☁️ AWS SDK v3

---

## 📂 Project Structure

```

.
├── upload-folder.js
├── data/
│   ├── index.html
│   ├── css/style.css
│   └── img/logo.png
├── package.json
└── README.md

```

`data/` is the folder that will be uploaded to S3.

---

## 🛠 Prerequisites

- Node.js **18+**
- Docker (for LocalStack)
- AWS CLI (optional, for verification)

---

## 🚀 Setup

### 1️⃣ Install dependencies

```bash
npm install
```

---

### 2️⃣ Start LocalStack

```bash
docker run -d \
  -p 4566:4566 \
  -e SERVICES=s3 \
  localstack/localstack
```

---

### 3️⃣ Create S3 bucket (LocalStack)

```bash
aws --endpoint-url=http://localhost:4566 s3 mb s3://my-bucket
```

---

## 📤 Upload Folder to S3

```bash
npm run upload
```

Uploaded files will appear under:

```
s3://my-bucket/uploads/
```

---

## 🔍 Verify Upload

```bash
aws --endpoint-url=http://localhost:4566 s3 ls s3://my-bucket/uploads/ --recursive
```

---

## ⚙️ Configuration

Edit these values in `upload-folder.js`:

```js
const BUCKET = "my-bucket";
const LOCAL_FOLDER = "./data";
const S3_PREFIX = "uploads";
```

---

## ☁️ Using Real AWS S3

To use real AWS S3:

1. Remove the `endpoint` field
2. Remove `forcePathStyle`
3. Use real AWS credentials

```js
const s3 = new S3Client({
  region: "us-east-1",
});
```

---

## 🧪 Why LocalStack?

LocalStack allows you to:

- Test S3 uploads locally
- Avoid AWS costs
- Speed up development

---

## 📜 License

MIT

---

## 🙌 Contributions

PRs and improvements are welcome!
