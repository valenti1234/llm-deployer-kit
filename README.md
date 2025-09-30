Deploy open-source large language models (LLMs) as secure, containerized REST APIs with observability, CI/CD, and AWS-native infrastructure provisioning.


## 🔧 Features
- FastAPI-based REST API for LLM inference
- Docker + ECS Fargate + AWS CDK deployment
- GitHub Actions CI/CD workflow
- Prometheus + Grafana metrics
- Secrets management via GitHub and IAM


## 📦 Stack
- FastAPI + HuggingFace Transformers
- AWS CDK (TypeScript)
- ECS Fargate + ECR + IAM + CloudWatch
- Docker
- GitHub Actions
- Prometheus / Grafana (optional for local metrics)


## 🚀 Getting Started


1. Clone the repo:
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/llm-deployer-kit.git
cd llm-deployer-kit
```


2. Bootstrap AWS CDK:
```bash
cd infra
npm install
cdk bootstrap
```


3. Deploy infrastructure:
```bash
cdk deploy
```


4. Build and push Docker image:
```bash
docker build -t llm-api ./model-server
aws ecr get-login-password | docker login --username AWS --password-stdin [ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com
# Tag and push to ECR...
```


5. Access FastAPI endpoint via ECS load balancer.


## 🧠 Roadmap
- [ ] Add SageMaker endpoint integration
- [ ] Add PEFT fine-tuning support
- [ ] Add support for Bedrock deployment
- [ ] Add Lambda + API Gateway version


---
