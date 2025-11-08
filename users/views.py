# users/views.py

from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm # <-- Import the form
from django.contrib.auth.decorators import login_required
from django.http import HttpResponse

# View for the Profile/Home Page (Requires Login!)
@login_required # <-- This decorator is crucial!
def profile_view(request):
    # We will replace this with a template later
    return HttpResponse(f"<h1>Welcome, {request.user.username}!</h1><p>You are successfully logged in.</p>")

# View for the Registration Page (Just a placeholder for now)
def register_view(request):
    if request.method == 'POST':
        # 1. User submitted the form data
        form = UserCreationForm(request.POST)
        if form.is_valid():
            # 2. Save the new user (handles password hashing securely!)
            user = form.save()
            # 3. Redirect the new user to the login page
            return redirect('login') # We will define 'login' URL shortly
    else:
        # 1. User is just visiting the page, show a blank form
        form = UserCreationForm()

    # Pass the form object to the template
    return render(request, 'users/register.html', {'form': form})

@login_required # <-- This ensures the user is logged in
def profile_view(request):
    """
    Renders the profile.html template. 
    The user object is automatically available in the template as `{{ request.user }}`
    or simply `{{ user }}`.
    """
    # Simply render the template. No extra context data is needed.
    return render(request, 'users/profile.html')








