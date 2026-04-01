import json
from pathlib import Path
from django.db import connection

from django.core.management.base import BaseCommand, CommandError
from django.utils.dateparse import parse_datetime

from comments.models import Comment


class Command(BaseCommand):
    help = 'Load comments from a JSON file'
    
    def handle(self, *args, **options):

        try:

            json_path = Path(__file__).resolve().parent.parent.parent.parent / "comments.json"

            with open(json_path, 'r', encoding="utf-8") as f:
                data = json.load(f)

                for item in data["comments"]:
                    Comment.objects.update_or_create(
                        id = int(item["id"]),
                        defaults={
                            "author": item["author"],
                            "text": item["text"],
                            "date": parse_datetime(item["date"]),
                            "likes": int(item["likes"]),
                            "image": item["image"],
                        },
                    )

            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    SELECT setval(
                        pg_get_serial_sequence('comments_comment', 'id'),
                        COALESCE((SELECT MAX(id) FROM comments_comment), 1),
                        true
                    );
                    """
                )

            self.stdout.write(self.style.SUCCESS('Successfully loaded comments from JSON file'))
        
        except Exception as e:
            raise CommandError(f'Error loading comments: {e}')

