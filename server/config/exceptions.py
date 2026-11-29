"""Manejador global de excepciones para DRF."""

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    if isinstance(exc, ValueError):
        return Response(
            {"code": 409, "message": str(exc), "details": {}, "detail": str(exc)},
            status=status.HTTP_409_CONFLICT,
        )

    response = exception_handler(exc, context)
    if response is None:
        return None

    code = response.status_code
    details = response.data if isinstance(response.data, dict) else {}
    message = details.get("detail", "Error de validacion.")
    if isinstance(message, list):
        message = message[0] if message else "Error de validacion."

    payload = dict(details)
    payload.setdefault("code", code)
    payload.setdefault("message", str(message))
    payload.setdefault("details", details)
    payload.setdefault("detail", message)
    response.data = payload
    return response
