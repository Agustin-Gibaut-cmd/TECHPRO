"""Pruebas de integración para autenticación, cookies JWT y seguridad."""

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken

from accounts.throttling import LoginRateThrottle

User = get_user_model()

class AuthenticationSecurityTests(APITestCase):
    def _post_with_csrf(self, url, data):
        csrf_response = self.client.get(self.csrf_url)
        self.assertEqual(csrf_response["Cache-Control"], "no-store")
        return self.client.post(
            url,
            data,
            format="json",
            HTTP_X_CSRFTOKEN=csrf_response.data["csrfToken"],
        )

    def _register_and_get_cookies(self):
        response = self._post_with_csrf(self.register_url, self.credentials)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        return response

    def setUp(self):
        cache.clear()
        self.csrf_url = reverse("csrf-token")
        self.register_url = reverse("register")
        self.login_url = reverse("login")
        self.refresh_url = reverse("token-refresh")
        self.logout_url = reverse("logout")
        self.me_url = reverse("current-user")
        self.credentials = {
            "name": "Ana Perez",
            "email": "ana@example.com",
            "password": "TallerSeguro!2026",
        }


    def test_login_rate_limits_repeated_failed_attempts(self):
        # Arrange
        self.client.defaults["REMOTE_ADDR"] = "198.51.100.42"
        failed_payload = {
            "email": "nobody@example.com",
            "password": "TallerSeguro!2026",
        }

        # Act
        responses = [
            self._post_with_csrf(self.login_url, failed_payload) for _ in range(6)
        ]

        # Assert
        for response in responses[:5]:
            self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(responses[-1].status_code, status.HTTP_429_TOO_MANY_REQUESTS)

    def test_login_rate_throttle_resolves_configured_rate(self):
        # Act
        rate = LoginRateThrottle().get_rate()

        # Assert
        self.assertIsNotNone(rate)
        self.assertIn("/minute", rate)

    def test_current_user_requires_authentication(self):
        # Act
        response = self.client.get(self.me_url)

        # Assert
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_current_user_resolves_from_http_only_access_cookie(self):
        # Arrange
        registration = self._register_and_get_cookies()
        self.client.cookies["access_token"] = registration.cookies["access_token"].value

        # Act
        response = self.client.get(self.me_url)

        # Assert
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response.data,
            {"name": self.credentials["name"], "email": self.credentials["email"]},
        )
        self.assertEqual(response["Cache-Control"], "no-store")

    def test_tampered_access_token_cookie_is_rejected(self):
        # Arrange
        self.client.cookies["access_token"] = "token.falso.y.manipulado"

        # Act
        response = self.client.get(self.me_url)

        # Assert
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_refresh_requires_refresh_cookie(self):
        # Act
        response = self._post_with_csrf(self.refresh_url, {})

        # Assert
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertNotIn("access", response.data)
        self.assertNotIn("refresh", response.data)

    def test_refresh_rotates_jwt_cookies_without_exposing_tokens(self):
        # Arrange
        self._register_and_get_cookies()

        # Act
        response = self._post_with_csrf(self.refresh_url, {})

        # Assert
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertNotIn("access", response.data or {})
        self.assertNotIn("refresh", response.data or {})
        self.assertTrue(response.cookies["access_token"]["httponly"])
        self.assertTrue(response.cookies["refresh_token"]["httponly"])

    def test_refresh_token_reuse_is_rejected_after_rotation(self):
        # Arrange
        registration = self._register_and_get_cookies()
        initial_refresh = registration.cookies["refresh_token"].value

        # Act
        rotated = self._post_with_csrf(self.refresh_url, {})
        self.client.cookies["refresh_token"] = initial_refresh
        reused = self._post_with_csrf(self.refresh_url, {})

        # Assert
        self.assertEqual(rotated.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(reused.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_logout_revokes_refresh_token_and_expires_cookies(self):
        # Arrange
        registration = self._register_and_get_cookies()
        refresh_token = registration.cookies["refresh_token"].value
        self.client.cookies.pop("access_token", None)

        # Act
        response = self._post_with_csrf(self.logout_url, {})

        # Assert
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(response.cookies["access_token"]["max-age"], 0)
        self.assertEqual(response.cookies["refresh_token"]["max-age"], 0)
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertTrue(
            BlacklistedToken.objects.filter(token__token=refresh_token).exists()
        )

    def test_logout_without_cookies_returns_204(self):
        # Act
        response = self._post_with_csrf(self.logout_url, {})

        # Assert
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_login_rejects_requests_without_csrf_token(self):
        # Arrange
        self.client = APIClient(enforce_csrf_checks=True)
        self.client.get(self.csrf_url)
        payload = {
            "email": self.credentials["email"],
            "password": self.credentials["password"],
        }

        # Act
        response = self.client.post(self.login_url, payload, format="json")

        # Assert
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
