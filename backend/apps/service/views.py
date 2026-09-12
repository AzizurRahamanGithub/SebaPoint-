from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status
from django.shortcuts import get_object_or_404

from apps.core.response import success_response, failure_response
from .models import Category, ServiceProvider
from .serializers import CategorySerializer, ServiceProviderSerializer


class CategoryListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return success_response("Categories retrieved successfully", serializer.data)


class ProviderListCreateView(APIView):
    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAuthenticated()]
        return [AllowAny()]

    def get(self, request):
        providers = ServiceProvider.objects.select_related('category', 'created_by')

        category = request.query_params.get('category')
        area = request.query_params.get('area')
        search = request.query_params.get('search')
        mine = request.query_params.get('mine')

        if category:
            if str(category).isdigit():
                providers = providers.filter(category_id=category)
            else:
                providers = providers.filter(category__name__icontains=category)

        if area:
            providers = providers.filter(area__icontains=area)

        if search:
            providers = providers.filter(name__icontains=search)

        if mine == '1' and request.user.is_authenticated:
            providers = providers.filter(created_by=request.user)

        serializer = ServiceProviderSerializer(providers, many=True)
        return success_response("Providers retrieved successfully", serializer.data)

    def post(self, request):
        serializer = ServiceProviderSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(created_by=request.user)
            return success_response(
                "Provider created successfully",
                serializer.data,
                status=status.HTTP_201_CREATED,
            )
        return failure_response("Provider creation failed", serializer.errors)


class ProviderDetailView(APIView):
    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_provider(self, pk):
        return get_object_or_404(
            ServiceProvider.objects.select_related('category', 'created_by'),
            pk=pk,
        )

    def can_edit(self, request, provider):
        if request.user.is_staff or request.user.is_superuser:
            return True
        return provider.created_by_id == request.user.id

    def get(self, request, pk):
        provider = self.get_provider(pk)
        serializer = ServiceProviderSerializer(provider)
        return success_response("Provider retrieved successfully", serializer.data)

    def put(self, request, pk):
        provider = self.get_provider(pk)
        if not self.can_edit(request, provider):
            return failure_response(
                "You can only edit your own listing",
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = ServiceProviderSerializer(provider, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return success_response("Provider updated successfully", serializer.data)
        return failure_response("Provider update failed", serializer.errors)

    def delete(self, request, pk):
        provider = self.get_provider(pk)
        if not self.can_edit(request, provider):
            return failure_response(
                "You can only delete your own listing",
                status=status.HTTP_403_FORBIDDEN,
            )

        provider.delete()
        return success_response("Provider deleted successfully", data={})
