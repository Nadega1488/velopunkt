-- сценарий а: оформление выдачи 101 на два свободных велосипеда
select * from orders where id=101;
begin;
insert into orders(id,rider_id,staff_id,start_at,planned_end)
values (101,8,2,'2026-12-02 12:00','2026-12-04 12:00');

insert into order_bikes(order_id,bike_id,fixed_price)
select 101,b.id,t.price_per_day
from bikes b join bike_types t on t.id=b.type_id
where b.id in (35,36);
commit;

select o.id,b.tag,ob.fixed_price from orders o
join order_bikes ob on ob.order_id=o.id
join bikes b on ob.bike_id=b.id where o.id=101
order by b.id;

-- сценарий б: неправильный номер велосипеда, отмена всей операции.
-- следующие команды выполнить отдельно в одном подключении.
select * from orders where id=102;
begin;
insert into orders(id,rider_id,staff_id,start_at,planned_end)
values (102,9,3,'2026-12-02 13:00','2026-12-03 13:00');
select * from orders where id=102;
insert into order_bikes(order_id,bike_id,fixed_price)
values (102,99999,700);
rollback;
select * from orders where id=102;
