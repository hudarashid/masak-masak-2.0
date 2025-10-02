# Settting up DB

We suggest to run the DB via a container. Run the following command

```
docker run \
-e POSTGRES_PASSWORD=masakmasakpassword \
-e POSTGRES_USER=masakmasakuser \
-e POSTGRES_DB=masakmasakdb \
-p 5432:5432 \
--name masak-masak-db \
-d postgres:16.3
```

# Prepare .venv

This project uses `python3.12`.

```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

# migrate data

This should run first time, or if there is any changes to the table

```
python3 manage.py migrate
```

# import fixture

This is to import inital data from the masak_masak/fixtures into the database

```
python manage.py loaddata bahan jenis_sukatan punca masakan resepi langkah sukatan_bahan_resepi
```

# creating a django super user

This should run first time.

```
python3 manage.py createsuperuser
```

# setup dev env and run

Copy the `env.template` file as `.env` and then run the following command to start the project

```
cp env.template .env
python3 manage.py runserver
```

You should be able to locate the django server at

```
localhost:8000/masak-masak-replace-me-or-make-it-empty
```

# building a container image

```
docker build -t masak2-service:latest .
```

# running the container image

```
docker run \
-e DJANGO_SUPERUSER_EMAIL=admin@admin.com \
-e DJANGO_SUPERUSER_PASSWORD=adminpassword \
-p 8000:8000 \
--name masak2-django \
masak2-service:latest
```

# docker compose (app + db)

You migh only need to run the docker compose environment that includes the Django App as well as the DB.
To run this, simply make sure you have the following:

1. `.env` file with the correct variables. Important is the variables starting with `COMPOSE...`

Run the following command

```
docker compose up -d
```

If you want to savely remove and create a new one, run the following command. DO NOTE this will remove the volume files. If you want to keep it, do not pass in the `-v`

```
docker compose down --remove-orphans -v
```

<br><br><br><br><br><br><br><br><br><br><br>

# Old Data

Below are old readme text.

HOW TO RECREATE DB
go to postgres - delete masak_masak_db
create masak_masak_db
run migration

# dumpdata

python manage.py dumpdata <app_name>

# loaddata

python manage.py loaddata bahan jenis_sukatan punca masakan resepi langkah sukatan_bahan_resepi
docker compose up -d

# run project locally with gunicorn

python -m gunicorn config.asgi:application -k uvicorn.workers.UvicornWorker

`postgres/scripts/db-script.sh`
to make sure the `db-script.sh` can be run/execute as a standalone, run the following command in the script directory `chmod +x db-script.sh` - check the file can be execute `ls -l` - if `-rwxr-xr-x` the the file is executable
