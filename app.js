const state = {
    types: initialData.bike_types,
    bikes: initialData.bikes,
    riders: initialData.riders,
    staff: initialData.staff,
    orders: initialData.orders.map(order => ({...order})),
    positions: initialData.order_bikes.map(item => ({...item}))
};

const chosen = new Set();
const $ = id => document.getElementById(id);
const getType = bike => state.types.find(type => type.id === bike.type_id);
const isBusy = id => state.positions.some(p => p.bike_id === id && p.actual_end === null);

function render() {
    const term = $('search').value.trim().toLowerCase();
    const status = $('status').value;
    let bikes = state.bikes.filter(bike => {
        const type = getType(bike);
        const info = [bike.tag, type.title, type.kind, type.frame_size].join(' ').toLowerCase();
        const availability = isBusy(bike.id) ? 'занят' : 'свободен';
        return info.includes(term) && (!status || status === availability);
    });
    if (!term && !status) bikes = bikes.slice(0,20);
    const tbody = $('bike-rows');
    tbody.replaceChildren();
    for (const bike of bikes) {
        const type = getType(bike);
        const busy = isBusy(bike.id);
        const row = document.createElement('tr');
        row.dataset.id = bike.id;
        row.className = chosen.has(bike.id) ? 'selected' : '';
        row.innerHTML = '<td><input type="checkbox" form="order-form" aria-label="'+bike.tag+'" value="'+bike.id+'"></td>'
            + '<td>'+bike.tag+'</td><td>'+type.title+'<small>рама '+type.frame_size+', '+type.kind+'</small></td>'
            + '<td>'+type.price_per_day+' ₽</td><td><span class="state '+(busy?'busy':'free')+'">'+(busy?'занят':'свободен')+'</span></td>';
        row.querySelector('input').checked = chosen.has(bike.id);
        tbody.append(row);
    }
    $('shown').textContent = bikes.length;
    refreshCounters();
}

function refreshCounters() {
    const selected = state.bikes.filter(bike => chosen.has(bike.id));
    const total = selected.reduce((sum,bike) => sum + getType(bike).price_per_day,0);
    $('chosen').textContent = 'велосипедов выбрано: '+selected.length+(selected.length?' ('+selected.map(bike=>bike.tag).join(', ')+')':'');
    $('estimate').textContent = 'тариф: '+total+' ₽/сутки';
    $('orders-count').textContent = state.orders.length;
    $('items-count').textContent = state.positions.length;
}

$('bike-rows').addEventListener('change', event => {
    if (event.target.type !== 'checkbox') return;
    const id = Number(event.target.value);
    if (event.target.checked) chosen.add(id); else chosen.delete(id);
    event.target.closest('tr').classList.toggle('selected',event.target.checked);
    refreshCounters();
});
$('search').addEventListener('input',render);
$('status').addEventListener('change',render);
$('clear').addEventListener('click',() => {
    $('search').value='';
    $('status').value='';
    render();
});

function show(text,error=false) {
    $('message').textContent=text;
    $('message').className=error?'error':'success';
}

$('order-form').addEventListener('submit', event => {
    event.preventDefault();
    const riderId=Number($('rider').value);
    const staffId=Number($('employee').value);
    const start=$('start').value;
    const end=$('end').value;
    const bikeIds=[...chosen];
    if (!state.riders.some(r=>r.id===riderId) || !state.staff.some(s=>s.id===staffId) ||
        !start || !end || end<=start || !bikeIds.length) {
        show('заполните клиента, оператора, правильный срок и выберите велосипед',true);
        return;
    }
    const selected=state.bikes.filter(bike=>bikeIds.includes(bike.id));
    if (selected.length!==bikeIds.length) {
        show('не найден велосипед',true);
        return;
    }
    const occupied=selected.find(bike=>isBusy(bike.id));
    if (occupied) {
        show(occupied.tag+' уже занят. выдача отменена',true);
        return;
    }
    // сначала подготовить все записи, затем добавить как одну операцию
    const orderId=Math.max(0,...state.orders.map(order=>order.id))+1;
    const firstItemId=Math.max(0,...state.positions.map(item=>item.id))+1;
    const order={id:orderId,rider_id:riderId,staff_id:staffId,start_at:start.replace('T',' '),planned_end:end.replace('T',' ')};
    const positions=selected.map((bike,i)=>({id:firstItemId+i,order_id:orderId,
        bike_id:bike.id,fixed_price:getType(bike).price_per_day,actual_end:null}));
    state.orders.push(order);
    state.positions.push(...positions);
    chosen.clear();
    render();
    show('выдача № '+orderId+' оформлена, велосипедов: '+positions.length);
});
$('submit').disabled=false;
render();
