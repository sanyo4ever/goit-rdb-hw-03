# goit-rdb-hw-03

Домашнє завдання до теми 3: завантаження даних та основи SQL, DQL-команди.

У репозиторії:

- [SQL-запити](sql/dql_queries.sql)
- [CSV-датасет](data/README.md)
- [Інструкція для скріншотів](screenshots/README.md)

Що потрібно додати перед здачею:

1. Імпортувати CSV-файли з папки [data](data/README.md) у MySQL Workbench.
2. Відкрити [sql/dql_queries.sql](sql/dql_queries.sql) у MySQL Workbench.
3. Виконати кожен запит на завантаженому датасеті.
4. Зробити та зберегти скріншоти запитів і результатів у папку `screenshots/`.
5. Називати файли за номером пункту, наприклад: `p1_1.png`, `p1_2.png`, `p2.png`.

У файлі `sql/dql_queries.sql` містяться всі 6 SQL-команд, які вимагає завдання:

1. `SELECT *` з таблиці `products`
2. `SELECT name, phone` з таблиці `shippers`
3. Пошук `AVG`, `MAX`, `MIN` для `price` у `products`
4. Унікальні `category_id` та `price`, сортування за `price DESC`, `LIMIT 10`
5. Кількість продуктів у межах ціни від 20 до 100
6. Кількість продуктів і середня ціна для кожного `supplier_id`

CSV-датасет уже розпакований у папку `data/`:

- `categories.csv`
- `customers.csv`
- `employees.csv`
- `order_details.csv`
- `orders.csv`
- `products.csv`
- `shippers.csv`
- `suppliers.csv`
