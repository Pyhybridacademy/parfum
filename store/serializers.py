from rest_framework import serializers
from .models import Brand, Collection, Perfume, PaymentAccount, Order

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ['id', 'name', 'description', 'logo', 'created_at']

class CollectionSerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source='brand.name', read_only=True)
    
    class Meta:
        model = Collection
        fields = ['id', 'brand', 'brand_name', 'name', 'description', 'image', 'is_featured']

class PerfumeSerializer(serializers.ModelSerializer):
    collection_name = serializers.CharField(source='collection.name', read_only=True)
    brand_name = serializers.CharField(source='collection.brand.name', read_only=True)
    
    class Meta:
        model = Perfume
        fields = [
            'id', 'collection', 'collection_name', 'brand_name',
            'name', 'description', 'price', 'size_ml', 
            'concentration', 'gender', 'image', 'stock', 'is_available'
        ]

class PaymentAccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentAccount
        fields = ['id', 'bank_name', 'account_name', 'account_number', 'swift_code', 'iban', 'qr_code']

class OrderSerializer(serializers.ModelSerializer):
    perfume_details = PerfumeSerializer(source='perfume', read_only=True)
    payment_account_details = PaymentAccountSerializer(source='payment_account', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'tracking_code', 'full_name', 'email', 'phone',
            'address_line1', 'address_line2', 'city', 'state', 'country', 'postal_code',
            'perfume', 'perfume_details', 'quantity', 'total_amount',
            'payment_receipt', 'payment_account', 'payment_account_details', 'payment_note',
            'payment_status', 'order_status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['tracking_code', 'total_amount', 'payment_status', 'order_status', 'created_at', 'updated_at']  # ← Add 'total_amount' here

# Updated OrderTrackingSerializer for your serializers.py

class OrderTrackingSerializer(serializers.ModelSerializer):
    """Enhanced serializer for public tracking with full details"""
    perfume_name = serializers.CharField(source='perfume.name', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            # Tracking & Status
            'tracking_code', 
            'order_status',
            
            # Customer Info
            'full_name',
            
            # Product Info
            'perfume_name', 
            'quantity', 
            'total_amount',
            
            # Shipping Address
            'address_line1',
            'address_line2', 
            'city', 
            'state', 
            'country', 
            'postal_code',
            
            # Timestamps
            'created_at', 
            'updated_at'
        ]