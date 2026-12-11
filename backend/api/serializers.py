from rest_framework import serializers

class MenuSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    name = serializers.CharField(max_length=100)
    category = serializers.CharField(max_length=50)
    price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        min_value=0
    )
    is_available = serializers.BooleanField()
    
class TableSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    table_number = serializers.IntegerField(min_value=1)
    capacity = serializers.IntegerField(min_value=1)
    status = serializers.ChoiceField(
        choices=["Available", "Occupied"]
    )