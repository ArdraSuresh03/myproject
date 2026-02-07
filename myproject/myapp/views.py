# from django.shortcuts import render, redirect, get_object_or_404
# from .models import Concert
# from .forms import ConcertForm

# def concert_list(request):
#     concerts = Concert.objects.all()
#     return render(request, 'myapp/concert_list.html', {'concerts': concerts})

# def concert_create(request):
#     if request.method == 'POST':
#         form = ConcertForm(request.POST, request.FILES)
#         if form.is_valid():
#             form.save()
#             return redirect('concert_list')
#     else:
#         form = ConcertForm()
#     return render(request, 'myapp/concert_form.html', {'form': form})

# def concert_update(request, id):
#     concert = get_object_or_404(Concert, id=id)
#     if request.method == 'POST':
#         form = ConcertForm(request.POST, request.FILES, instance=concert)
#         if form.is_valid():
#             form.save()
#             return redirect('concert_list')
#     else:
#         form = ConcertForm(instance=concert)
#     return render(request, 'myapp/concert_form.html', {'form': form})

# def concert_delete(request, id):
#     concert = get_object_or_404(Concert, id=id)
#     if request.method == 'POST':
#         concert.delete()
#         return redirect('concert_list')
#     return render(request, 'myapp/concert_confirm_delete.html', {'concert': concert})


from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseForbidden

from .models import Concert
from .forms import ConcertForm


# ---------------- ADMIN DASHBOARD (LIST) ----------------
@login_required
def concert_list(request):
    # 🔐 Admin-only access
    if not request.user.is_superuser:
        return HttpResponseForbidden("You are not allowed to access this page")

    concerts = Concert.objects.all()
    return render(
        request,
        "myapp/concert_list.html",
        {"concerts": concerts}
    )


# ---------------- ADD CONCERT ----------------
@login_required
def concert_create(request):
    if not request.user.is_superuser:
        return HttpResponseForbidden("You are not allowed to add concerts")

    if request.method == "POST":
        form = ConcertForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect("concert_list")
    else:
        form = ConcertForm()

    return render(
        request,
        "myapp/concert_form.html",
        {"form": form}
    )


# ---------------- UPDATE CONCERT ----------------
@login_required
def concert_update(request, id):
    if not request.user.is_superuser:
        return HttpResponseForbidden("You are not allowed to edit concerts")

    concert = get_object_or_404(Concert, id=id)

    if request.method == "POST":
        form = ConcertForm(request.POST, request.FILES, instance=concert)
        if form.is_valid():
            form.save()
            return redirect("concert_list")
    else:
        form = ConcertForm(instance=concert)

    return render(
        request,
        "myapp/concert_form.html",
        {"form": form}
    )


# ---------------- DELETE CONCERT ----------------
@login_required
def concert_delete(request, id):
    if not request.user.is_superuser:
        return HttpResponseForbidden("You are not allowed to delete concerts")

    concert = get_object_or_404(Concert, id=id)

    if request.method == "POST":
        concert.delete()
        return redirect("concert_list")

    return render(
        request,
        "myapp/concert_confirm_delete.html",
        {"concert": concert}
    )
