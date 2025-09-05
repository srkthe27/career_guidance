"""
URL configuration for bdend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.http import HttpResponse
from .views import sign_up, sign_in, get_career_guidance_api
from .views import submit_quiz

def homepage(request):
    return HttpResponse("Welcome to the API")
urlpatterns = [
    path('admin/', admin.site.urls),  # Admin route
    path('api/sign-up/', sign_up, name='sign_up'),
    path('api/sign-in/', sign_in, name='sign_in'),
    path('api/submit-quiz/', submit_quiz, name='submit_quiz'),
    path('api/get-career-guidance/', get_career_guidance_api, name='get_career_guidance'),
    path('', homepage),
]
