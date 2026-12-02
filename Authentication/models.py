from django.db import models

# Create your models here.
class Admin(models.Model):

    name = models.CharField(max_length=50 ,)
    email = models.EmailField(max_length=254)
    Admin_id = models.PositiveIntegerField()

    def __str__(self):
        return self.name



class Moderator(models.Model):

    name = models.CharField(max_length=50)
    email = models.EmailField(max_length=254)
    Moderator_id = models.PositiveIntegerField()

    
    def __str__(self):
        return self.name