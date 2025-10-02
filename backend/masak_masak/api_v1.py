# Local Module
import logging

from django.db.models import Prefetch
from typing import List

from django.shortcuts import get_object_or_404

from .schemas import BahanFilterSchema, BahanSchema, ResepiFilterSchema, ResepiSchema
from .models import Bahan, Resepi, SukatanBahanResepi

# Third party module
from ninja import NinjaAPI, Query
from ninja.pagination import paginate, PageNumberPagination
from ninja_apikey.security import APIKeyAuth

logger = logging.getLogger(__name__)

api = NinjaAPI(auth=APIKeyAuth(), docs=None)


@api.get("/bahan-bahan", response=List[BahanSchema])
def list_bahan(request, filters: BahanFilterSchema = Query(...)):
    # Filter based on the provided 'name' in the query parameter
    bahan_qs = Bahan.objects.all().order_by("name")

    if filters.name:
        bahan_qs = bahan_qs.filter(name__icontains=filters.name)

    return bahan_qs


@api.get("/senarai-resepi", response=List[ResepiSchema])
@paginate(PageNumberPagination)
def list_resepi(request, filters: ResepiFilterSchema = Query(...)):
    resepi_qs = (
        Resepi.objects.select_related("punca", "masakan")
        .prefetch_related(
            Prefetch(
                "sukatanbahanresepi_set",  # _set to include SukatanBahanResepi model
                queryset=SukatanBahanResepi.objects.select_related(
                    "bahan", "jenis_sukatan"
                ),
            ),
            "langkah_set",  # Prefetch langkah_set to include Langkah data
        )
        .distinct()
    )

    # Apply filter
    logger.debug(f"Filtering by bahan - {filters.bahan}")
    resepi_qs = filters.filter(resepi_qs)

    logger.debug(f"LIST RESEPI - {resepi_qs}")

    return resepi_qs


@api.get("/resepi/{resepi_id}", response=ResepiSchema)
def get_resepi(request, resepi_id: int):
    resepi = get_object_or_404(Resepi, id=resepi_id)
    return resepi
