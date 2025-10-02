from django.contrib import admin


from .models import (
    Bahan,
    Punca,
    Masakan,
    Resepi,
    JenisSukatan,
    SukatanBahanResepi,
    Langkah,
)


@admin.register(Bahan)
class BahanAdmin(admin.ModelAdmin):
    model = Bahan

    list_display = [
        "name",
        "created_at",
        "updated_at",
    ]
    readonly_fields = [
        "hash_value",
    ]
    ordering = [
        "name",
    ]


@admin.register(Punca)
class PuncaAdmin(admin.ModelAdmin):
    model = Punca

    list_display = [
        "name",
        "created_at",
        "updated_at",
    ]


@admin.register(Masakan)
class MasakanAdmin(admin.ModelAdmin):
    model = Masakan

    list_display = [
        "name",
        "description",
        "created_at",
        "updated_at",
    ]


class SukatanBahanResepiAdmin(admin.TabularInline):
    model = SukatanBahanResepi


class LangkahAdmin(admin.StackedInline):
    model = Langkah
    extra = 0


@admin.register(Resepi)
class ResepiAdmin(admin.ModelAdmin):
    list_display = [
        "name",
        "masakan",
        "punca",
        "jenis_hidangan",
        "saiz_hidangan",
        "jenis_diet",
        "created_at",
        "updated_at",
    ]

    inlines = [
        SukatanBahanResepiAdmin,
        LangkahAdmin,
    ]


@admin.register(JenisSukatan)
class JenisSukatanAdmin(admin.ModelAdmin):
    model = JenisSukatan

    list_display = [
        "name",
        "created_at",
        "updated_at",
    ]
    ordering = [
        "name",
    ]
