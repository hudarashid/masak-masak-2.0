# Run docker-compose.yml at the root folder (running fullstack application)

To run this, make sure you have the following:

1. `.env` file at the root folder with the correct variables. Copy env.template as reference. Important is the variables starting with `COMPOSE...`

Run the following command

```
docker compose up -d
```

If you want to savely remove and create a new one, run the following command. DO NOTE this will remove the volume files. If you want to keep it, do not pass in the `-v`

```
docker compose down --remove-orphans -v
```

Rebuild the image after code changes

```
docker compose build --no-cache masakmasakapp
docker compose up -d
```

# Login to django admin

1. Login on this URL and use login details set on the DJANGO_SUPERUSER_USERNAME and DJANGO_SUPERUSER_PASSWORD

- http://127.0.0.1:8000/masak-masak-replace-me-or-make-it-empty
- Follow this [tutorial](https://www.freecodecamp.org/news/how-to-change-the-password-of-a-superuser-in-django/) if you would like to change username or password

# Create API key for FE to access the backend service

- In django admin, go to `API KEYS` and ADD API KEY on the right side of the page
- Add the `user` and any descriptive `label`.
- Click save and copy paste the keys to the MASAK_MASAK_API_KEY environment variable in `frontend/.env.local` file. Use env.template in the `frontend` folder directory as reference.

# Run update the docker container

```
docker compose build --no-cache masakmasakapp
docker compose up -d
```

Go to FE link: http://localhost:3000/

- Now you have fully functional MASAK-MASAK website!

### Additional reference for Django:

#### 1. Import fixture (has been included when starting the docker-compose)

Navigate to backend docker container. This is to import inital data from the masak_masak/fixtures into the database.

```
python manage.py loaddata <model_name>

python manage.py loaddata bahan jenis_sukatan punca masakan resepi langkah sukatan_bahan_resepi
```

#### 2. Export fixture from database - dump fixtures into json

SSH into the backend docker container (masakmasakapp:latest):

1. Run docker ps
2. Execute docker in bash

```
docker exec -it <container_id> sh

python manage.py dumpdata <app_name>.<model_name> <formatting>
```

Example

```
python manage.py dumpdata masak_masak.sukatanbahanresepi --natural-foreign --natural-primary -e contenttypes -e auth.Permission --indent 2
```
