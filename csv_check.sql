-- запускать через psql из каталога, где находятся csv
select count(*) from bikes;
\copy bikes(type_id,tag) from 'import.csv' with (format csv, header true)
select count(*) from bikes;
-- следующая команда намеренно ошибочная, выполнить отдельно
\copy bikes(type_id,tag) from 'import_bad.csv' with (format csv, header true)
select count(*) from bikes;
select count(*) as must_be_zero from bikes where tag = 'velo-040';
\copy (select date_trunc('month',o.start_at)::date as month,s.id as staff_id,s.name,count(*) as order_count from orders o join staff s on o.staff_id=s.id where o.start_at >= timestamp '2026-11-01' and o.start_at < timestamp '2026-12-01' group by date_trunc('month',o.start_at),s.id,s.name having count(*) >= 3 order by order_count desc,s.id) to 'report.csv' with (format csv, header true)
