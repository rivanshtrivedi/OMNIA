from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class AgentResult:
    agent: str
    output: str
    metadata: dict[str, Any]


class BaseAgent(ABC):
    name: str

    @abstractmethod
    async def run(self, objective: str) -> AgentResult:
        """Run the agent for an explicitly authorized objective."""
