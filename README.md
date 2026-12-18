# Web Computing & Cloud Engineering

A unified repository documenting my hands-on coursework, practical labs, UI builds, CI/CD workflows, and cloud deployment projects across frontend, backend, database, and AWS cloud engineering.

---

## 📂 Repository Structure

```text
web_computing/
├── .github/workflows/           # GitHub Actions CI/CD workflow (deploy-s3.yml)
├── workshop_lectures/           # Core lectures and hands-on practice
│   ├── html_css/                # Semantic HTML, forms, CSS styling & responsive layouts
│   ├── bootstrap/               # Bootstrap 5 grids, components & templates
│   ├── javascript/              # DOM manipulation, event handling & core JS
│   ├── ms_sql/                  # Microsoft SQL Server DDL/DML/DQL & TodoAppDB
│   ├── withgit/                 # Git branching, commits & merge conflict exercises
│   └── withoutgit/              # Version history comparison exercises
├── cloud-currency-rates/        # Serverless AWS Lambda & S3 micro-ETL pipeline
├── project-static-website-cicd/ # Automated S3 static website deployment via GitHub Actions
├── portfolio/                   # Self-paced personal portfolio/profile landing page
└── README.md
```

---

## 🛠️ Technologies & Skills Covered

- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), responsive design, and client-side form validation
- **Backend & Databases:** Node.js, Express.js (RESTful routing, HTTP methods & status codes), Microsoft SQL Server, SSMS (`TodoAppDB`)
- **Version Control & CI/CD:** Git, GitHub, GitHub Pages, GitHub Actions automated deployments
- **Cloud Computing (AWS):** IAM, Amazon S3, EC2, RDS, AWS Lambda, Amazon SNS
- **Core Concepts:** URLs/DNS, HTTPS/TLS, browser security, web performance (APM, minification, compression), CDNs, Agile/OSS, and IaaS/PaaS/SaaS/IaC

---

## 🚀 Key Projects & Deployments

| Project | Overview | Tech Stack |
| :--- | :--- | :--- |
| **Personal Portfolio Landing Page** | Self-paced responsive profile/CV landing page designed and refined iteratively. | HTML5, CSS3, Bootstrap 5 |
| **Currency Rates Micro-ETL Pipeline** | Serverless pipeline that fetches currency exchange rates, transforms the data into JSON, stores outputs in Amazon S3, and sends summary email alerts. | AWS Lambda (`index.mjs`), S3, SNS, IAM |
| **Static Website CI/CD Pipeline** | Automated deployment pipeline that syncs static HTML website updates directly to Amazon S3 on every push to `main`. | GitHub Actions (`deploy-s3.yml`), Amazon S3 |
| **Full-Stack CRUD ToDo Application** | End-to-end web application integrating an Express.js backend with a Microsoft SQL Server database, provisioned on AWS EC2. | Node.js, Express.js, MS SQL Server, AWS EC2 |

> *Reference workshop repository:* [dp-aptx/workshop-web-and-cloud-computing](https://github.com/dp-aptx/workshop-web-and-cloud-computing)

---

## 📸 Proof of Execution & Screenshots

*Proof of cloud console configurations, pipeline executions, and deployed applications:*

| Component | Description | Proof |
| :--- | :--- | :--- |
| **AWS Lambda & S3** | Currency Rates ETL output stored in S3 | *(Add screenshot link here)* |
| **GitHub Actions CI/CD** | Successful automated static site deployment | *(Add screenshot link here)* |
| **AWS EC2 ToDo App** | Live Express.js + MS SQL Server deployment | *(Add screenshot link here)* |

---

## ⚡ Quick Git Workflow

To keep this repository updated with new labs and projects:

```bash
git add .
git commit -m "Describe your changes here"
git push
```