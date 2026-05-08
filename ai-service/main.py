from fastapi import FastAPI, UploadFile, File
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_community.llms import Ollama
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = Ollama(model="llama3")
embedding = OllamaEmbeddings(model="llama3")

DB_PATH = "chroma_db"

@app.get("/")
def home():
    return {"message": "Document Analyzer Running"}

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    temp_path = f"temp_{file.filename}"

    with open(temp_path, "wb") as f:
        f.write(await file.read())

    loader = PyPDFLoader(temp_path)
    docs = loader.load()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    chunks = splitter.split_documents(docs)

    vectordb = Chroma.from_documents(
        documents=chunks,
        embedding=embedding,
        persist_directory=DB_PATH
    )

    os.remove(temp_path)

    return {
        "message": "PDF uploaded and embeddings created",
        "chunks": len(chunks)
    }

@app.get("/ask")
def ask(q: str):

    vectordb = Chroma(
        persist_directory=DB_PATH,
        embedding_function=embedding
    )

    retriever = vectordb.as_retriever()

    docs = retriever.invoke(q)

    context = "\n".join([doc.page_content for doc in docs])

    prompt = f"""
    Answer the question based on the context below.

    Context:
    {context}

    Question:
    {q}
    """

    response = llm.invoke(prompt)

    return {
        "question": q,
        "answer": response
    }