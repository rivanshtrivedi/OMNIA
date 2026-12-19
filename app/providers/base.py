from abc import ABC, abstractmethod
from typing import Protocol


class ModelResponse(Protocol):
    text: str
    model: str


class ModelProvider(ABC):
    @abstractmethod
    async def complete(self, prompt: str) -> ModelResponse:
        """Generate a response for a prompt."""
