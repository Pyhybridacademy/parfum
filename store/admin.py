from django.contrib import admin
from django.utils.html import format_html
from .models import Brand, Collection, Perfume, PaymentAccount, Order

@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']
    prepopulated_fields = {'name': ('name',)}

@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'is_featured', 'created_at']
    list_filter = ['brand', 'is_featured']
    search_fields = ['name', 'brand__name']

@admin.register(Perfume)
class PerfumeAdmin(admin.ModelAdmin):
    list_display = ['name', 'collection', 'price', 'size_ml', 'stock', 'is_available']
    list_filter = ['collection__brand', 'concentration', 'gender', 'is_available']
    search_fields = ['name', 'collection__name']
    list_editable = ['stock', 'is_available']

@admin.register(PaymentAccount)
class PaymentAccountAdmin(admin.ModelAdmin):
    list_display = ['bank_name', 'account_name', 'account_number', 'is_active', 'updated_at']
    list_editable = ['is_active']

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['tracking_code', 'full_name', 'perfume', 'quantity', 'total_amount', 'payment_status', 'order_status', 'created_at']
    list_filter = ['payment_status', 'order_status', 'country']
    search_fields = ['tracking_code', 'full_name', 'email']
    readonly_fields = ['tracking_code', 'created_at', 'updated_at']
    list_editable = ['payment_status', 'order_status']
    
    fieldsets = (
        ('Order Information', {
            'fields': ('tracking_code', 'full_name', 'email', 'phone')
        }),
        ('Shipping Address', {
            'fields': ('address_line1', 'address_line2', 'city', 'state', 'country', 'postal_code')
        }),
        ('Product Details', {
            'fields': ('perfume', 'quantity', 'total_amount')
        }),
        ('Payment Details', {
            'fields': ('payment_receipt', 'payment_account', 'payment_note', 'payment_status')
        }),
        ('Order Status', {
            'fields': ('order_status', 'created_at', 'updated_at')
        }),
    )
    
    def payment_receipt_tag(self, obj):
        if obj.payment_receipt:
            return format_html('<img src="{}" width="100" height="100" />', obj.payment_receipt.url)
        return "No receipt"
    payment_receipt_tag.short_description = 'Receipt'