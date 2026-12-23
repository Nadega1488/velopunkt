const initialData = {
  "bike_types": [
    {
      "id": 1,
      "title": "город 1",
      "kind": "городской",
      "frame_size": "M",
      "price_per_day": 450
    },
    {
      "id": 2,
      "title": "город 2",
      "kind": "городской",
      "frame_size": "L",
      "price_per_day": 500
    },
    {
      "id": 3,
      "title": "город 3",
      "kind": "городской",
      "frame_size": "S",
      "price_per_day": 450
    },
    {
      "id": 4,
      "title": "город 4",
      "kind": "городской",
      "frame_size": "XL",
      "price_per_day": 550
    },
    {
      "id": 5,
      "title": "горный 1",
      "kind": "горный",
      "frame_size": "M",
      "price_per_day": 650
    },
    {
      "id": 6,
      "title": "горный 2",
      "kind": "горный",
      "frame_size": "L",
      "price_per_day": 700
    },
    {
      "id": 7,
      "title": "горный 3",
      "kind": "горный",
      "frame_size": "M",
      "price_per_day": 680
    },
    {
      "id": 8,
      "title": "горный 4",
      "kind": "горный",
      "frame_size": "S",
      "price_per_day": 600
    },
    {
      "id": 9,
      "title": "горный 5",
      "kind": "горный",
      "frame_size": "XL",
      "price_per_day": 750
    },
    {
      "id": 10,
      "title": "детский 1",
      "kind": "детский",
      "frame_size": "XS",
      "price_per_day": 300
    },
    {
      "id": 11,
      "title": "детский 2",
      "kind": "детский",
      "frame_size": "S",
      "price_per_day": 350
    },
    {
      "id": 12,
      "title": "детский 3",
      "kind": "детский",
      "frame_size": "XS",
      "price_per_day": 320
    },
    {
      "id": 13,
      "title": "электро 1",
      "kind": "электро",
      "frame_size": "M",
      "price_per_day": 1200
    },
    {
      "id": 14,
      "title": "электро 2",
      "kind": "электро",
      "frame_size": "L",
      "price_per_day": 1400
    },
    {
      "id": 15,
      "title": "электро 3",
      "kind": "электро",
      "frame_size": "M",
      "price_per_day": 1300
    },
    {
      "id": 16,
      "title": "электро 4",
      "kind": "электро",
      "frame_size": "S",
      "price_per_day": 1100
    },
    {
      "id": 17,
      "title": "турист 1",
      "kind": "городской",
      "frame_size": "M",
      "price_per_day": 550
    },
    {
      "id": 18,
      "title": "турист 2",
      "kind": "городской",
      "frame_size": "L",
      "price_per_day": 600
    },
    {
      "id": 19,
      "title": "складной 1",
      "kind": "городской",
      "frame_size": "S",
      "price_per_day": 400
    },
    {
      "id": 20,
      "title": "складной 2",
      "kind": "городской",
      "frame_size": "M",
      "price_per_day": 420
    }
  ],
  "bikes": [
    {
      "id": 1,
      "type_id": 1,
      "tag": "velo-001"
    },
    {
      "id": 2,
      "type_id": 2,
      "tag": "velo-002"
    },
    {
      "id": 3,
      "type_id": 3,
      "tag": "velo-003"
    },
    {
      "id": 4,
      "type_id": 4,
      "tag": "velo-004"
    },
    {
      "id": 5,
      "type_id": 5,
      "tag": "velo-005"
    },
    {
      "id": 6,
      "type_id": 6,
      "tag": "velo-006"
    },
    {
      "id": 7,
      "type_id": 7,
      "tag": "velo-007"
    },
    {
      "id": 8,
      "type_id": 8,
      "tag": "velo-008"
    },
    {
      "id": 9,
      "type_id": 9,
      "tag": "velo-009"
    },
    {
      "id": 10,
      "type_id": 10,
      "tag": "velo-010"
    },
    {
      "id": 11,
      "type_id": 11,
      "tag": "velo-011"
    },
    {
      "id": 12,
      "type_id": 12,
      "tag": "velo-012"
    },
    {
      "id": 13,
      "type_id": 13,
      "tag": "velo-013"
    },
    {
      "id": 14,
      "type_id": 14,
      "tag": "velo-014"
    },
    {
      "id": 15,
      "type_id": 15,
      "tag": "velo-015"
    },
    {
      "id": 16,
      "type_id": 16,
      "tag": "velo-016"
    },
    {
      "id": 17,
      "type_id": 17,
      "tag": "velo-017"
    },
    {
      "id": 18,
      "type_id": 18,
      "tag": "velo-018"
    },
    {
      "id": 19,
      "type_id": 19,
      "tag": "velo-019"
    },
    {
      "id": 20,
      "type_id": 20,
      "tag": "velo-020"
    },
    {
      "id": 21,
      "type_id": 1,
      "tag": "velo-021"
    },
    {
      "id": 22,
      "type_id": 2,
      "tag": "velo-022"
    },
    {
      "id": 23,
      "type_id": 3,
      "tag": "velo-023"
    },
    {
      "id": 24,
      "type_id": 4,
      "tag": "velo-024"
    },
    {
      "id": 25,
      "type_id": 5,
      "tag": "velo-025"
    },
    {
      "id": 26,
      "type_id": 6,
      "tag": "velo-026"
    },
    {
      "id": 27,
      "type_id": 7,
      "tag": "velo-027"
    },
    {
      "id": 28,
      "type_id": 8,
      "tag": "velo-028"
    },
    {
      "id": 29,
      "type_id": 9,
      "tag": "velo-029"
    },
    {
      "id": 30,
      "type_id": 10,
      "tag": "velo-030"
    },
    {
      "id": 31,
      "type_id": 11,
      "tag": "velo-031"
    },
    {
      "id": 32,
      "type_id": 12,
      "tag": "velo-032"
    },
    {
      "id": 33,
      "type_id": 13,
      "tag": "velo-033"
    },
    {
      "id": 34,
      "type_id": 14,
      "tag": "velo-034"
    },
    {
      "id": 35,
      "type_id": 15,
      "tag": "velo-035"
    },
    {
      "id": 36,
      "type_id": 16,
      "tag": "velo-036"
    }
  ],
  "riders": [
    {
      "id": 1,
      "name": "Никита Орлов",
      "phone": null
    },
    {
      "id": 2,
      "name": "Анна Фомина",
      "phone": "70000010002"
    },
    {
      "id": 3,
      "name": "Илья Котов",
      "phone": "70000010003"
    },
    {
      "id": 4,
      "name": "Дарья Соколова",
      "phone": "70000010004"
    },
    {
      "id": 5,
      "name": "Павел Юдин",
      "phone": "70000010005"
    },
    {
      "id": 6,
      "name": "Полина Ким",
      "phone": "70000010006"
    },
    {
      "id": 7,
      "name": "Артём Лебедев",
      "phone": "70000010007"
    },
    {
      "id": 8,
      "name": "Мария Громова",
      "phone": null
    },
    {
      "id": 9,
      "name": "Семён Павлов",
      "phone": "70000010009"
    },
    {
      "id": 10,
      "name": "Алина Зайцева",
      "phone": "70000010010"
    },
    {
      "id": 11,
      "name": "Владимир Романов",
      "phone": "70000010011"
    },
    {
      "id": 12,
      "name": "Ольга Морозова",
      "phone": "70000010012"
    },
    {
      "id": 13,
      "name": "Кирилл Крылов",
      "phone": "70000010013"
    },
    {
      "id": 14,
      "name": "Вера Волкова",
      "phone": "70000010014"
    },
    {
      "id": 15,
      "name": "Пётр Федоров",
      "phone": "70000010015"
    },
    {
      "id": 16,
      "name": "Ирина Уварова",
      "phone": "70000010016"
    },
    {
      "id": 17,
      "name": "Михаил Данилов",
      "phone": "70000010017"
    },
    {
      "id": 18,
      "name": "Елена Белова",
      "phone": null
    },
    {
      "id": 19,
      "name": "Тимур Егоров",
      "phone": "70000010019"
    },
    {
      "id": 20,
      "name": "Софья Лукина",
      "phone": "70000010020"
    },
    {
      "id": 21,
      "name": "Иван Белов",
      "phone": "70000010021"
    },
    {
      "id": 22,
      "name": "Олег Баранов",
      "phone": "70000010022"
    },
    {
      "id": 23,
      "name": "Руслан Серов",
      "phone": null
    },
    {
      "id": 24,
      "name": "Лидия Фролова",
      "phone": "70000010024"
    }
  ],
  "staff": [
    {
      "id": 1,
      "name": "Алексей Нестеров",
      "badge": "op-01"
    },
    {
      "id": 2,
      "name": "Виктория Миронова",
      "badge": "op-02"
    },
    {
      "id": 3,
      "name": "Денис Козлов",
      "badge": "op-03"
    },
    {
      "id": 4,
      "name": "Яна Рыбакова",
      "badge": "op-04"
    },
    {
      "id": 5,
      "name": "Роман Петров",
      "badge": "op-05"
    },
    {
      "id": 6,
      "name": "Леонид Егоров",
      "badge": "op-06"
    },
    {
      "id": 7,
      "name": "Алёна Кузнецова",
      "badge": "op-07"
    },
    {
      "id": 8,
      "name": "Руслан Иванов",
      "badge": "op-08"
    },
    {
      "id": 9,
      "name": "Егор Лазарев",
      "badge": "op-09"
    },
    {
      "id": 10,
      "name": "Оксана Литвинова",
      "badge": "op-10"
    },
    {
      "id": 11,
      "name": "Глеб Новиков",
      "badge": "op-11"
    },
    {
      "id": 12,
      "name": "Наталья Исаева",
      "badge": "op-12"
    },
    {
      "id": 13,
      "name": "Станислав Сидоров",
      "badge": "op-13"
    },
    {
      "id": 14,
      "name": "Арина Макарова",
      "badge": "op-14"
    },
    {
      "id": 15,
      "name": "Дмитрий Калинин",
      "badge": "op-15"
    },
    {
      "id": 16,
      "name": "Юлия Рудина",
      "badge": "op-16"
    },
    {
      "id": 17,
      "name": "Олег Панов",
      "badge": "op-17"
    },
    {
      "id": 18,
      "name": "Максим Фомин",
      "badge": "op-18"
    },
    {
      "id": 19,
      "name": "Александр Савин",
      "badge": "op-19"
    },
    {
      "id": 20,
      "name": "Лада Смирнова",
      "badge": "op-20"
    }
  ],
  "orders": [
    {
      "id": 1,
      "rider_id": 4,
      "staff_id": 1,
      "start_at": "2026-10-31 16:00",
      "planned_end": "2026-11-01 16:00"
    },
    {
      "id": 2,
      "rider_id": 7,
      "staff_id": 1,
      "start_at": "2026-11-01 00:00",
      "planned_end": "2026-11-02 00:00"
    },
    {
      "id": 3,
      "rider_id": 10,
      "staff_id": 1,
      "start_at": "2026-11-02 09:00",
      "planned_end": "2026-11-04 09:00"
    },
    {
      "id": 4,
      "rider_id": 13,
      "staff_id": 2,
      "start_at": "2026-11-03 10:00",
      "planned_end": "2026-11-04 10:00"
    },
    {
      "id": 5,
      "rider_id": 16,
      "staff_id": 1,
      "start_at": "2026-11-04 11:00",
      "planned_end": "2026-11-05 11:00"
    },
    {
      "id": 6,
      "rider_id": 19,
      "staff_id": 3,
      "start_at": "2026-11-04 14:00",
      "planned_end": "2026-11-06 14:00"
    },
    {
      "id": 7,
      "rider_id": 22,
      "staff_id": 2,
      "start_at": "2026-11-06 09:00",
      "planned_end": "2026-11-07 09:00"
    },
    {
      "id": 8,
      "rider_id": 1,
      "staff_id": 1,
      "start_at": "2026-11-07 10:00",
      "planned_end": "2026-11-08 10:00"
    },
    {
      "id": 9,
      "rider_id": 4,
      "staff_id": 4,
      "start_at": "2026-11-09 12:00",
      "planned_end": "2026-11-11 12:00"
    },
    {
      "id": 10,
      "rider_id": 7,
      "staff_id": 2,
      "start_at": "2026-11-10 14:00",
      "planned_end": "2026-11-11 14:00"
    },
    {
      "id": 11,
      "rider_id": 10,
      "staff_id": 3,
      "start_at": "2026-11-11 09:00",
      "planned_end": "2026-11-12 09:00"
    },
    {
      "id": 12,
      "rider_id": 13,
      "staff_id": 1,
      "start_at": "2026-11-12 10:00",
      "planned_end": "2026-11-14 10:00"
    },
    {
      "id": 13,
      "rider_id": 16,
      "staff_id": 2,
      "start_at": "2026-11-13 12:00",
      "planned_end": "2026-11-14 12:00"
    },
    {
      "id": 14,
      "rider_id": 19,
      "staff_id": 3,
      "start_at": "2026-11-14 08:00",
      "planned_end": "2026-11-15 08:00"
    },
    {
      "id": 15,
      "rider_id": 22,
      "staff_id": 1,
      "start_at": "2026-11-15 09:00",
      "planned_end": "2026-11-17 09:00"
    },
    {
      "id": 16,
      "rider_id": 1,
      "staff_id": 3,
      "start_at": "2026-11-16 13:00",
      "planned_end": "2026-11-17 13:00"
    },
    {
      "id": 17,
      "rider_id": 4,
      "staff_id": 2,
      "start_at": "2026-11-17 10:00",
      "planned_end": "2026-11-18 10:00"
    },
    {
      "id": 18,
      "rider_id": 7,
      "staff_id": 1,
      "start_at": "2026-11-18 10:00",
      "planned_end": "2026-11-20 10:00"
    },
    {
      "id": 19,
      "rider_id": 10,
      "staff_id": 3,
      "start_at": "2026-11-19 10:00",
      "planned_end": "2026-11-20 10:00"
    },
    {
      "id": 20,
      "rider_id": 13,
      "staff_id": 2,
      "start_at": "2026-11-20 09:00",
      "planned_end": "2026-11-21 09:00"
    },
    {
      "id": 21,
      "rider_id": 16,
      "staff_id": 2,
      "start_at": "2026-11-21 11:00",
      "planned_end": "2026-11-23 11:00"
    },
    {
      "id": 22,
      "rider_id": 19,
      "staff_id": 5,
      "start_at": "2026-11-22 12:00",
      "planned_end": "2026-11-23 12:00"
    },
    {
      "id": 23,
      "rider_id": 22,
      "staff_id": 6,
      "start_at": "2026-11-23 09:00",
      "planned_end": "2026-11-24 09:00"
    },
    {
      "id": 24,
      "rider_id": 1,
      "staff_id": 7,
      "start_at": "2026-11-24 09:00",
      "planned_end": "2026-11-26 09:00"
    },
    {
      "id": 25,
      "rider_id": 4,
      "staff_id": 8,
      "start_at": "2026-11-25 12:00",
      "planned_end": "2026-11-26 12:00"
    },
    {
      "id": 26,
      "rider_id": 7,
      "staff_id": 9,
      "start_at": "2026-11-28 11:00",
      "planned_end": "2026-11-29 11:00"
    },
    {
      "id": 27,
      "rider_id": 10,
      "staff_id": 10,
      "start_at": "2026-11-30 20:00",
      "planned_end": "2026-12-02 20:00"
    },
    {
      "id": 28,
      "rider_id": 13,
      "staff_id": 1,
      "start_at": "2026-12-01 00:00",
      "planned_end": "2026-12-02 00:00"
    }
  ],
  "order_bikes": [
    {
      "id": 1,
      "order_id": 1,
      "bike_id": 1,
      "fixed_price": 450,
      "actual_end": "2026-11-01 13:00"
    },
    {
      "id": 2,
      "order_id": 2,
      "bike_id": 2,
      "fixed_price": 500,
      "actual_end": "2026-11-01 21:00"
    },
    {
      "id": 3,
      "order_id": 2,
      "bike_id": 29,
      "fixed_price": 750,
      "actual_end": "2026-11-01 21:00"
    },
    {
      "id": 4,
      "order_id": 3,
      "bike_id": 3,
      "fixed_price": 450,
      "actual_end": "2026-11-04 06:00"
    },
    {
      "id": 5,
      "order_id": 4,
      "bike_id": 4,
      "fixed_price": 550,
      "actual_end": "2026-11-04 07:00"
    },
    {
      "id": 6,
      "order_id": 5,
      "bike_id": 5,
      "fixed_price": 650,
      "actual_end": "2026-11-05 08:00"
    },
    {
      "id": 7,
      "order_id": 5,
      "bike_id": 30,
      "fixed_price": 300,
      "actual_end": "2026-11-05 08:00"
    },
    {
      "id": 8,
      "order_id": 6,
      "bike_id": 6,
      "fixed_price": 700,
      "actual_end": "2026-11-06 11:00"
    },
    {
      "id": 9,
      "order_id": 7,
      "bike_id": 7,
      "fixed_price": 680,
      "actual_end": "2026-11-07 06:00"
    },
    {
      "id": 10,
      "order_id": 8,
      "bike_id": 8,
      "fixed_price": 600,
      "actual_end": "2026-11-08 07:00"
    },
    {
      "id": 11,
      "order_id": 8,
      "bike_id": 31,
      "fixed_price": 350,
      "actual_end": "2026-11-08 07:00"
    },
    {
      "id": 12,
      "order_id": 9,
      "bike_id": 9,
      "fixed_price": 750,
      "actual_end": "2026-11-11 09:00"
    },
    {
      "id": 13,
      "order_id": 10,
      "bike_id": 10,
      "fixed_price": 300,
      "actual_end": "2026-11-11 11:00"
    },
    {
      "id": 14,
      "order_id": 11,
      "bike_id": 11,
      "fixed_price": 350,
      "actual_end": "2026-11-12 06:00"
    },
    {
      "id": 15,
      "order_id": 11,
      "bike_id": 32,
      "fixed_price": 320,
      "actual_end": "2026-11-12 06:00"
    },
    {
      "id": 16,
      "order_id": 12,
      "bike_id": 12,
      "fixed_price": 320,
      "actual_end": "2026-11-14 07:00"
    },
    {
      "id": 17,
      "order_id": 13,
      "bike_id": 13,
      "fixed_price": 1200,
      "actual_end": "2026-11-14 09:00"
    },
    {
      "id": 18,
      "order_id": 14,
      "bike_id": 14,
      "fixed_price": 1400,
      "actual_end": "2026-11-15 05:00"
    },
    {
      "id": 19,
      "order_id": 14,
      "bike_id": 33,
      "fixed_price": 1200,
      "actual_end": "2026-11-15 05:00"
    },
    {
      "id": 20,
      "order_id": 15,
      "bike_id": 15,
      "fixed_price": 1300,
      "actual_end": "2026-11-17 06:00"
    },
    {
      "id": 21,
      "order_id": 16,
      "bike_id": 16,
      "fixed_price": 1100,
      "actual_end": "2026-11-17 10:00"
    },
    {
      "id": 22,
      "order_id": 16,
      "bike_id": 34,
      "fixed_price": 1400,
      "actual_end": "2026-11-17 10:00"
    },
    {
      "id": 23,
      "order_id": 17,
      "bike_id": 17,
      "fixed_price": 550,
      "actual_end": "2026-11-18 07:00"
    },
    {
      "id": 24,
      "order_id": 18,
      "bike_id": 18,
      "fixed_price": 600,
      "actual_end": "2026-11-27 12:00"
    },
    {
      "id": 25,
      "order_id": 19,
      "bike_id": 19,
      "fixed_price": 400,
      "actual_end": null
    },
    {
      "id": 26,
      "order_id": 20,
      "bike_id": 20,
      "fixed_price": 420,
      "actual_end": "2026-11-21 06:00"
    },
    {
      "id": 27,
      "order_id": 21,
      "bike_id": 21,
      "fixed_price": 450,
      "actual_end": null
    },
    {
      "id": 28,
      "order_id": 22,
      "bike_id": 22,
      "fixed_price": 500,
      "actual_end": "2026-11-23 09:00"
    },
    {
      "id": 29,
      "order_id": 23,
      "bike_id": 23,
      "fixed_price": 450,
      "actual_end": "2026-11-24 06:00"
    },
    {
      "id": 30,
      "order_id": 24,
      "bike_id": 24,
      "fixed_price": 550,
      "actual_end": null
    },
    {
      "id": 31,
      "order_id": 25,
      "bike_id": 25,
      "fixed_price": 650,
      "actual_end": "2026-11-26 09:00"
    },
    {
      "id": 32,
      "order_id": 26,
      "bike_id": 26,
      "fixed_price": 700,
      "actual_end": "2026-11-29 08:00"
    },
    {
      "id": 33,
      "order_id": 27,
      "bike_id": 27,
      "fixed_price": 680,
      "actual_end": null
    },
    {
      "id": 34,
      "order_id": 28,
      "bike_id": 28,
      "fixed_price": 600,
      "actual_end": null
    }
  ]
};
