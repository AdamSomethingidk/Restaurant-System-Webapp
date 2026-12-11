from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .serializers import MenuSerializer, TableSerializer
from .storage.json_store import read_data, write_data


# Create your views here.
@api_view(["GET", "POST"])
def menu_list(request):
    menu_items = read_data("menu.json")

    if request.method == "GET":
        serializer = MenuSerializer(menu_items, many=True)
        return Response(serializer.data)

    serializer = MenuSerializer(data=request.data)

    if serializer.is_valid():
        new_item = serializer.validated_data.copy()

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

    if request.method == "GET":
        return Response(item)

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

    if request.method == "DELETE":
        menu_items = [
            item for item in menu_items
            if item["id"] != item_id
        ]

        write_data("menu.json", menu_items)

        return Response(status=status.HTTP_204_NO_CONTENT)
    
@api_view(["GET", "POST"])
def table_list(request):
    tables = read_data("table.json")

    if request.method == "GET":
        serializer = TableSerializer(tables, many=True)
        return Response(serializer.data)
    
    serializer = TableSerializer(data=request.data)

    if serializer.is_valid():
        new_table = serializer.validated_data.copy()

        if any(
            table["table_number"] == new_table["table_number"]
            for table in tables
        ):
            return Response(
                {"table_number": ["This table number already exists."]},
                status=status.HTTP_400_BAD_REQUEST
            )

        new_id = max(
            [table["id"] for table in tables],
            default=0
        ) + 1

        new_table["id"] = new_id

        tables.append(new_table)
        write_data("table.json", tables)

        return Response(
            new_table,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["GET", "PUT", "PATCH", "DELETE"])
def table_detail(request, table_id):
    tables = read_data("table.json")

    table = next(
        (table for table in tables if table["id"] == table_id),
        None
    )

    if table is None:
        return Response(
            {"error": "Table not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == "GET":
        return Response(table)

    if request.method in ["PUT", "PATCH"]:
        serializer = TableSerializer(
            data=request.data,
            partial=(request.method == "PATCH")
        )

        if serializer.is_valid():
            updated_table = table.copy()
            updated_table.update(serializer.validated_data)

            duplicate = any(
                existing["table_number"] == updated_table["table_number"]
                and existing["id"] != table_id
                for existing in tables
            )

            if duplicate:
                return Response(
                    {"table_number": ["This table number already exists."]},
                    status=status.HTTP_400_BAD_REQUEST
                )

            for index, existing in enumerate(tables):
                if existing["id"] == table_id:
                    tables[index] = updated_table
                    break

            write_data("table.json", tables)

            return Response(updated_table)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    if request.method == "DELETE":
        tables = [
            existing for existing in tables
            if existing["id"] != table_id
        ]

        write_data("table.json", tables)

        return Response(status=status.HTTP_204_NO_CONTENT)