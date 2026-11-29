"""Pruebas unitarias y de integración para configuración, entorno y middleware."""

import secrets
from unittest.mock import patch

from django.core.exceptions import ImproperlyConfigured
from django.http import HttpRequest, HttpResponse
from django.test import TestCase as SimpleTestCase
from rest_framework import status
from rest_framework.test import APIClient

from config.env import (
    env_bool,
    env_int,
    env_list,
    env_str,
    load_secret_keys,
    validate_production_settings,
)
from config.middleware import ApiNoStoreMiddleware


class HealthCheckApiTests(SimpleTestCase):
    """Verifica la disponibilidad del endpoint público de salud."""

    def test_health_check_returns_ok_status(self):
        # Arrange
        client = APIClient()

        # Act
        response = client.get("/api/health/")

        # Assert
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, {"status": "ok", "database": "ok"})
        self.assertIn("no-store", response.get("Cache-Control", ""))


class SecurityHeadersTests(SimpleTestCase):
    def test_security_headers_are_enabled(self):
        from django.conf import settings
        self.assertTrue(settings.SECURE_CONTENT_TYPE_NOSNIFF)
        self.assertEqual(settings.X_FRAME_OPTIONS, "DENY")
        self.assertEqual(settings.SECURE_REFERRER_POLICY, "same-origin")
        self.assertGreater(settings.DATA_UPLOAD_MAX_MEMORY_SIZE, 0)


class ApiNoStoreMiddlewareTests(SimpleTestCase):
    """Verifica que ApiNoStoreMiddleware aplique no-store solo en rutas de API."""

    def test_middleware_patches_cache_control_on_api_routes(self):
        # Arrange
        middleware = ApiNoStoreMiddleware(lambda _req: HttpResponse("ok"))
        request = HttpRequest()
        request.path = "/api/repairs/"

        # Act
        response = middleware(request)

        # Assert
        self.assertIn("no-store", response.get("Cache-Control", ""))

    def test_middleware_preserves_cache_control_on_non_api_routes(self):
        # Arrange
        middleware = ApiNoStoreMiddleware(lambda _req: HttpResponse("ok"))
        request = HttpRequest()
        request.path = "/static/styles.css"

        # Act
        response = middleware(request)

        # Assert
        self.assertNotIn("no-store", response.get("Cache-Control", ""))


