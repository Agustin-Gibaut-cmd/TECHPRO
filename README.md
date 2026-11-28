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

### Frontend

```bash
cd client
npm install
npm start
```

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