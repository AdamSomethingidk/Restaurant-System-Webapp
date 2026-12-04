from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .serializers import MenuSerializer
from .storage.json_store import read_data, write_data


# Create your views here.
@api_view(["GET", "POST"])
def menu_list(request):
    menu_items = read_data("menu.json")

    # Retrieve all menu items
    if request.method == "GET":
        serializer = MenuSerializer(menu_items, many=True)
        return Response(serializer.data)

    # Create a new menu item
    serializer = MenuSerializer(data=request.data)

    if serializer.is_valid():
        new_item = serializer.validated_data.copy()

        # Generate a new ID
        new_id = max(
            [item["id"] for item in menu_items],
            default=0
        ) + 1

        new_item["id"] = new_id
        new_item["price"] = float(new_item["price"])

        menu_items.append(new_item)
        write_data("menu.json", menu_items)

        return Response(new_item, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
def menu_detail(request, item_id):
    menu_items = read_data("menu.json")

    item = next(
        (item for item in menu_items if item["id"] == item_id),
        None
    )

    if item is None:
        return Response(
            {"error": "Menu item not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    # Retrieve one menu item
    if request.method == "GET":
        return Response(item)

    # Update a menu item
    if request.method in ["PUT", "PATCH"]:
        serializer = MenuSerializer(
            data=request.data,
            partial=(request.method == "PATCH")
        )

        if serializer.is_valid():
            updated_item = item.copy()
            updated_item.update(serializer.validated_data)
            updated_item["price"] = float(updated_item["price"])

            for index, existing_item in enumerate(menu_items):
                if existing_item["id"] == item_id:
                    menu_items[index] = updated_item
                    break

            write_data("menu.json", menu_items)
            return Response(updated_item)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # Delete a menu item
    if request.method == "DELETE":
        menu_items = [
            item for item in menu_items
            if item["id"] != item_id
        ]

        write_data("menu.json", menu_items)

        return Response(status=status.HTTP_204_NO_CONTENT)