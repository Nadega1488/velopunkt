-- 1. список первых 20 велосипедов по номеру, доступность
select b.id, b.tag, t.title, t.kind, t.frame_size, t.price_per_day,
       case when exists (
           select 1 from order_bikes ob
           where ob.bike_id = b.id and ob.actual_end is null
       ) then 'занят' else 'свободен' end as availability
from bikes b join bike_types t on t.id = b.type_id
order by b.id
limit 20;

-- 2. доступные велосипеды, поиск по названию (два примера)
select b.tag, t.title, t.price_per_day
from bikes b join bike_types t on t.id=b.type_id
where t.title ilike '%город%'
  and not exists (select 1 from order_bikes ob
                  where ob.bike_id=b.id and ob.actual_end is null)
order by t.price_per_day, b.tag;

select b.tag, t.title, t.price_per_day
from bikes b join bike_types t on t.id=b.type_id
where t.title ilike '%горный%'
  and not exists (select 1 from order_bikes ob
                  where ob.bike_id=b.id and ob.actual_end is null)
order by t.price_per_day, b.tag;

-- 3. статусы выдач и время проката, для открытых берём контрольную дату
select o.id as order_id, b.tag, o.start_at, o.planned_end, ob.actual_end,
       case when ob.actual_end is null then 'в прокате'
            else 'возвращён' end as status,
       round(extract(epoch from (coalesce(ob.actual_end,timestamp '2026-12-02 12:00')
                - o.start_at))/86400, 2) as days
from orders o join order_bikes ob on ob.order_id=o.id
join bikes b on b.id=ob.bike_id
order by o.id, b.tag;
