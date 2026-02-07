# from django.db import models
# from django.contrib.auth.models import User
# from myapp.models import Concert   # 👈 use myapp Concert

# class Booking(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     concert = models.ForeignKey(Concert, on_delete=models.CASCADE)
#     tickets = models.IntegerField()
#     booked_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.user.username} - {self.concert.concert_name}"


from django.db import models
from django.contrib.auth.models import User
from myapp.models import Concert

class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    concert = models.ForeignKey(Concert, on_delete=models.CASCADE)
    tickets = models.IntegerField()
    booked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "concert")  # stop duplicate booking

    def __str__(self):
        return f"{self.user.username} - {self.concert.concert_name}"
