from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
import os
import logging


logger = logging.getLogger(__name__)

class Command(BaseCommand):
    help = "Create a superuser if it doesn't exist"

    def handle(self, *args, **options):
        logger.debug("Check superuser")
        User = get_user_model()
        username = os.environ.get("DJANGO_SUPERUSER_USERNAME")
        email = os.environ.get("DJANGO_SUPERUSER_EMAIL")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD")

        user_exist = User.objects.filter(email=email).exists()
        
        
        if not user_exist:
            User.objects.create_superuser(username, email, password)
         
            self.stdout.write(self.style.SUCCESS(f"Superuser {username} doesn't exist."))
            self.stdout.write(self.style.SUCCESS(f"Superuser {username} created."))
        else:
            logger.info(f"Superuser {username} already exists.")
            self.stdout.write(self.style.WARNING(f"Superuser {username} already exists."))
