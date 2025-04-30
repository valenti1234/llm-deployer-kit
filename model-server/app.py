from fastapi import FastAPI, Request
from transformers import pipeline
import time
import logging


app = FastAPI()
logging.basicConfig(level=logging.INFO)


llm = pipeline("text-generation", model="tiiuae/falcon-7b-instruct")


@app.post("/generate")
async def generate(request: Request):
    payload = await request.json()
    prompt = payload.get("prompt", "Hello")
    start = time.time()
    output = llm(prompt, max_new_tokens=100)[0]["generated_text"]
    duration = time.time() - start
    logging.info(f"Prompt: {prompt}, Time: {duration:.2f}s")
    return {"response": output, "duration": duration}   
