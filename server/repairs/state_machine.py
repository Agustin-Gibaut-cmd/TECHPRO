"""Máquina de estados para órdenes de reparación."""

ALLOWED_TRANSITIONS = {
    "received": {"diagnosing", "completed", "delivered"},
    "diagnosing": {"in_progress", "waiting_parts", "completed", "delivered"},
    "in_progress": {"completed", "waiting_parts", "delivered"},
    "waiting_parts": {"in_progress", "completed", "delivered"},
    "completed": {"delivered"},
    "delivered": set(),
}


def can_transition(current: str, new: str) -> bool:
    return new in ALLOWED_TRANSITIONS.get(current, set())


def validate_transition(current: str, new: str) -> None:
    if current != new and not can_transition(current, new):
        raise ValueError("Transicion de estado no permitida.")
