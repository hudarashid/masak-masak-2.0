import hashlib
import logging
from django.db import models
from django.forms import ValidationError
from django_jsonform.models.fields import JSONField
from django.utils.translation import gettext_lazy as _


logger = logging.getLogger(__name__)

class Bahan(models.Model):
    name = models.CharField(max_length=100)
    hash_value = models.CharField(
        max_length=64,
        db_index=True,
        blank=True,
    )
    description = models.TextField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    def generate_name_hash(self):
        # Create a consistent hash using SHA-256
        normalized_name = self.name.lower().strip()
        return hashlib.sha256(normalized_name.encode("utf-8")).hexdigest()

    def save(self, *args, **kwargs):
        self.hash_value = self.generate_name_hash()
        self.full_clean()
        super().save(*args, **kwargs)

    def clean(self):
        super().clean()
        if self.name:
            # Check for duplicates using the hash
            existing_bahan = Bahan.objects.filter(
                hash_value=self.generate_name_hash()
            ).exclude(pk=self.pk)

            if existing_bahan.exists():
                raise ValidationError(
                    {"name": _(f'A bahan with name "{self.name}" already exists.')}
                )


class Punca(models.Model):
    name = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Masakan(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class JenisDiet(models.TextChoices):
    VEGETARIAN = "Vegetarian", _("Vegetarian")
    VEGAN = "Vegan", _("Vegan")
    BIASA = "Biasa", _("Biasa")


class JenisHidangan(models.TextChoices):
    LAUK = "Lauk", _("Lauk")
    KUIH_MUIH = "Kuih-Muih", _("Kuih-Muih")
    HIDANGAN_UTAMA = "Hidangan Utama", _("Hidangan Utama")


class Resepi(models.Model):
    name = models.CharField(max_length=100)
    punca = models.ForeignKey(Punca, on_delete=models.CASCADE, blank=True, null=True)
    punca_url = models.URLField(blank=True, null=True)
    masakan = models.ForeignKey(
        Masakan, on_delete=models.CASCADE, blank=True, null=True
    )
    jenis_diet = models.CharField(
        max_length=10,
        choices=JenisDiet,
        default=JenisDiet.BIASA,
    )
    jenis_hidangan = models.CharField(
        max_length=100,
        choices=JenisHidangan,
        default=JenisHidangan.HIDANGAN_UTAMA,
    )
    saiz_hidangan = models.IntegerField(blank=True, null=True)
    bahan = models.ManyToManyField(Bahan, through="SukatanBahanResepi")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class JenisSukatan(models.Model):
    name = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class SukatanBahanResepi(models.Model):
    resepi = models.ForeignKey(Resepi, on_delete=models.CASCADE, blank=True, null=True)
    bahan = models.ForeignKey(Bahan, on_delete=models.CASCADE, blank=True, null=True)
    jenis_sukatan = models.ForeignKey(
        JenisSukatan, on_delete=models.CASCADE, blank=True, null=True
    )
    sukatan = models.DecimalField(
        decimal_places=2, max_digits=10, blank=True, null=True
    )
    optional = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Bahan sukatan {self.bahan} for {self.resepi}"

    @staticmethod
    def get_list_bahan_for_resipe(resipe_id: int) -> list:
        """
        Return list of the related bahan, jenis_sukatan, and sukatan for a particular receipe.
        """
        bahan_bahan = SukatanBahanResepi.objects.filter(resepi_id=resipe_id).values(
            "bahan__name",
            "jenis_sukatan__name",
            "sukatan",
        )
        return bahan_bahan


class Langkah(models.Model):
    ITEMS_SCHEMA = {
        "type": "list",
        "items": {
            "type": "string",
        },
        "minItems": 1,
    }

    resepi = models.ForeignKey(Resepi, on_delete=models.CASCADE)
    title = models.CharField(max_length=256, blank=True, null=True)
    description = JSONField(schema=ITEMS_SCHEMA)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Langkah for resepi {self.resepi}"

    @staticmethod
    def get_langkah_for_resepi(resipe_id: int) -> list:
        """
        Get all the langkah-langkah for the particular resipe
        """
        langkah_langkah = Langkah.objects.get(resepi=resipe_id).description

        return langkah_langkah
