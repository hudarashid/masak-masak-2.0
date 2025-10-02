# Local Module
from typing import List, Optional


from .models import Bahan, Langkah, SukatanBahanResepi

# Third party module
from ninja import Field, ModelSchema, Schema, FilterSchema


class BahanSchema(ModelSchema):
    class Meta:
        model = Bahan
        fields = ["name"]


class BahanFilterSchema(FilterSchema):
    name: Optional[str] = Field(None, q="name__icontains")


class PuncaSchema(Schema):
    name: str


class MasakanSchema(Schema):
    name: str


class JenisSukatanSchema(Schema):
    name: str


class SukatanBahanResepiSchema(ModelSchema):
    bahan: str  # Custom field for bahan name instead of ID
    jenis_sukatan: Optional[str]  # Custom field for jenis_sukatan name

    class Meta:
        model = SukatanBahanResepi
        fields = ["sukatan", "optional"]

    @staticmethod
    def resolve_bahan(obj: SukatanBahanResepi):
        return obj.bahan.name  # Fetch the name of bahan instead of ID

    @staticmethod
    def resolve_jenis_sukatan(obj: SukatanBahanResepi):
        return obj.jenis_sukatan.name if obj.jenis_sukatan else None


class LangkahSchema(ModelSchema):
    class Meta:
        model = Langkah
        fields = ["title", "description"]


class ResepiSchema(Schema):
    id: int
    name: str
    punca: Optional[PuncaSchema] = None
    punca_url: Optional[str] = None
    masakan: Optional[MasakanSchema] = None
    jenis_diet: str
    jenis_hidangan: str
    saiz_hidangan: Optional[int]
    sukatan_bahan_resepi: List[SukatanBahanResepiSchema] = Field(
        ..., alias="sukatanbahanresepi_set"
    )  # should be the same as Prefetch related model field name
    langkah_langkah: List[LangkahSchema] = Field(..., alias="langkah_set")


class ResepiFilterSchema(FilterSchema):
    name: Optional[str] = Field(None, q="name__icontains")
    jenis_hidangan: Optional[str] = Field(None, q="jenis_hidangan__icontains")
    bahan: Optional[List[str]] = Field(
        None, q="bahan__name__in"
    )  # Accept a list of bahan names (case sensitive and OR statetment)
