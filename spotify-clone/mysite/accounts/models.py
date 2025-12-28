from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    """
    Optional extra data for a user.
    For now we just keep a created_at field so you can
    see something in the database besides the auth_user table.
    """

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f'Profile<{self.user.username}>'


