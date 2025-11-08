# users/urls.py (App-level)

from django.urls import path
from . import views
# Import Django's built-in auth views
from django.contrib.auth import views as auth_views

urlpatterns = [
    # 1. Registration Route (Will use a view function you write)
    path('register/', views.register_view, name='register'),

    # 2. Profile/Home Page Route (The page only logged-in users can see)
    path('', views.profile_view, name='profile'), # This handles the root URL ('/')

    # 3. Built-in Login/Logout Routes
    # The 'path' function already has the 'name' parameter for easy linking.
    # We don't write the login/logout views; we use Django's built-in ones later.
    path('register/', views.register_view, name='register'),
    path('', views.profile_view, name='profile'),

    # Built-in Login/Logout Views
    # Uses LoginView class; maps to default template: registration/login.html
    path('login/', auth_views.LoginView.as_view(template_name='users/login.html'), name='login'),
    # Uses LogoutView class
    path('logout/', auth_views.LogoutView.as_view(next_page='/login/'), name='logout'),
    # Note: We are using a custom template_name for organization ('users/login.html')
    # 2. Profile/Home Page Route (The protected view)
    # This path is set to the empty string ('') so it handles the root URL ('/')
    path('users/', views.profile_view, name='profile'),

]

