-- 1. количество выдач по сотрудникам за ноябрь (не менее трёх)
select date_trunc('month', o.start_at)::date as month,
       s.id as staff_id, s.name, count(*) as order_count
from staff s join orders o on o.staff_id = s.id
where o.start_at >= timestamp '2026-11-01'
  and o.start_at < timestamp '2026-12-01'
group by date_trunc('month', o.start_at), s.id, s.name
having count(*) >= 3
order by order_count desc, s.id;

-- 2. прокаты, просроченные сильнее среднего к концу 25 ноября
with late_orders as (
    select o.id as order_id, b.tag, o.planned_end, ob.actual_end,
           timestamp '2026-11-26' - o.planned_end as delay
    from orders o
    join order_bikes ob on ob.order_id=o.id
    join bikes b on b.id=ob.bike_id
    where o.start_at < timestamp '2026-11-26'
      and o.planned_end < timestamp '2026-11-26'
      and (ob.actual_end is null or ob.actual_end >= timestamp '2026-11-26')
)
select order_id, tag, planned_end, actual_end,
       round(extract(epoch from delay)/86400, 2) as overdue_days
from late_orders
where delay > (select avg(delay) from late_orders)
order by delay desc, order_id, tag;

-- 3. история выдач и возвратов в хронологическом порядке
select o.start_at as event_time, 'выдача' as event, b.tag, o.id as order_id
from orders o join order_bikes ob on ob.order_id=o.id
join bikes b on b.id=ob.bike_id
union all
select ob.actual_end, 'возврат', b.tag, ob.order_id
from order_bikes ob join bikes b on b.id=ob.bike_id
where ob.actual_end is not null
order by event_time, event, tag, order_id;
