# велопункт

## идея проекта

Небольшой пункт проката велосипедов. Оператор выдаёт велосипеды клиентам и отмечает их возврат. Администратор смотрит, сколько выдач оформил каждый оператор и какие велосипеды не вернули к назначенному сроку.

Сначала оператор находит клиента, выбирает один или несколько свободных велосипедов, вводит время начала и срок проката. При оформлении записывается цена каждого велосипеда. При возврате отмечается фактическое время, и велосипед снова становится доступным.

Правила:
- у каждого велосипеда уникальный номер;
- каждую выдачу оформляет один оператор для одного клиента;
- в выдаче может быть несколько велосипедов;
- один велосипед нельзя одновременно выдать двум клиентам;
- срок должен быть позже времени начала, а цена положительной;
- контакт клиента может отсутствовать, время возврата не заполнено до возврата;
- цена в выдаче фиксируется и не изменяется вслед за тарифом в каталоге.

## таблицы

PK - первичный ключ, FK - внешний ключ, NN - not null.

| таблица | поля |
| --- | --- |
| bike_types | id integer PK; title varchar(80) NN unique; kind varchar(20) NN; frame_size varchar(4) NN; price_per_day numeric(8,2) NN > 0 |
| bikes | id integer PK; type_id integer NN FK bike_types.id; tag varchar(12) NN unique |
| riders | id integer PK; name varchar(100) NN; phone varchar(20) unique, может быть null |
| staff | id integer PK; name varchar(100) NN; badge varchar(12) NN unique |
| orders | id integer PK; rider_id integer NN FK riders.id; staff_id integer NN FK staff.id; start_at timestamp NN; planned_end timestamp NN > start_at |
| order_bikes | id integer PK; order_id integer NN FK orders.id; bike_id integer NN FK bikes.id; fixed_price numeric(8,2) NN > 0; actual_end timestamp, может быть null; unique(order_id,bike_id) |

Связи: bike_types 1:N bikes; riders 1:N orders; staff 1:N orders; orders 1:N order_bikes; bikes 1:N order_bikes. Выдачи и велосипеды связаны M:N через order_bikes.

В одной строке выдачи не стоит хранить название, вид и размер рамы всех велосипедов: эти сведения будут повторяться. Поэтому есть каталог типов, отдельные физические велосипеды и отдельный список позиций выдачи. Имя клиента хранится один раз. Фиксированная цена позиции нужна для сохранения истории, даже если изменится цена в каталоге.

## отчёт

Кто из операторов оформил не менее трёх выдач за ноябрь 2026 года? Начало месяца включается, начало следующего исключается.

## данные

Все имена, номера и данные проката придуманы для демонстрации. Порядок выполнения следующих частей: schema.sql, seed.sql, затем запросы и проверки. В psql запускать из папки проекта. Для каждой серии проверок создавать отдельную пустую базу, чтобы результаты предыдущих операций не влияли на отчёты.


## создание базы (дз 2)

```sh
createdb velopunkt
psql -d velopunkt -v ON_ERROR_STOP=1 -f schema.sql
psql -d velopunkt -v ON_ERROR_STOP=1 -f seed.sql
psql -d velopunkt -f check_schema.sql
```

20 типов, 36 велосипедов, 24 клиента, 20 операторов, 28 выдач и 34 позиции. Проверки отрицательной цены, отсутствующего внешнего ключа и повторной выдачи занятого велосипеда приводят к ожидаемым ошибкам. Проверено на PostgreSQL; вывод в check_schema.txt. Запускать ошибки отдельными командами с autocommit.

## er-диаграмма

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


## запросы (дз 3)

Запустить queries.sql после создания и заполнения базы. Первый запрос показывает 20 велосипедов с доступностью; второй и третий - поиск свободных велосипедов по словам "город" и "горный"; последний показывает сроки и статус выданных велосипедов. Вывод в check_queries.txt. Первый запрос выбран для веб-страницы. Для расчёта открытых выдач используется дата 02.12.2026.


## отчёты (дз 4)

Запустить reports.sql. Первый отчёт: Алексей Нестеров и Виктория Миронова по 7 выдач, Денис Козлов 5 выдач. В ноябрь входит начало 01.11, но не 01.12. Второй отчёт по просрочке на конец 25.11 содержит выдачи 18 и 19: 5.58 дня. Выдача 18 вернулась 27 ноября, поэтому на контрольную дату считается незакрытой. Последний запрос объединяет выдачи и возвраты через UNION ALL. Результаты в check_reports.txt. Первый отчёт выбран для веб-страницы.
