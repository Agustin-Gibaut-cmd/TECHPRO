"""Modelo de auditoría para cambios de dominio."""

from django.conf import settings
from django.db import models


class AuditLog(models.Model):
    """Registro de cambios relevantes del sistema."""

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="audit_logs",
    )
    action = models.CharField(max_length=80)
    entity = models.CharField(max_length=80)
    entity_id = models.CharField(max_length=80, blank=True)
    previous_state = models.CharField(max_length=80, blank=True)
    new_state = models.CharField(max_length=80, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at", "-id")
