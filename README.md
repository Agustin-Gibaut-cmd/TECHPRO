# TECHPRO

## Levantar el proyecto

### Backend

```bash
cd server
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py runserver
```

### Generar claves JWT y secretos

Las claves deben ser distintas y tener alta entropia.

En PowerShell:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Ejecuta el comando dos veces y asigna los valores a:

- DJANGO_SECRET_KEY
- JWT_SIGNING_KEY

Tambien completa en .env:

- DB_NAME
- DB_USER
- DB_PASSWORD
- DB_HOST
- DB_PORT
- DJANGO_ALLOWED_HOSTS
- CORS_ALLOWED_ORIGINS
- CSRF_TRUSTED_ORIGINS

### Frontend

```bash
cd client
npm install
npm start
```

### Docker

```bash
docker compose up --build
```

Esto levanta PostgreSQL y el backend. El frontend se levanta por separado con npm.

### Pruebas

Backend:

```bash
cd server
python manage.py test
```

Frontend:

```bash
cd client
npm test
```