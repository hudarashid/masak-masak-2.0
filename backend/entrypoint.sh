#!/bin/sh
set -e

python manage.py shell -c "print('Hello MASAK-MASAK!!')"

# Run migrations
python manage.py migrate

# Import fixtures
python manage.py loaddata bahan jenis_sukatan punca masakan resepi langkah sukatan_bahan_resepi


# Create superuser if it doesn't exist
# python manage.py shell -c "
# import os
# from django.contrib.auth import get_user_model
# User = get_user_model()
# username = os.environ.get('DJANGO_SUPERUSER_USERNAME')
# email = os.environ.get('DJANGO_SUPERUSER_EMAIL')
# password = os.environ.get('DJANGO_SUPERUSER_PASSWORD')
# if username and email and password:
#     if not User.objects.filter(username=username).exists():
#         User.objects.create_superuser(username, email, password)
# "
python manage.py create_admin

# Start Uvicorn
exec uvicorn config.asgi:application --host 0.0.0.0 --port 8000 --workers 4