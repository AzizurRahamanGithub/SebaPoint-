from django.contrib import admin
from unfold.admin import ModelAdmin
from .models import Category, ServiceProvider


@admin.register(Category)
class CategoryAdmin(ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)
    ordering = ('name',)


@admin.register(ServiceProvider)
class ServiceProviderAdmin(ModelAdmin):
    list_display = ('name', 'category', 'phone', 'area', 'created_by', 'created_at')
    list_filter = ('category', 'area')
    search_fields = ('name', 'phone', 'whatsapp_number', 'area', 'description')
    autocomplete_fields = ('category', 'created_by')
    readonly_fields = ('created_at',)
    list_per_page = 25
    ordering = ('-created_at',)
