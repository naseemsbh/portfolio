# Naseem Sabah A P — DevOps & Application Delivery Portfolio

**Live Demo:** https://devops-portfolio-rm6d.onrender.com/

A production-structured portfolio web application and **Application Delivery** deliverable for **Naseem Sabah A P**, showcasing **Expense Tracker Pro** (`https://github.com/naseemsbh/expense-tracker`) alongside DevOps infrastructure projects, observability hooks, containerization, Kubernetes manifests, and GitHub Actions CI/CD.

## Project Structure

```text
app/
├── .github/workflows/ci-cd.yml   # Automated test + Docker build + smoke test workflow
├── k8s/                          # Kubernetes Namespace, ConfigMap, Deployment, Service, Ingress
├── monitoring/prometheus.yml     # Prometheus scrape config targeting /metrics
├── nginx/default.conf            # Nginx reverse proxy with security headers and gzip
├── public/                       # Portfolio SPA (index.html, styles.css, app.js)
├── src/
│   ├── data/portfolio.js         # Profile, Expense Tracker Pro architecture, skills & projects
│   └── server.js                 # Node.js HTTP server (/health, /ready, /metrics, /api/portfolio)
├── tests/server.test.js          # Automated node:test integration suite
├── Dockerfile                    # Hardened non-root Node 22 Alpine container + HEALTHCHECK
├── docker-compose.yml            # App + Nginx + Prometheus + Grafana stack
├── Naseem_DevOps.pdf             # Source resume served at /Naseem_DevOps.pdf
└── package.json
```

## Endpoints

| Endpoint | Purpose |
| --- | --- |
| `/` | Interactive Portfolio Web Application |
| `/health`, `/healthz` | Liveness probe JSON (uptime, version, hostname) |
| `/ready`, `/readyz` | Readiness probe verifying bundle and data |
| `/metrics` | Prometheus text exposition metrics |
| `/api/portfolio` | Full structured portfolio and Expense Tracker Pro JSON |
| `/Naseem_DevOps.pdf` | Resume PDF |

## Run Locally (Node.js 20+)

```bash
npm test
npm start
```

Open `http://localhost:3000`.

## Run with Docker Compose (App + Nginx + Prometheus + Grafana)

```bash
docker compose up --build -d
```

- Portfolio via Nginx reverse proxy: `http://localhost:8080`
- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3001` (`admin` / `changeme`)

## Deploy to Kubernetes (Minikube)

```bash
docker build -t naseemsbh/naseem-devops-portfolio:1.0.0 .
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/
kubectl get pods -n portfolio
```
