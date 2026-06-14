# ⚡ CodeSync

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&size=28&duration=3000&pause=1000&color=FACC15&center=true&vCenter=true&width=1000&lines=Real-Time+Collaborative+Code+Editor;Built+for+Developers+%26+Teams;Dockerized+and+Deployed+on+AWS;Monaco+Editor+Powered+Workspace;Code.+Collaborate.+Deploy." />
</p>

<p align="center">
<img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react"/>
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js"/>
<img src="https://img.shields.io/badge/Socket.IO-Realtime-black?style=for-the-badge&logo=socketdotio"/>
<img src="https://img.shields.io/badge/Monaco-Editor-007ACC?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge&logo=docker"/>
<img src="https://img.shields.io/badge/AWS-ECS_Fargate-FF9900?style=for-the-badge&logo=amazonaws"/>
</p>

<p align="center">

<a href="http://code-editor-2078023735.ap-northeast-1.elb.amazonaws.com/">
<img src="https://img.shields.io/badge/🚀_AWS_Live_Deployment-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white"/>
</a>

<a href="https://github.com/vikaskumar098/CodeSync">
<img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white"/>
</a>

<a href="https://www.linkedin.com/in/vikas0905">
<img src="https://img.shields.io/badge/LinkedIn-Vikas_Kumar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>

</p>

---

# 🌍 Live Application

### 🚀 Experience CodeSync

> Cloud-hosted collaborative coding workspace deployed on AWS ECS Fargate behind an Application Load Balancer.

---

# ✨ Overview

CodeSync is a modern cloud-based collaborative coding workspace that enables multiple developers to work together in real time.

Designed with a sleek dark interface, Monaco Editor integration, live synchronization, and cloud-native deployment architecture, CodeSync simulates how modern developer platforms operate.

---

# 🔥 Features

### 👨‍💻 Real-Time Collaboration

Multiple users can join the same room and collaborate instantly.

### ⚡ Live Code Synchronization

Changes appear across connected clients without page refresh.

### 🧠 Monaco Editor Integration

Professional VS Code–like coding experience.

### 📁 Multi-File Workspace

Create, manage and edit project files.

### 🖥 Integrated Terminal Panel

Code execution output displayed inside workspace.

### 🌙 Modern Dark UI

Developer-focused interface inspired by modern IDEs.

### ☁ Cloud Native Deployment

Dockerized and deployed on AWS ECS Fargate.

---

# 🏗 Architecture

```mermaid
graph LR

A[Developer]
--> B[Application Load Balancer]

B --> C[AWS ECS Service]

C --> D[Docker Container]

D --> E[Node.js Backend]

E --> F[Socket.IO]

F --> G[Monaco Editor]

G --> H[Connected Users]
```

---

# 🔄 Deployment Pipeline

```mermaid
graph TD

A[Source Code]
--> B[Docker Build]

B --> C[Docker Image]

C --> D[Amazon ECR]

D --> E[ECS Task Definition]

E --> F[ECS Service]

F --> G[AWS Fargate]

G --> H[Application Load Balancer]

H --> I[Live Users]
```

---

# 🛠 Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Monaco Editor
* Socket.IO Client

## Backend

* Node.js
* Express.js
* Socket.IO

## Cloud & DevOps

* Docker
* Amazon ECS
* AWS Fargate
* Amazon ECR
* Application Load Balancer

---

# 🚀 Key Learning Outcomes

✅ Real-Time WebSocket Communication

✅ Collaborative Editing Systems

✅ Docker Containerization

✅ AWS ECS Deployments

✅ Amazon ECR Integration

✅ Application Load Balancer Configuration

✅ Cloud Networking

✅ Production Deployment Workflow

---

# 📸 Screenshots

## Landing Page

<img width="1918" height="1035" alt="Landing Page" src="https://github.com/user-attachments/assets/eb19becc-09ce-4f29-b4ab-f4f1de0189e2" />

## Collaborative Workspace

<img width="1895" height="1011" alt="Workspace" src="https://github.com/user-attachments/assets/50342762-6621-4da4-b2e5-8ab0b3a40e71" />

---

# 🎯 Future Improvements

* Authentication & User Profiles
* Database Persistence
* Multi-Language Execution
* AI Code Assistant
* GitHub Integration
* CI/CD with GitHub Actions
* HTTPS + Custom Domain
* Auto Scaling & Monitoring

---

# 👨‍💻 Developer

## Vikas Kumar

☁ AWS Certified Professional

🚀 Full Stack Developer

⚙ DevOps Enthusiast

👑 President – DevOps & Open Source Club (DOSC)

🎓 B.Tech Information Technology

---

# ⭐ Support

If you like this project:

⭐ Star the Repository

🍴 Fork the Project

🚀 Share with Developers

💼 Connect on LinkedIn

---

# 🔥 Tagline

### "Where Developers Think Together, Code Together, and Build Faster."
