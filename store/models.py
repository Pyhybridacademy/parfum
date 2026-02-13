from django.db import models
import uuid
import random
import string

def generate_tracking_code():
    """Generate unique tracking code like PRF-7X9K2"""
    prefix = 'PRF'
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    return f"{prefix}-{suffix}"

class Brand(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    logo = models.ImageField(upload_to='brands/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        ordering = ['name']

class Collection(models.Model):
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name='collections')
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='collections/', blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.brand.name} - {self.name}"
    
    class Meta:
        ordering = ['brand', 'name']

class Perfume(models.Model):
    collection = models.ForeignKey(Collection, on_delete=models.CASCADE, related_name='perfumes')
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    size_ml = models.IntegerField(help_text="Size in milliliters")
    concentration = models.CharField(max_length=50, choices=[
        ('EDP', 'Eau de Parfum'),
        ('EDT', 'Eau de Toilette'),
        ('EDC', 'Eau de Cologne'),
        ('PARFUM', 'Parfum'),
    ])
    gender = models.CharField(max_length=20, choices=[
        ('MEN', 'Men'),
        ('WOMEN', 'Women'),
        ('UNISEX', 'Unisex'),
    ], default='UNISEX')
    image = models.ImageField(upload_to='perfumes/', blank=True, null=True)
    stock = models.IntegerField(default=0)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.name} ({self.size_ml}ml)"
    
    class Meta:
        ordering = ['collection', 'name']

class PaymentAccount(models.Model):
    """Bank account details for manual payment"""
    bank_name = models.CharField(max_length=100)
    account_name = models.CharField(max_length=200)
    account_number = models.CharField(max_length=50)
    swift_code = models.CharField(max_length=20, blank=True)
    iban = models.CharField(max_length=34, blank=True)
    qr_code = models.ImageField(upload_to='payment_qr/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.bank_name} - {self.account_name}"

class Order(models.Model):
    """Customer order without authentication"""
    tracking_code = models.CharField(max_length=50, unique=True, default=generate_tracking_code, editable=False)
    
    # Customer details
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    
    # Delivery address
    address_line1 = models.CharField(max_length=200)
    address_line2 = models.CharField(max_length=200, blank=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    postal_code = models.CharField(max_length=20)
    
    # Order details
    perfume = models.ForeignKey(Perfume, on_delete=models.PROTECT)
    quantity = models.IntegerField(default=1)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Payment details
    payment_receipt = models.ImageField(upload_to='receipts/')
    payment_account = models.ForeignKey(PaymentAccount, on_delete=models.SET_NULL, null=True)
    payment_note = models.TextField(blank=True, help_text="Additional payment info from customer")
    payment_status = models.CharField(max_length=20, choices=[
        ('PENDING', 'Pending Verification'),
        ('VERIFIED', 'Payment Verified'),
        ('FAILED', 'Payment Failed'),
    ], default='PENDING')
    
    # Order status
    order_status = models.CharField(max_length=20, choices=[
        ('PROCESSING', 'Processing'),
        ('PACKED', 'Packed'),
        ('SHIPPED', 'Shipped'),
        ('DELIVERED', 'Delivered'),
        ('CANCELLED', 'Cancelled'),
    ], default='PROCESSING')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Order {self.tracking_code} - {self.full_name}"
    
    def save(self, *args, **kwargs):
        if not self.tracking_code:
            self.tracking_code = generate_tracking_code()
        super().save(*args, **kwargs)
    
    class Meta:
        ordering = ['-created_at']