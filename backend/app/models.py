from pydantic import BaseModel


class EnhanceResponse(BaseModel):
    id: str
    status: str
    original_url: str
    result_url: str
    filename: str
    algorithm: str


class HistoryItem(BaseModel):
    id: str
    filename: str
    status: str
    original_url: str
    result_url: str
    algorithm: str
    created_at: str
