from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework import status

from myapp.models import Concert
from .models import Booking
from .serializers import ConcertSerializer, BookingSerializer


# ==================================================
# ================= AUTH APIs ======================
# ==================================================

# -------- SIGNUP --------
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def signup(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response(
            {"error": "Username and password required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {"error": "User already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = User.objects.create_user(username=username, password=password)
    Token.objects.create(user=user)

    return Response(
        {"message": "Signup successful"},
        status=status.HTTP_201_CREATED
    )


# -------- LOGIN --------
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
    user = authenticate(
        username=request.data.get("username"),
        password=request.data.get("password")
    )

    if not user:
        return Response(
            {"error": "Invalid credentials"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    token, _ = Token.objects.get_or_create(user=user)

    return Response({
        "token": token.key,
        "username": user.username,
        "isAdmin": user.is_superuser
    })


# ==================================================
# ================= USER APIs ======================
# ==================================================

# -------- LIST CONCERTS --------
@api_view(["GET"])
@permission_classes([AllowAny])
def list_products(request):
    concerts = Concert.objects.all()
    serializer = ConcertSerializer(concerts, many=True)
    return Response(serializer.data)


# -------- CONCERT DETAILS --------
@api_view(["GET"])
@permission_classes([AllowAny])
def concert_detail(request, pk):
    try:
        concert = Concert.objects.get(id=pk)
    except Concert.DoesNotExist:
        return Response(
            {"error": "Concert not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    return Response(ConcertSerializer(concert).data)


# -------- BOOK CONCERT (USER) --------
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def book_concert(request):
    user = request.user
    concert_id = request.data.get("concert_id")
    quantity = int(request.data.get("quantity", 0))

    if quantity < 1 or quantity > 3:
        return Response(
            {"error": "Minimum 1 and maximum 3 tickets allowed"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        concert = Concert.objects.get(id=concert_id)
    except Concert.DoesNotExist:
        return Response(
            {"error": "Concert not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if Booking.objects.filter(user=user, concert=concert).exists():
        return Response(
            {"error": "You already booked this concert"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if quantity > concert.available_tickets:
        return Response(
            {"error": "Not enough tickets available"},
            status=status.HTTP_400_BAD_REQUEST
        )

    Booking.objects.create(
        user=user,
        concert=concert,
        tickets=quantity
    )

    concert.available_tickets -= quantity
    concert.save()

    return Response(
        {"message": "Booking successful"},
        status=status.HTTP_201_CREATED
    )


# -------- MY BOOKINGS (USER) --------
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_bookings(request):
    bookings = Booking.objects.filter(user=request.user)
    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)


# ==================================================
# ================= ADMIN APIs =====================
# ==================================================

# -------- VIEW ALL BOOKINGS (ADMIN) --------
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_all_bookings(request):
    if not request.user.is_superuser:
        return Response(
            {"error": "Admin access only"},
            status=status.HTTP_403_FORBIDDEN
        )

    bookings = Booking.objects.select_related("user", "concert")

    data = [
        {
            "id": b.id,
            "username": b.user.username,
            "concert_name": b.concert.concert_name,
            "tickets": b.tickets,
            "booked_at": b.booked_at,
        }
        for b in bookings
    ]

    return Response(data)


# -------- ADD CONCERT (ADMIN) --------
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def admin_add_concert(request):
    if not request.user.is_superuser:
        return Response(
            {"error": "Admin access only"},
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = ConcertSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -------- UPDATE CONCERT (ADMIN) --------
@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def admin_update_concert(request, pk):
    if not request.user.is_superuser:
        return Response(
            {"error": "Admin access only"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        concert = Concert.objects.get(id=pk)
    except Concert.DoesNotExist:
        return Response(
            {"error": "Concert not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = ConcertSerializer(concert, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -------- DELETE CONCERT (ADMIN) --------
@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def admin_delete_concert(request, pk):
    if not request.user.is_superuser:
        return Response(
            {"error": "Admin access only"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        concert = Concert.objects.get(id=pk)
    except Concert.DoesNotExist:
        return Response(
            {"error": "Concert not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    concert.delete()
    return Response(
        {"message": "Concert deleted successfully"},
        status=status.HTTP_200_OK
    )
