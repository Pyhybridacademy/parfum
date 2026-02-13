from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.shortcuts import render
from django.conf import settings
from .models import Brand, Collection, Perfume, PaymentAccount, Order
from .serializers import *

def index(request):
    """Single Django template that serves React"""
    return render(request, 'store/index.html')

# API Views
class BrandViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API for browsing brands"""
    queryset = Brand.objects.all()
    serializer_class = BrandSerializer

class CollectionViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API for browsing collections"""
    queryset = Collection.objects.all()
    serializer_class = CollectionSerializer
    
    @action(detail=True, methods=['get'])
    def perfumes(self, request, pk=None):
        """Get all perfumes in this collection"""
        collection = self.get_object()
        perfumes = Perfume.objects.filter(collection=collection, is_available=True)
        serializer = PerfumeSerializer(perfumes, many=True)
        return Response(serializer.data)

class PerfumeViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API for browsing perfumes"""
    queryset = Perfume.objects.filter(is_available=True, stock__gt=0)
    serializer_class = PerfumeSerializer
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured perfumes"""
        perfumes = self.queryset.filter(collection__is_featured=True)[:8]
        serializer = self.get_serializer(perfumes, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def by_brand(self, request):
        """Get perfumes by brand"""
        brand_id = request.query_params.get('brand_id')
        if brand_id:
            perfumes = self.queryset.filter(collection__brand_id=brand_id)
            serializer = self.get_serializer(perfumes, many=True)
            return Response(serializer.data)
        return Response({'error': 'brand_id required'}, status=400)

class PaymentAccountViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API for getting payment details"""
    queryset = PaymentAccount.objects.filter(is_active=True)
    serializer_class = PaymentAccountSerializer

class OrderViewSet(viewsets.GenericViewSet, generics.CreateAPIView, generics.RetrieveAPIView):
    """Order creation and tracking"""
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    parser_classes = [MultiPartParser, FormParser]
    
    def create(self, request, *args, **kwargs):
        """Create new order with payment receipt upload"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Calculate total amount
        perfume = serializer.validated_data['perfume']
        quantity = serializer.validated_data['quantity']
        total = perfume.price * quantity
        serializer.validated_data['total_amount'] = total
        
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        
        return Response(
            serializer.data, 
            status=status.HTTP_201_CREATED, 
            headers=headers
        )
    
    @action(detail=False, methods=['get'])
    def track(self, request):
        """Public tracking endpoint"""
        tracking_code = request.query_params.get('code')
        if not tracking_code:
            return Response({'error': 'Tracking code required'}, status=400)
        
        try:
            order = Order.objects.get(tracking_code=tracking_code)
            serializer = OrderTrackingSerializer(order)
            return Response(serializer.data)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=404)