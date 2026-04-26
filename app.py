from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from train.predictor import predict_fn
from train.agent import agent_decision_explain   # ✅ ADD THIS

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InputText(BaseModel):
    text: str

@app.get("/")
def home():
    return {"message": "API is running"}

@app.post("/predict")
def predict(data: InputText):
    prob = predict_fn(data.text)

    agent_result = agent_decision_explain(data.text)

    return {
        "probability": float(prob),
        "decision": agent_result["decision"],
        "explanation": agent_result["explanation"]
    }