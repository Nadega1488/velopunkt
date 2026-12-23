-- только на отдельной тестовой базе после schema.sql и seed.sql
insert into orders(rider_id,staff_id,start_at,planned_end)
select 1+(n%24),1+(n%20),timestamp '2021-01-01'+n*interval '20 minutes',
       timestamp '2021-01-03'+n*interval '20 minutes'
from generate_series(1,100000) as n;
analyze orders;
analyze staff;

explain analyze
select date_trunc('month', o.start_at)::date as month,
       s.id as staff_id,s.name,count(*) as order_count
from orders o join staff s on o.staff_id=s.id
where o.start_at >= timestamp '2026-11-01'
  and o.start_at < timestamp '2026-12-01'
group by date_trunc('month',o.start_at),s.id,s.name
having count(*) >= 3
order by order_count desc,s.id;

create index orders_start_idx on orders(start_at);

explain analyze
select date_trunc('month', o.start_at)::date as month,
       s.id as staff_id,s.name,count(*) as order_count
from orders o join staff s on o.staff_id=s.id
where o.start_at >= timestamp '2026-11-01'
  and o.start_at < timestamp '2026-12-01'
group by date_trunc('month',o.start_at),s.id,s.name
having count(*) >= 3
order by order_count desc,s.id;
