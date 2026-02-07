# models.py
from django.db import models

class Concert(models.Model):
    concert_name = models.CharField(max_length=200)
    date_time = models.DateTimeField()
    venue = models.CharField(max_length=200)
    ticket_price = models.DecimalField(max_digits=10, decimal_places=2)
    available_tickets = models.IntegerField()
    image = models.ImageField(upload_to='concert_images/', null=True, blank=True)

    def __str__(self):
        return self.concert_name

