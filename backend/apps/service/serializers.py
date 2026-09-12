from rest_framework import serializers
from .models import Category, ServiceProvider


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class ServiceProviderSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = ServiceProvider
        fields = [
            'id',
            'name',
            'category',
            'category_name',
            'phone',
            'whatsapp_number',
            'area',
            'description',
            'created_by',
            'created_at',
        ]
        read_only_fields = ['id', 'created_by', 'created_at']

    def create(self, validated_data):
        if not validated_data.get('whatsapp_number'):
            validated_data['whatsapp_number'] = validated_data.get('phone', '')
        return super().create(validated_data)
