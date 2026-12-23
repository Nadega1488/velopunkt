select 'bike_types' as table_name, count(*) from bike_types
union all select 'bikes', count(*) from bikes
union all select 'riders', count(*) from riders
union all select 'staff', count(*) from staff
union all select 'orders', count(*) from orders
union all select 'order_bikes', count(*) from order_bikes;

-- Две проверки ограничений: выполнить отдельно, ожидается ошибка
insert into bike_types(title, kind, frame_size, price_per_day)
values ('проверка', 'горный', 'M', -100);

insert into bikes(type_id, tag) values (99999, 'bad-001');

-- дополнительная проверка: велосипед 19 уже занят
insert into order_bikes(order_id,bike_id,fixed_price)
values (28,19,450);
