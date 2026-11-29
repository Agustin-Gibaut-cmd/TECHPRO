"""Pruebas unitarias y de integración para configuración, entorno y middleware."""

import secrets
from unittest.mock import patch

from django.core.exceptions import ImproperlyConfigured
from django.http import HttpRequest, HttpResponse
from django.test import SimpleTestCase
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



class EnvParserTests(SimpleTestCase):
    """Verifica el parseo tipado y estricto de variables de entorno."""

    def test_env_str_returns_trimmed_text_or_default(self):
        # Arrange
        environment = {"TEST_VAR": "  hola taller  "}

        # Act
        with patch.dict("os.environ", environment):
            value = env_str("TEST_VAR")
        fallback = env_str("NON_EXISTENT", default="fallback")

        # Assert
        self.assertEqual(value, "hola taller")
        self.assertEqual(fallback, "fallback")

    def test_env_bool_parses_truthy_values(self):
        # Arrange
        values = ("1", "true", "True", "YES", "on")

        # Act
        results = []
        for value in values:
            with patch.dict("os.environ", {"TEST_BOOL": value}):
                results.append(env_bool("TEST_BOOL"))

        # Assert
        self.assertTrue(all(results))

    def test_env_bool_parses_falsy_values(self):
        # Arrange
        values = ("0", "false", "False", "NO", "off")

        # Act
        results = []
        for value in values:
            with patch.dict("os.environ", {"TEST_BOOL": value}):
                results.append(env_bool("TEST_BOOL"))

        # Assert
        self.assertFalse(any(results))

    def test_env_bool_raises_on_invalid_string(self):
        # Arrange
        environment = {"TEST_BOOL": "talvez"}

        # Act
        with patch.dict("os.environ", environment):
            with self.assertRaises(ImproperlyConfigured) as ctx:
                env_bool("TEST_BOOL")

        # Assert
        self.assertIn("booleano", str(ctx.exception))

    def test_env_int_parses_valid_integers(self):
        # Arrange
        environment = {"TEST_INT": "  42  "}

        # Act
        with patch.dict("os.environ", environment):
            value = env_int("TEST_INT", 0)
        fallback = env_int("NON_EXISTENT_INT", 99)

        # Assert
        self.assertEqual(value, 42)
        self.assertEqual(fallback, 99)

    def test_env_int_raises_on_invalid_number(self):
        # Arrange
        environment = {"TEST_INT": "cuarenta_y_dos"}

        # Act
        with patch.dict("os.environ", environment):
            with self.assertRaises(ImproperlyConfigured) as ctx:
                env_int("TEST_INT", 0)

        # Assert
        self.assertIn("entero", str(ctx.exception))

    def test_env_list_splits_and_trims(self):
        # Arrange
        environment = {"TEST_LIST": " a, b , , c "}

        # Act
        with patch.dict("os.environ", environment):
            values = env_list("TEST_LIST")

        # Assert
        self.assertEqual(values, ["a", "b", "c"])


