from django.urls import path
from .views import CategoryListView, ProviderListCreateView, ProviderDetailView

urlpatterns = [
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('providers/', ProviderListCreateView.as_view(), name='provider-list-create'),
    path('providers/<int:pk>/', ProviderDetailView.as_view(), name='provider-detail'),
]
