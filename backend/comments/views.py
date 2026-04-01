from django.utils import timezone
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Comment
from .serializers import CommentSerializer

class CommentListView(APIView):
    def get(self, request):
        comments = Comment.objects.all().order_by('date', 'id') 
        serializer = CommentSerializer(comments, many=True)
        return Response({'comments': serializer.data})
    
    def post(self, request):
        serializer = CommentSerializer(data=request.data)

        if serializer.is_valid():
            comment = serializer.save(
                author = "Admin",
                date = timezone.now(),
                likes = 0,
            )

            return Response(
                CommentSerializer(comment).data,
                status = status.HTTP_201_CREATED
            )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class CommentDetailView(APIView):
    def patch(self, request, pk):
        comment = get_object_or_404(Comment, pk=pk)
        serializer = CommentSerializer(comment, data=request.data, partial=True)

        if serializer.is_valid():
            updated_comment = serializer.save()
            return Response(CommentSerializer(updated_comment).data)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, pk):
        comment = get_object_or_404(Comment, pk=pk)
        comment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)