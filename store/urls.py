from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'brands', views.BrandViewSet, basename='brand')
router.register(r'collections', views.CollectionViewSet, basename='collection')
router.register(r'perfumes', views.PerfumeViewSet, basename='perfume')
router.register(r'payment-accounts', views.PaymentAccountViewSet, basename='paymentaccount')
router.register(r'orders', views.OrderViewSet, basename='order')

urlpatterns = [
    # API endpoints
    path('api/', include(router.urls)),
    
    # React app served here
    path('', views.index, name='home'),
    path('track/<str:code>/', views.index, name='tracking'),  # Deep linking
]