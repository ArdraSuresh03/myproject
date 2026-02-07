# from rest_framework import serializers
# from myapp.models import Concert   # 👈 IMPORT FROM myapp
# from .models import Booking


# class ConcertSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Concert
#         fields = "__all__"


# class BookingSerializer(serializers.ModelSerializer):
#     concert_name = serializers.CharField(
#         source="concert.concert_name",
#         read_only=True
#     )

#     class Meta:
#         model = Booking
#         fields = ["id", "concert_name", "tickets", "booked_at"]



from rest_framework import serializers
from myapp.models import Concert
from .models import Booking

class ConcertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Concert
        fields = "__all__"


class BookingSerializer(serializers.ModelSerializer):
    concert_name = serializers.CharField(source="concert.concert_name", read_only=True)
    venue = serializers.CharField(source="concert.venue", read_only=True)
    date_time = serializers.DateTimeField(source="concert.date_time", read_only=True)

    class Meta:
        model = Booking
        fields = [
            "id",
            "concert_name",
            "venue",
            "date_time",
            "tickets",
            "booked_at",
        ]
