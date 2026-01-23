# **Vidhi AI – Legal Help AI Chatbot (India)**

## **Description**

Vidhi AI is an AI-powered legal help chatbot designed to improve **legal awareness and accessibility for Indian citizens**.
It simplifies complex legal concepts, procedures, and documents, enabling users to understand their **rights, legal processes, and next steps** in plain language.

The project focuses on **legal information and education**, not legal advice, and aims to promote **free legal literacy** using responsible AI.

---

## **Tech Stack**

* **Languages:** Python, TypeScript
* **Frameworks:** FastAPI, LangChain (Agents & RAG), React
* **LLM:** AWS Bedrock APIs
* **CI/CD Tools:** GitHub Actions
* **Cloud / DevOps:** AWS, Docker

---

## **Architecture**

Vidhi AI follows a **Retrieval-Augmented Generation (RAG)** architecture:

1. User submits a legal query or document
2. Relevant statutes, judgments, or legal references are retrieved
3. LangChain agents process retrieved context
4. AWS Bedrock LLM generates grounded responses
5. Output is simplified and delivered with legal disclaimers

This ensures responses are **context-aware, accurate, and explainable**.

---

## **Features**

* **Legal Concept Simplification**

  * Explains Indian laws and legal terms in simple Hindi & English

* **Step-by-Step Legal Guidance**

  * Provides procedural guidance for common legal processes

* **Legal Document Support**

  * Contract drafting assistance
  * Legal notice and affidavit templates
  * Legal document summarization
  * Document review to identify potential vulnerabilities

* **Case Law & Judgment Summaries**

  * High-level summaries of Indian court judgments

* **RAG-Based Legal Q&A**

  * Answers grounded in Indian statutes and judgments

---

## **CI/CD Pipeline**

Automated CI/CD pipeline using GitHub Actions:

**Code → Build → Test → Docker → Deploy**

1. Code pushed to GitHub repository
2. Automated build and dependency installation
3. Unit tests and lint checks
4. Docker image creation
5. Deployment to AWS cloud environment

---

## **Setup & Installation**

### Prerequisites

* Python 3.13+
* Node.js 24+
* Docker
* AWS credentials (for Bedrock access)

### Backend

```bash
git clone https://github.com/your-username/vidhi-ai.git
cd vidhi-ai/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd ../frontend
npm install
npm run dev
```

---

## **Usage**

1. Open the web application in the browser
2. Ask legal questions or upload legal documents
3. Receive simplified explanations and guidance
4. Review generated summaries and insights

> ⚠️ All responses are informational only and include legal disclaimers.

---

## **Screenshots / Demo**

* Add UI screenshots here
* Add demo GIF or video link
* (Optional) Live demo URL

---

## **Challenges & Learnings**

* Designing a **responsible AI system** for the legal domain
* Implementing **RAG pipelines** for grounded responses
* Handling legal documents with varied formats and structures
* Building scalable APIs with FastAPI
* Integrating CI/CD with cloud deployment

---

## **Future Improvements**

* Voice-based legal assistance
* Support for regional Indian languages
* Advanced legal document risk analysis
* Lawyer discovery and referral (informational only)
* Improved UX for non-technical users

---

## **Author**

**Mohit Raj Rathor**
GitHub: [https://github.com/mohitrajrathor](https://github.com/mohitrajrathor)
LinkedIn: [https://linkedin.com/in/mohitrajrathor](https://linkedin.com/in/mohitrajrathor)

