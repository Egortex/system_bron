# Система бронирования мест.

Postgres prisma express

API для бронирования места на мероприятие. Один пользователь не может забронировать дважды на одно событие.

```sql
--  Таблица events:

- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- total_seats (INT)

-- Таблица bookings:

- id (SERIAL PRIMARY KEY)
- event_id (INT, ссылка на events)
- user_id (VARCHAR)
- created_at (TIMESTAMP)
```

---

## Создали мероприятие

```sh
POST http://localhost:3010/api/bookings/events
{"name":"test","total_seats":2}

{
"id": 7,
"name": "test",
"total_seats": 2,
"created_at": "2025-10-06T17:51:34.850Z",
"updated_at": "2025-10-06T17:51:34.850Z"
}
```

## Зарегистрировали первого участника - ОК

```sh
POST http://localhost:3010/api/bookings/reserve
{
"event_id": 6,
"user_id": "user1"
}

{
"id": 4,
"event_id": 7,
"user_id": "user1",
"created_at": "2025-10-06T17:55:10.149Z"
}
```

## Второй раз, точно такого же - ошибка

```sh
{
"event_id": 6,
"user_id": "user1"
}
{
  "error": "ALREADY_BOOKED"
}
```

## Второй раз, другого - ОК

```sh
{
  "event_id": 7,
  "user_id": "user2"
}
{
  "id": 5,
  "event_id": 7,
  "user_id": "user2",
  "created_at": "2025-10-06T17:56:31.502Z"
}
```

## Третий раз - не даст, так как мест только 2 было. Из 1 запроса

```sh
{
  "event_id": 7,
  "user_id": "user3"
}
{
  "error": "SOLD_OUT"
}
```

---

Устанавливаем максимально строгую изоляцию для защиты от гонок

```sql
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE
```
