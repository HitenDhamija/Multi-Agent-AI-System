<h1 align="center">🚀 Multi-Agent AI Chat System</h1>

<p align="center">
Built using LangGraph, FastAPI, Next.js & ChromaDB
</p>

---

## 📌 Overview

This project is my implementation and exploration of a **multi-agent AI system** combined with **Retrieval-Augmented Generation (RAG)**.

The goal of this project was to understand how modern AI applications work by combining:
- Intelligent agents (LangGraph)
- Knowledge retrieval (RAG)
- Scalable backend (FastAPI)
- Interactive frontend (Next.js)

It simulates a real-world AI assistant where multiple agents collaborate to solve different types of problems.

---

## 🧠 Key Features

- 🤖 Multi-agent system using **LangGraph**
- 📚 RAG-based knowledge retrieval using **ChromaDB**
- ⚙️ FastAPI backend with async support
- 🌐 Next.js frontend for interactive chat UI
- 🔄 Real-time streaming responses (SSE)
- 🛠️ Tool-enabled agents for extended capabilities
- 🤝 Multi-agent collaboration with supervisor logic
- 💾 Chat history stored locally in browser

---

## 🧩 Project Structure
backend/ → FastAPI server + AI agents + RAG pipeline
frontend/ → Next.js chat interface




---

## 🤖 Agents in the System

### 🔹 General Agent
Handles normal conversations and general queries.

### 🔹 Code Agent
Focused on:
- Code generation  
- Code explanation  

### 🔹 Math Agent
Handles:
- Mathematical calculations  
- Problem solving  

### 🔹 Supervisor
Controls which agent should respond based on the query and manages multi-agent collaboration.

---

## 📚 RAG (Retrieval-Augmented Generation)

This system supports knowledge-based Q&A by:

1. Loading documents  
2. Converting them into embeddings  
3. Storing them in ChromaDB  
4. Retrieving relevant data  
5. Passing it to the LLM for accurate responses  

---

## ⚙️ Setup Instructions

### 🔹 Backend Setup

```bash
cd backend
pip install uv
uv sync --frozen
source .venv/bin/activate   # Linux/Mac
# .venv\Scripts\activate   # Windows
python app/run_server.py


