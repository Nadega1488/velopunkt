# er-диаграмма

```mermaid
erDiagram
  bike_types ||--o{ bikes : type
  riders ||--o{ orders : rents
  staff ||--o{ orders : registers
  orders ||--|{ order_bikes : includes
  bikes ||--o{ order_bikes : contains
  bike_types {
    int id PK
    varchar title UK
    varchar kind
    varchar frame_size
    numeric price_per_day
  }
  bikes {
    int id PK
    int type_id FK
    varchar tag UK
  }
  riders {
    int id PK
    varchar name
    varchar phone UK
  }
  staff {
    int id PK
    varchar name
    varchar badge UK
  }
  orders {
    int id PK
    int rider_id FK
    int staff_id FK
    timestamp start_at
    timestamp planned_end
  }
  order_bikes {
    int id PK
    int order_id FK
    int bike_id FK
    numeric fixed_price
    timestamp actual_end
  }
```

Велосипеды одного типа имеют одинаковые свойства, но разные номера. У клиента может быть несколько заказов, в каждом заказе - несколько позиций.
