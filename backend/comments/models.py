from django.db import models

class Comment(models.Model):
    author = models.CharField(max_length=100)
    text = models.TextField()
    date = models.DateTimeField()
    likes = models.PositiveBigIntegerField(default=0)
    image = models.URLField(blank=True)

    def __str__(self):
        return f"{self.author}: {self.text[:30]}"