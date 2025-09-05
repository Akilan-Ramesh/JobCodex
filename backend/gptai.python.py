# app.py
import os, json, random
from typing import Literal, Optional
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

import requests  # swap for your provider's SDK if preferred

app = FastAPI()

LLM_API_KEY = os.getenv("LLM_API_KEY", "dummy_key")  # teammates can use dummy_key
QUESTIONS_PATH = "./questions.json"

# --- Load questions once on boot ---
with open(QUESTIONS_PATH, "r", encoding="utf-8") as f:
    QUESTIONS = json.load(f)

QuestionType = Literal["class", "debugging", "prompt_engineering"]

class FeedbackRequest(BaseModel):
    type: QuestionType
    answer: str
    # (Optional) allow client to request a specific question id, else random
    question_id: Optional[str] = None

class FeedbackResponse(BaseModel):
    question_id: str
    positive: str
    improvement: str

def pick_question(qtype: QuestionType, qid: Optional[str] = None):
    pool = QUESTIONS.get(qtype, [])
    if not pool:
        raise HTTPException(status_code=400, detail=f"No questions for type '{qtype}'.")
    if qid:
        match = next((q for q in pool if q["id"] == qid), None)
        if not match:
            raise HTTPException(status_code=400, detail=f"Question id '{qid}' not found for type '{qtype}'.")
        return match
    return random.choice(pool)

def build_prompt(question_text: str, user_answer: str, qtype: str) -> str:
    # Keeps the model’s output tight: exactly two lines.
    return f"""You are a concise technical interviewer for {qtype} questions.

Question:
{question_text}

Candidate's answer:
{user_answer}

Respond with exactly TWO lines:
1) A short positive observation (start with "Positive: ").
2) One concise suggestion to improve (start with "Improve: ").
Do not add extra lines, headers, bullet points, or code.
"""

def call_llm(prompt: str) -> str:
    """
    Replace this with your provider’s SDK. Below is a generic POST to a hypothetical endpoint.
    If you're using e.g. OpenAI, Anthropic, etc., swap in their client call here.
    """
    # Example: generic JSON API
    url = "https://api.your-llm.com/v1/generate"  # <- replace with real endpoint
    headers = {
        "Authorization": f"Bearer {LLM_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": "your-model-name",     # e.g., "gpt-4o-mini" or your chosen model
        "max_tokens": 120,
        "temperature": 0.3,
        "prompt": prompt
    }

    r = requests.post(url, headers=headers, json=payload, timeout=30)
    if r.status_code != 200:
        raise HTTPException(status_code=502, detail=f"LLM error: {r.text}")
    data = r.json()
    # Adjust to your provider's response shape:
    text = data.get("text") or data.get("choices", [{}])[0].get("text", "")
    if not text:
        raise HTTPException(status_code=502, detail="LLM returned empty response.")
    return text.strip()

def parse_two_lines(text: str):
    """
    Enforce the two-line contract server-side in case the model tries to ramble.
    """
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    # Take first two non-empty lines, trim prefixes if missing
    if len(lines) < 2:
        # pad gracefully (never fail the user)
        while len(lines) < 2:
            lines.append("Improve: Provide one clear, actionable next step.")
    pos = lines[0]
    imp = lines[1]
    # Ensure labeling
    if not pos.lower().startswith("positive:"):
        pos = "Positive: " + pos
    if not imp.lower().startswith("improve:"):
        imp = "Improve: " + imp
    # Keep them short-ish
    return pos[:400], imp[:400]

@app.post("/feedback", response_model=FeedbackResponse)
def get_feedback(payload: FeedbackRequest):
    q = pick_question(payload.type, payload.question_id)
    prompt = build_prompt(q["question"], payload.answer, payload.type)
    raw = call_llm(prompt)
    positive, improvement = parse_two_lines(raw)
    return FeedbackResponse(
        question_id=q["id"],
        positive=positive,
        improvement=improvement
    )
