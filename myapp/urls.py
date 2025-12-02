from django.urls import path
from . import views

urlpatterns=[
    path('', views.home, name='home-page'),
    path('portfolio', views.portfolio, name='portfolio-page'),
]