# Карта курса

1. **Первая программа: запуск и вывод текста** (`1.1-print`, start, lesson) — вводит: program, run, string-literal, print, call; требует: —
2. **Комментарии** (`map-comments`, start, lesson) — вводит: comment; требует: 1.1-print
3. **Первое знакомство с ошибкой** (`map-error`, start, lesson) — вводит: error; требует: map-comments
4. **Последняя строка сообщения об ошибке** (`map-traceback`, start, lesson) — вводит: traceback-basic; требует: map-error
5. **Именованный аргумент: print(..., sep=...)** (`7.1-keywords`, start, lesson) — вводит: keyword-call, print.sep; требует: map-traceback
6. **Повторение: Комментарии / Первое знакомство с ошибкой / Последняя строка сообщения об ошибке / Именованные аргументы при вызове** (`map-review-002`, start, review) — вводит: —; требует: 7.1-keywords, map-comments, map-error, map-traceback
7. **Окончание вывода** (`map-end`, start, lesson) — вводит: print.end; требует: 7.1-keywords
8. **Перенос строки и экранирование** (`map-escape`, start, lesson) — вводит: escape; требует: map-end
9. **Многострочный текст** (`map-multiline`, start, lesson) — вводит: triple-quote; требует: map-escape
10. **Повторение: Разделитель при выводе / Окончание вывода / Перенос строки и экранирование / Многострочный текст** (`map-review-003`, start, review) — вводит: —; требует: map-multiline, 7.1-keywords, map-end, map-escape
11. **Контрольная по модулю: Программа и последовательность команд** (`map-start-checkpoint`, start, checkpoint) — вводит: —; требует: map-review-003, 1.1-print, map-comments, map-error, map-traceback, 7.1-keywords, map-review-002, map-end, map-escape, map-multiline
12. **Переменная и присваивание** (`1.1-variables`, data, lesson) — вводит: assignment, variable; требует: map-start-checkpoint
13. **Правила имён** (`map-names`, data, lesson) — вводит: identifier; требует: 1.1-variables
14. **Целые числа** (`1.1-numbers`, data, lesson) — вводит: int-literal; требует: map-names
15. **Дробные числа** (`map-float`, data, lesson) — вводит: float-literal; требует: 1.1-numbers
16. **Повторение: Переменная и присваивание / Правила имён / Целые числа / Дробные числа** (`map-review-004`, data, review) — вводит: —; требует: map-float, 1.1-variables, map-names, 1.1-numbers
17. **Сложение и вычитание** (`map-add`, data, lesson) — вводит: add, subtract, abs; требует: map-review-004
18. **Умножение и деление** (`map-mul`, data, lesson) — вводит: multiply, divide; требует: map-add
19. **Приоритет операций** (`map-precedence`, data, lesson) — вводит: precedence; требует: map-mul
20. **Целочисленное деление** (`map-floor`, data, lesson) — вводит: floor-div; требует: map-precedence
21. **Повторение: Сложение и вычитание / Умножение и деление / Приоритет операций / Целочисленное деление** (`map-review-005`, data, review) — вводит: —; требует: map-floor, map-add, map-mul, map-precedence
22. **Остаток от деления** (`map-mod`, data, lesson) — вводит: modulo; требует: map-review-005
23. **Степень** (`map-power`, data, lesson) — вводит: power; требует: map-mod
24. **Склейка строк** (`1.1-strings`, data, lesson) — вводит: str-concat; требует: map-power
25. **Повтор строки** (`map-repeat`, data, lesson) — вводит: str-repeat; требует: 1.1-strings
26. **Повторение: Остаток от деления / Степень / Склейка строк / Повтор строки** (`map-review-006`, data, review) — вводит: —; требует: map-repeat, map-mod, map-power, 1.1-strings
27. **Длина строки** (`map-len`, data, lesson) — вводит: len; требует: map-review-006
28. **Индекс символа** (`map-index`, data, lesson) — вводит: string-index; требует: map-len
29. **Подстановка в f-строке** (`6.1-format`, data, lesson) — вводит: f-string; требует: map-index
30. **Ввод текста** (`map-input`, data, lesson) — вводит: input; требует: 6.1-format
31. **Повторение: Длина строки / Индекс символа / Подстановка в f-строке / Ввод текста** (`map-review-007`, data, review) — вводит: —; требует: map-input, map-len, map-index, 6.1-format
32. **Преобразование в целое число** (`1.1-types`, data, lesson) — вводит: int-call; требует: map-review-007
33. **Преобразование в дробное число** (`map-to-float`, data, lesson) — вводит: float-call; требует: 1.1-types
34. **Преобразование в текст** (`map-to-str`, data, lesson) — вводит: str-call; требует: map-to-float
35. **Несовместимые типы** (`map-type-error`, data, lesson) — вводит: type-error; требует: map-to-str
36. **Повторение: Преобразование в целое число / Преобразование в дробное число / Преобразование в текст / Несовместимые типы** (`map-review-008`, data, review) — вводит: —; требует: map-type-error, 1.1-types, map-to-float, map-to-str
37. **Контрольная по модулю: Переменная и присваивание** (`map-data-checkpoint`, data, checkpoint) — вводит: —; требует: map-review-008, 1.1-variables, map-names, 1.1-numbers, map-float, map-review-004, map-add, map-mul, map-precedence, map-floor, map-review-005, map-mod, map-power, 1.1-strings, map-repeat, map-review-006, map-len, map-index, 6.1-format, map-input, map-review-007, 1.1-types, map-to-float, map-to-str, map-type-error
38. **Истина и ложь** (`5.1-bool`, logic, lesson) — вводит: bool-literal; требует: map-data-checkpoint
39. **Сравнение значений** (`map-compare`, logic, lesson) — вводит: comparison, chained-comparison; требует: 5.1-bool
40. **Условие if** (`1.1-conditions`, logic, lesson) — вводит: if, indent; требует: map-compare
41. **Альтернативная ветка** (`map-else`, logic, lesson) — вводит: else, conditional-expression; требует: 1.1-conditions
42. **Повторение: Истина и ложь / Сравнение значений / Условие if / Альтернативная ветка** (`map-review-009`, logic, review) — вводит: —; требует: map-else, 5.1-bool, map-compare, 1.1-conditions
43. **Несколько веток** (`5.1-elif`, logic, lesson) — вводит: elif; требует: map-review-009
44. **Оба условия** (`map-and`, logic, lesson) — вводит: and; требует: 5.1-elif
45. **Хотя бы одно условие** (`map-or`, logic, lesson) — вводит: or; требует: map-and
46. **Отрицание условия** (`map-not`, logic, lesson) — вводит: not; требует: map-or
47. **Повторение: Несколько веток / Оба условия / Хотя бы одно условие / Отрицание условия** (`map-review-010`, logic, review) — вводит: —; требует: map-not, 5.1-elif, map-and, map-or
48. **Условие внутри условия** (`map-nested-if`, logic, lesson) — вводит: nested-if; требует: map-review-010
49. **Поиск фрагмента строки** (`map-in-str`, logic, lesson) — вводит: in-string; требует: map-nested-if
50. **Контрольная по модулю: Истина и ложь** (`map-logic-checkpoint`, logic, checkpoint) — вводит: —; требует: map-in-str, 5.1-bool, map-compare, 1.1-conditions, map-else, map-review-009, 5.1-elif, map-and, map-or, map-not, map-review-010, map-nested-if
51. **Повторение по условию** (`3.1-while`, loops, lesson) — вводит: while; требует: map-logic-checkpoint
52. **Последовательность чисел range** (`map-range`, loops, lesson) — вводит: range; требует: 3.1-while
53. **Обход последовательности for** (`1.1-loops`, loops, lesson) — вводит: for; требует: map-range
54. **Шаг диапазона** (`5.1-range`, loops, lesson) — вводит: range-step; требует: 1.1-loops
55. **Повторение: Повторение по условию / Последовательность чисел range / Обход последовательности for / Шаг диапазона** (`map-review-012`, loops, review) — вводит: —; требует: 5.1-range, 3.1-while, map-range, 1.1-loops
56. **Выход из цикла** (`5.1-break`, loops, lesson) — вводит: break; требует: map-review-012
57. **Пропуск итерации** (`map-continue`, loops, lesson) — вводит: continue; требует: 5.1-break
58. **Накопление суммы** (`map-sum-loop`, loops, lesson) — вводит: accumulator, sum; требует: map-continue
59. **Подсчёт совпадений** (`map-count-loop`, loops, lesson) — вводит: counter, augmented-assignment; требует: map-sum-loop
60. **Повторение: Выход из цикла / Пропуск итерации / Накопление суммы / Подсчёт совпадений** (`map-review-013`, loops, review) — вводит: —; требует: map-count-loop, 5.1-break, map-continue, map-sum-loop
61. **Поиск максимума** (`map-max-loop`, loops, lesson) — вводит: running-max; требует: map-review-013
62. **Поиск первого совпадения** (`map-find-loop`, loops, lesson) — вводит: linear-search; требует: map-max-loop
63. **Цикл внутри цикла** (`5.1-nested`, loops, lesson) — вводит: nested-loop; требует: map-find-loop
64. **Повторение: Поиск максимума / Поиск первого совпадения / Цикл внутри цикла** (`map-review-014`, loops, review) — вводит: —; требует: 5.1-nested, map-max-loop, map-find-loop
65. **Контрольная по модулю: Повторение по условию** (`map-loops-checkpoint`, loops, checkpoint) — вводит: —; требует: map-review-014, 3.1-while, map-range, 1.1-loops, 5.1-range, map-review-012, 5.1-break, map-continue, map-sum-loop, map-count-loop, map-review-013, map-max-loop, map-find-loop, 5.1-nested
66. **Список значений** (`1.1-lists`, collections, lesson) — вводит: list-literal, list-call; требует: map-loops-checkpoint
67. **Чтение элемента списка** (`map-list-index`, collections, lesson) — вводит: list-index; требует: 1.1-lists
68. **Замена элемента списка** (`map-list-write`, collections, lesson) — вводит: list-setitem; требует: map-list-index
69. **Срез последовательности** (`6.1-slice`, collections, lesson) — вводит: slice; требует: map-list-write
70. **Повторение: Список значений / Чтение элемента списка / Замена элемента списка / Срез последовательности** (`map-review-015`, collections, review) — вводит: —; требует: 6.1-slice, 1.1-lists, map-list-index, map-list-write
71. **Добавление элемента** (`map-append`, collections, lesson) — вводит: list.append; требует: map-review-015
72. **Удаление элемента** (`map-pop`, collections, lesson) — вводит: list.pop; требует: map-append
73. **Обход списка** (`map-list-loop`, collections, lesson) — вводит: list-iteration; требует: map-pop
74. **Кортеж** (`3.1-tuples`, collections, lesson) — вводит: tuple; требует: map-list-loop
75. **Повторение: Добавление элемента / Удаление элемента / Обход списка / Кортеж** (`map-review-016`, collections, review) — вводит: —; требует: 3.1-tuples, map-append, map-pop, map-list-loop
76. **Множество** (`3.1-sets`, collections, lesson) — вводит: set-literal, set-call, set-intersection; требует: map-review-016
77. **Добавление в множество** (`map-set-add`, collections, lesson) — вводит: set.add, set.update; требует: 3.1-sets
78. **Словарь** (`3.1-dict`, collections, lesson) — вводит: dict-literal, dict-call; требует: map-set-add
79. **Чтение по ключу** (`map-dict-get`, collections, lesson) — вводит: dict-index; требует: 3.1-dict
80. **Повторение: Множество / Добавление в множество / Словарь / Чтение по ключу** (`map-review-017`, collections, review) — вводит: —; требует: map-dict-get, 3.1-sets, map-set-add, 3.1-dict
81. **Запись по ключу** (`map-dict-write`, collections, lesson) — вводит: dict-setitem; требует: map-review-017
82. **Получение двух значений пары** (`map-pair-unpack`, collections, lesson) — вводит: pair-unpack; требует: map-dict-write
83. **Обход пар словаря** (`6.1-dictitems`, collections, lesson) — вводит: dict.items; требует: map-pair-unpack
84. **Вложенные коллекции** (`map-nested-data`, collections, lesson) — вводит: nested-data; требует: 6.1-dictitems
85. **Повторение: Запись по ключу / Получение двух значений пары / Обход пар словаря / Вложенные коллекции** (`map-review-018`, collections, review) — вводит: —; требует: map-nested-data, map-dict-write, map-pair-unpack, 6.1-dictitems
86. **Изменение регистра текста** (`6.1-methods`, collections, lesson) — вводит: str.lower, str.upper; требует: map-review-018
87. **Удаление крайних пробелов** (`map-strip`, collections, lesson) — вводит: str.strip; требует: 6.1-methods
88. **Разбиение текста** (`6.1-split`, collections, lesson) — вводит: str.split; требует: map-strip
89. **Соединение строк** (`map-join`, collections, lesson) — вводит: str.join; требует: 6.1-split
90. **Повторение: Изменение регистра текста / Удаление крайних пробелов / Разбиение текста / Соединение строк** (`map-review-019`, collections, review) — вводит: —; требует: map-join, 6.1-methods, map-strip, 6.1-split
91. **Сортировка в новый список** (`6.1-sort`, collections, lesson) — вводит: sorted; требует: map-review-019
92. **Сортировка на месте** (`map-list-sort`, collections, lesson) — вводит: list.sort; требует: 6.1-sort
93. **Номер элемента при обходе** (`5.1-enumerate`, collections, lesson) — вводит: enumerate; требует: map-list-sort
94. **Параллельный обход** (`5.1-zip`, collections, lesson) — вводит: zip; требует: 5.1-enumerate
95. **Повторение: Сортировка в новый список / Сортировка на месте / Номер элемента при обходе / Параллельный обход** (`map-review-020`, collections, review) — вводит: —; требует: 5.1-zip, 6.1-sort, map-list-sort, 5.1-enumerate
96. **Уникальность с сохранением порядка** (`6.1-dedup`, collections, lesson) — вводит: stable-dedup; требует: map-review-020
97. **Контрольная по модулю: Список значений** (`map-collections-checkpoint`, collections, checkpoint) — вводит: —; требует: 6.1-dedup, 1.1-lists, map-list-index, map-list-write, 6.1-slice, map-review-015, map-append, map-pop, map-list-loop, 3.1-tuples, map-review-016, 3.1-sets, map-set-add, 3.1-dict, map-dict-get, map-review-017, map-dict-write, map-pair-unpack, 6.1-dictitems, map-nested-data, map-review-018, 6.1-methods, map-strip, 6.1-split, map-join, map-review-019, 6.1-sort, map-list-sort, 5.1-enumerate, 5.1-zip, map-review-020
98. **Объявление и вызов функции** (`2.1-functions-intro`, functions, lesson) — вводит: def; требует: map-collections-checkpoint
99. **Параметры функции** (`map-parameters`, functions, lesson) — вводит: parameter; требует: 2.1-functions-intro
100. **Возврат результата** (`map-return`, functions, lesson) — вводит: return; требует: map-parameters
101. **Отсутствие результата** (`map-none`, functions, lesson) — вводит: None; требует: map-return
102. **Повторение: Объявление и вызов функции / Параметры функции / Возврат результата / Отсутствие результата** (`map-review-022`, functions, review) — вводит: —; требует: map-none, 2.1-functions-intro, map-parameters, map-return
103. **Значение параметра по умолчанию** (`7.1-defaults`, functions, lesson) — вводит: default-parameter; требует: map-review-022
104. **Локальные имена** (`7.1-scope`, functions, lesson) — вводит: local-scope; требует: 7.1-defaults
105. **Связь имени аргумента с параметром** (`map-kwargs-call`, functions, lesson) — вводит: keyword-binding; требует: 7.1-scope
106. **Произвольное число позиционных аргументов** (`7.1-args`, functions, lesson) — вводит: args; требует: map-kwargs-call
107. **Повторение: Значение параметра по умолчанию / Локальные имена / Связь имени аргумента с параметром / Произвольное число позиционных аргументов** (`map-review-023`, functions, review) — вводит: —; требует: 7.1-args, 7.1-defaults, 7.1-scope, map-kwargs-call
108. **Произвольное число именованных аргументов** (`map-kwargs`, functions, lesson) — вводит: kwargs; требует: map-review-023
109. **Строка документации** (`map-docstring`, functions, lesson) — вводит: docstring; требует: map-kwargs
110. **Короткая функция lambda** (`7.1-lambda`, functions, lesson) — вводит: lambda; требует: map-docstring
111. **Ключ сортировки** (`map-sort-key`, functions, lesson) — вводит: sort-key; требует: 7.1-lambda
112. **Повторение: Произвольное число именованных аргументов / Строка документации / Короткая функция lambda / Ключ сортировки** (`map-review-024`, functions, review) — вводит: —; требует: map-sort-key, map-kwargs, map-docstring, 7.1-lambda
113. **Списковое включение** (`3.1-comprehensions`, functions, lesson) — вводит: list-comprehension, generator-expression, all, any, map; требует: map-review-024
114. **Рекурсивный вызов** (`7.1-recursion`, functions, lesson) — вводит: recursion, nested-def; требует: 3.1-comprehensions
115. **Контрольная по модулю: Объявление и вызов функции** (`map-functions-checkpoint`, functions, checkpoint) — вводит: —; требует: 7.1-recursion, 2.1-functions-intro, map-parameters, map-return, map-none, map-review-022, 7.1-defaults, 7.1-scope, map-kwargs-call, 7.1-args, map-review-023, map-kwargs, map-docstring, 7.1-lambda, map-sort-key, map-review-024, 3.1-comprehensions
116. **Перехват исключения** (`3.1-exceptions`, reliability, lesson) — вводит: try, except; требует: map-functions-checkpoint
117. **Создание исключения** (`8.1-raise`, reliability, lesson) — вводит: raise; требует: 3.1-exceptions
118. **Гарантированное завершение** (`8.1-finally`, reliability, lesson) — вводит: finally; требует: 8.1-raise
119. **Подключение модуля** (`map-import`, reliability, lesson) — вводит: import, math.isqrt, collections.Counter; требует: 8.1-finally
120. **Повторение: Перехват исключения / Создание исключения / Гарантированное завершение / Подключение модуля** (`map-review-026`, reliability, review) — вводит: —; требует: map-import, 3.1-exceptions, 8.1-raise, 8.1-finally
121. **Открытие файла** (`map-open`, reliability, lesson) — вводит: open; требует: map-review-026
122. **Чтение файла** (`map-file-read`, reliability, lesson) — вводит: file.read; требует: map-open
123. **Запись файла** (`map-file-write`, reliability, lesson) — вводит: file.write; требует: map-file-read
124. **Закрытие файла через with** (`8.1-files`, reliability, lesson) — вводит: with; требует: map-file-write
125. **Повторение: Открытие файла / Чтение файла / Запись файла / Закрытие файла через with** (`map-review-027`, reliability, review) — вводит: —; требует: 8.1-files, map-open, map-file-read, map-file-write
126. **Чтение и запись JSON** (`8.1-json`, reliability, lesson) — вводит: json; требует: map-review-027
127. **Чтение и запись CSV** (`8.1-csv`, reliability, lesson) — вводит: csv, io.StringIO, csv.DictReader; требует: 8.1-json
128. **Недели календарного месяца** (`map-calendar`, reliability, lesson) — вводит: calendar, calendar-api; требует: 8.1-csv
129. **Сравнение текста без регистра** (`map-casefold`, reliability, lesson) — вводит: str.casefold; требует: map-calendar
130. **Повторение: Чтение и запись JSON / Чтение и запись CSV / Недели календарного месяца / Сравнение текста без регистра** (`map-review-028`, reliability, review) — вводит: —; требует: map-casefold, 8.1-json, 8.1-csv, map-calendar
131. **Контрольная по модулю: Перехват исключения** (`4.1-checkpoint`, reliability, checkpoint) — вводит: —; требует: 3.1-exceptions, 8.1-raise, 8.1-finally, map-import, map-review-026, map-open, map-file-read, map-file-write, 8.1-files, map-review-027, 8.1-json, 8.1-csv, map-calendar, map-casefold, map-review-028
132. **Мини-проект: учёт покупок в файле** (`map-basic-project`, reliability, project) — вводит: —; требует: 4.1-checkpoint
133. **Ширина поля f-строки** (`map-format-width`, function-practice, lesson) — вводит: format-width; требует: map-basic-project
134. **Случайный выбор** (`map-random`, function-practice, lesson) — вводит: random; требует: map-format-width
135. **Доля успешных испытаний** (`map-probability`, function-practice, lesson) — вводит: trial-rate; требует: map-random
136. **Повторение: Ширина поля f-строки / Случайный выбор / Доля успешных испытаний** (`map-review-029`, function-practice, review) — вводит: —; требует: map-probability, map-format-width, map-random
137. **Контрольная по модулю: Ширина поля f-строки** (`map-function-practice-checkpoint`, function-practice, checkpoint) — вводит: —; требует: map-format-width, map-random, map-probability, map-review-029
138. **Распаковка последовательности** (`idiom-unpack`, idioms, lesson) — вводит: extended-unpack; требует: map-function-practice-checkpoint
139. **Распаковка со звёздочкой** (`map-star-unpack`, idioms, lesson) — вводит: star-unpack; требует: idiom-unpack
140. **Ссылки на один объект** (`idiom-mutable`, idioms, lesson) — вводит: aliasing; требует: map-star-unpack
141. **Изменяемые объекты** (`map-mutability`, idioms, lesson) — вводит: mutability; требует: idiom-mutable
142. **Повторение: Распаковка последовательности / Распаковка со звёздочкой / Ссылки на один объект / Изменяемые объекты** (`map-review-030`, idioms, review) — вводит: —; требует: map-mutability, idiom-unpack, map-star-unpack, idiom-mutable
143. **Идентичность и равенство** (`map-identity`, idioms, lesson) — вводит: identity, is; требует: map-review-030
144. **Символы Unicode** (`idiom-unicode`, idioms, lesson) — вводит: unicode; требует: map-identity
145. **Кодирование и декодирование байтов** (`map-bytes`, idioms, lesson) — вводит: bytes-codec; требует: idiom-unicode
146. **Поверхностная копия** (`map-copy`, idioms, lesson) — вводит: shallow-copy; требует: map-bytes
147. **Повторение: Идентичность и равенство / Символы Unicode / Кодирование и декодирование байтов / Поверхностная копия** (`map-review-031`, idioms, review) — вводит: —; требует: map-copy, map-identity, idiom-unicode, map-bytes
148. **Словарное включение** (`map-dict-comp`, idioms, lesson) — вводит: dict-comprehension; требует: map-review-031
149. **Множественное включение** (`map-set-comp`, idioms, lesson) — вводит: set-comprehension; требует: map-dict-comp
150. **Код символа** (`map-ord`, idioms, lesson) — вводит: ord; требует: map-set-comp
151. **Символ по коду** (`map-chr`, idioms, lesson) — вводит: chr; требует: map-ord
152. **Повторение: Словарное включение / Множественное включение / Код символа / Символ по коду** (`map-review-032`, idioms, review) — вводит: —; требует: map-chr, map-dict-comp, map-set-comp, map-ord
153. **Представление числа в другой системе** (`map-base-format`, idioms, lesson) — вводит: bin, hex, format-base; требует: map-review-032
154. **Дата и время** (`map-datetime`, idioms, lesson) — вводит: datetime; требует: map-base-format
155. **Пауза при локальном запуске** (`map-time`, idioms, lesson) — вводит: time.sleep; требует: map-datetime
156. **Повторение: Представление числа в другой системе / Дата и время / Пауза при локальном запуске** (`map-review-033`, idioms, review) — вводит: —; требует: map-time, map-base-format, map-datetime
157. **Контрольная по модулю: Распаковка последовательности** (`map-idioms-checkpoint`, idioms, checkpoint) — вводит: —; требует: idiom-unpack, map-star-unpack, idiom-mutable, map-mutability, map-review-030, map-identity, idiom-unicode, map-bytes, map-copy, map-review-031, map-dict-comp, map-set-comp, map-ord, map-chr, map-review-032, map-base-format, map-datetime, map-time, map-review-033
158. **Объявление класса** (`9.1-class`, objects, lesson) — вводит: class; требует: map-idioms-checkpoint
159. **Создание экземпляра** (`map-instance`, objects, lesson) — вводит: instance; требует: 9.1-class
160. **Инициализация экземпляра** (`map-init`, objects, lesson) — вводит: __init__; требует: map-instance
161. **Методы экземпляра** (`9.1-methods`, objects, lesson) — вводит: Методы экземпляра; требует: map-init
162. **Повторение: Объявление класса / Создание экземпляра / Инициализация экземпляра / Методы экземпляра** (`map-review-034`, objects, review) — вводит: —; требует: 9.1-methods, 9.1-class, map-instance, map-init
163. **Композиция объектов** (`9.1-composition`, objects, lesson) — вводит: Композиция объектов; требует: map-review-034
164. **Наследование** (`9.1-inherit`, objects, lesson) — вводит: Наследование; требует: 9.1-composition
165. **Вызов родительского метода** (`map-super`, objects, lesson) — вводит: super; требует: 9.1-inherit
166. **Замыкание** (`advanced-closures`, objects, lesson) — вводит: closure; требует: map-super
167. **Повторение: Композиция объектов / Наследование / Вызов родительского метода / Замыкание** (`map-review-035`, objects, review) — вводит: —; требует: advanced-closures, 9.1-composition, 9.1-inherit, map-super
168. **Изменение имени внешней функции** (`map-nonlocal`, objects, lesson) — вводит: nonlocal; требует: map-review-035
169. **Декораторы** (`10.1-decorator`, objects, lesson) — вводит: Декораторы; требует: map-nonlocal
170. **Свойства property** (`9.1-property`, objects, lesson) — вводит: Свойства property; требует: 10.1-decorator
171. **Специальные методы** (`9.1-dunder`, objects, lesson) — вводит: Специальные методы; требует: 9.1-property
172. **Повторение: Изменение имени внешней функции / Декораторы / Свойства property / Специальные методы** (`map-review-036`, objects, review) — вводит: —; требует: 9.1-dunder, map-nonlocal, 10.1-decorator, 9.1-property
173. **Аннотации типов** (`advanced-typing`, objects, lesson) — вводит: Аннотации типов; требует: map-review-036
174. **Dataclass** (`9.1-dataclass`, objects, lesson) — вводит: Dataclass; требует: advanced-typing
175. **Протоколы и утиная типизация** (`advanced-protocol`, objects, lesson) — вводит: Протоколы и утиная типизация; требует: 9.1-dataclass
176. **Структурное сопоставление match** (`advanced-match`, objects, lesson) — вводит: Структурное сопоставление match; требует: advanced-protocol
177. **Повторение: Аннотации типов / Dataclass / Протоколы и утиная типизация / Структурное сопоставление match** (`map-review-037`, objects, review) — вводит: —; требует: advanced-match, advanced-typing, 9.1-dataclass, advanced-protocol
178. **Контрольная по модулю: Объявление класса** (`map-objects-checkpoint`, objects, checkpoint) — вводит: —; требует: map-review-037, 9.1-class, map-instance, map-init, 9.1-methods, map-review-034, 9.1-composition, 9.1-inherit, map-super, advanced-closures, map-review-035, map-nonlocal, 10.1-decorator, 9.1-property, 9.1-dunder, map-review-036, advanced-typing, 9.1-dataclass, advanced-protocol, advanced-match
179. **Итераторы** (`10.1-iter`, execution, lesson) — вводит: Итераторы; требует: map-objects-checkpoint
180. **Генератор с yield** (`10.1-generator`, execution, lesson) — вводит: yield; требует: 10.1-iter
181. **Корутина async def** (`advanced-async`, execution, lesson) — вводит: async-def; требует: 10.1-generator
182. **Ожидание результата** (`map-await`, execution, lesson) — вводит: await; требует: advanced-async
183. **Повторение: Итераторы / Генератор с yield / Корутина async def / Ожидание результата** (`map-review-038`, execution, review) — вводит: —; требует: map-await, 10.1-iter, 10.1-generator, advanced-async
184. **Конкурентное выполнение** (`advanced-concurrency`, execution, lesson) — вводит: concurrency; требует: map-review-038
185. **Параллельное выполнение** (`map-parallel`, execution, lesson) — вводит: parallelism; требует: advanced-concurrency
186. **Контрольная по модулю: Итераторы** (`map-execution-checkpoint`, execution, checkpoint) — вводит: —; требует: map-parallel, 10.1-iter, 10.1-generator, advanced-async, map-await, map-review-038, advanced-concurrency
187. **Сложность алгоритмов** (`10.1-complexity`, algorithms, lesson) — вводит: Сложность алгоритмов; требует: map-execution-checkpoint
188. **Стек** (`10.1-stack`, algorithms, lesson) — вводит: Стек; требует: 10.1-complexity
189. **Очередь** (`10.1-queue`, algorithms, lesson) — вводит: Очередь, collections.deque; требует: 10.1-stack
190. **Сложная задача: двоичный поиск** (`4.1-search`, algorithms, lesson) — вводит: Сложная задача: двоичный поиск; требует: 10.1-queue
191. **Повторение: Сложность алгоритмов / Стек / Очередь / Сложная задача: двоичный поиск** (`map-review-040`, algorithms, review) — вводит: —; требует: 4.1-search, 10.1-complexity, 10.1-stack, 10.1-queue
192. **Координаты и соседи сетки** (`map-grid`, algorithms, lesson) — вводит: grid-neighbors; требует: map-review-040
193. **Обход в ширину** (`map-bfs`, algorithms, lesson) — вводит: bfs; требует: map-grid
194. **Обход в глубину** (`map-dfs`, algorithms, lesson) — вводит: dfs; требует: map-bfs
195. **Повторение: Координаты и соседи сетки / Обход в ширину / Обход в глубину** (`map-review-041`, algorithms, review) — вводит: —; требует: map-dfs, map-grid, map-bfs
196. **Контрольная по модулю: Сложность алгоритмов** (`map-algorithms-checkpoint`, algorithms, checkpoint) — вводит: —; требует: 10.1-complexity, 10.1-stack, 10.1-queue, 4.1-search, map-review-040, map-grid, map-bfs, map-dfs, map-review-041
197. **Мини-проект: поиск маршрута в сетке** (`map-advanced-project`, algorithms, project) — вводит: —; требует: map-algorithms-checkpoint
198. **Чистые функции** (`7.1-pure`, testing, lesson) — вводит: Чистые функции; требует: map-advanced-project
199. **Проверки assert** (`8.1-assert`, testing, lesson) — вводит: Проверки assert, assert; требует: 7.1-pure
200. **Четыре в ряд** (`workshop-connect`, testing, project) — вводит: —; требует: map-review-041, map-grid, 5.1-nested, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions, map-nested-data
201. **Поиск выхода из лабиринта** (`workshop-maze`, testing, project) — вводит: —; требует: workshop-connect, map-bfs, 10.1-queue, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-pair-unpack, map-set-add, map-grid
202. **Клеточный автомат** (`workshop-life`, testing, project) — вводит: —; требует: workshop-maze, map-grid, map-dict-write, 3.1-sets, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-import, 3.1-comprehensions, map-set-comp, 6.1-dictitems
203. **Заливка области** (`workshop-flood`, testing, project) — вводит: —; требует: workshop-life, map-dfs, map-grid, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-bfs, 10.1-queue, map-set-add
204. **Проверка Sudoku** (`workshop-sudoku`, testing, project) — вводит: —; требует: workshop-flood, map-grid, 3.1-sets, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions, map-set-comp, map-star-unpack, 5.1-zip, map-nested-data
205. **Ханойская башня** (`workshop-hanoi`, testing, project) — вводит: —; требует: workshop-sudoku, 7.1-recursion, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-tuples
206. **Шифр со сдвигом** (`workshop-shift`, testing, project) — вводит: —; требует: map-review-033, map-ord, map-chr, map-mod, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-join, 3.1-comprehensions, map-else
207. **Конвертер систем счисления** (`workshop-bases`, testing, project) — вводит: —; требует: workshop-shift, map-base-format, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-dict
208. **Текстовый таймер** (`workshop-countdown`, testing, project) — вводит: —; требует: workshop-bases, map-format-width, map-floor, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 5.1-range, 3.1-comprehensions, 6.1-slice
209. **Цифровые часы** (`workshop-clock`, testing, project) — вводит: —; требует: workshop-countdown, map-datetime, map-format-width, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul
210. **Сдвиг плиток** (`workshop-tiles`, testing, project) — вводит: —; требует: workshop-clock, map-copy, map-list-write, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions, 3.1-while, map-append, map-list-index, map-count-loop
211. **Угадай число** (`workshop-guess`, testing, project) — вводит: —; требует: map-review-029, map-return, map-list-loop, 5.1-break, 2.1-functions-intro, map-parameters, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-else, map-append
212. **Логическая игра с подсказками** (`workshop-clues`, testing, project) — вводит: —; требует: workshop-guess, map-index, map-in-str, 3.1-tuples, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 5.1-zip, map-sum-loop, 3.1-comprehensions, 3.1-sets
213. **Пиксельный текст** (`workshop-bitmap`, testing, project) — вводит: —; требует: workshop-clues, map-mod, map-len, 5.1-nested, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-add, map-mul, 5.1-enumerate, map-join, 3.1-comprehensions, map-else
214. **Генератор узоров** (`workshop-diamond`, testing, project) — вводит: —; требует: workshop-bitmap, map-repeat, 5.1-range, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions
215. **Таблица умножения** (`workshop-table`, testing, project) — вводит: —; требует: workshop-diamond, map-nested-data, 5.1-nested, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions
216. **Исследователь последовательности** (`workshop-collatz`, testing, project) — вводит: —; требует: workshop-table, 3.1-while, map-mod, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 5.1-break, map-floor, map-else, map-append
217. **Поиск делителей** (`workshop-factors`, testing, project) — вводит: —; требует: workshop-collatz, map-mod, 6.1-sort, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-import, map-set-add, map-floor
218. **Генератор Фибоначчи** (`workshop-fib`, testing, project) — вводит: —; требует: workshop-factors, map-append, map-sum-loop, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-pair-unpack
219. **Исследователь простых чисел** (`workshop-primes`, testing, project) — вводит: —; требует: workshop-fib, map-mod, map-find-loop, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-import, 3.1-comprehensions
220. **Камень, ножницы, бумага** (`workshop-rps`, testing, project) — вводит: —; требует: workshop-primes, map-and, 5.1-elif, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-dict-get, map-else
221. **Игра с угадыванием слова** (`workshop-word`, testing, project) — вводит: —; требует: workshop-rps, map-in-str, map-join, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions, map-else, 3.1-sets
222. **Индикатор выполнения** (`workshop-progress`, testing, project) — вводит: —; требует: workshop-word, map-floor, map-repeat, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul
223. **Статистика бросков** (`workshop-histogram`, testing, project) — вводит: —; требует: workshop-progress, map-dict-write, map-count-loop, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-import, 3.1-comprehensions, 3.1-dict, map-pair-unpack
224. **Симулятор стратегии выбора** (`workshop-monty`, testing, project) — вводит: —; требует: workshop-histogram, map-pair-unpack, map-probability, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-sum-loop, 3.1-comprehensions
225. **Симуляция дней рождения** (`workshop-birthday`, testing, project) — вводит: —; требует: workshop-monty, 3.1-sets, map-probability, map-random, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-sum-loop, 3.1-comprehensions, map-else
226. **Разбор записи броска кубиков** (`workshop-dice`, testing, project) — вводит: —; требует: workshop-birthday, 6.1-split, 1.1-types, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-comprehensions, 6.1-methods, 8.1-raise, 3.1-exceptions, map-pair-unpack
227. **Крестики-нолики** (`workshop-tic`, testing, project) — вводит: —; требует: workshop-dice, map-list-index, map-none, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, 3.1-tuples, map-pair-unpack, map-identity
228. **CSV-каталог** (`workshop-catalog`, testing, project) — вводит: —; требует: map-review-028, 8.1-csv, map-casefold, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-none
229. **Генератор календаря** (`workshop-calendar`, testing, project) — вводит: —; требует: workshop-catalog, map-calendar, 2.1-functions-intro, map-parameters, map-return, 8.1-assert, 1.1-print, 1.1-variables, 1.1-numbers, map-compare, 1.1-lists, 5.1-bool, 1.1-conditions, 1.1-loops, map-range, map-len, map-add, map-mul, map-sum-loop, 3.1-comprehensions
230. **Граничные случаи** (`8.1-edge`, testing, lesson) — вводит: Граничные случаи; требует: 8.1-assert
231. **Первый тест pytest** (`map-pytest`, testing, lesson) — вводит: pytest; требует: 8.1-edge
232. **Повторение: Чистые функции / Проверки assert / Граничные случаи / Первый тест pytest** (`map-review-042`, testing, review) — вводит: —; требует: map-pytest, 7.1-pure, 8.1-assert, 8.1-edge
233. **TDD: красный, зелёный, рефакторинг** (`quality-tdd`, testing, lesson) — вводит: TDD: красный, зелёный, рефакторинг; требует: map-review-042
234. **Рефакторинг и тестируемость** (`quality-refactor`, testing, lesson) — вводит: Рефакторинг и тестируемость; требует: quality-tdd
235. **Проект: анализ расходов** (`4.1-budget`, testing, project) — вводит: —; требует: quality-refactor
236. **Контрольная по модулю: Чистые функции** (`map-testing-checkpoint`, testing, checkpoint) — вводит: —; требует: 4.1-budget, 7.1-pure, 8.1-assert, 8.1-edge, map-pytest, map-review-042, quality-tdd, quality-refactor
237. **Проект: анализ текста** (`10.1-project`, testing, project) — вводит: —; требует: map-testing-checkpoint
238. **Чтение traceback** (`tool-traceback`, tool-environment, lesson) — вводит: Чтение traceback; требует: 10.1-project
239. **Минимальный воспроизводимый пример** (`tool-repro`, tool-environment, lesson) — вводит: Минимальный воспроизводимый пример; требует: tool-traceback
240. **Пути и рабочая директория** (`tool-paths`, tool-environment, lesson) — вводит: Пути и рабочая директория; требует: tool-repro
241. **Аргументы командной строки** (`tool-cli`, tool-environment, lesson) — вводит: Аргументы командной строки; требует: tool-paths
242. **Повторение: Чтение traceback / Минимальный воспроизводимый пример / Пути и рабочая директория / Аргументы командной строки** (`map-review-044`, tool-environment, review) — вводит: —; требует: tool-cli, tool-traceback, tool-repro, tool-paths
243. **Виртуальные окружения** (`tool-venv`, tool-environment, lesson) — вводит: Виртуальные окружения; требует: map-review-044
244. **Переменные окружения** (`tool-env`, tool-environment, lesson) — вводит: Переменные окружения; требует: tool-venv
245. **Контрольная по модулю: Чтение traceback** (`map-tool-environment-checkpoint`, tool-environment, checkpoint) — вводит: —; требует: tool-env, tool-traceback, tool-repro, tool-paths, tool-cli, map-review-044, tool-venv
246. **Осмысленные имена** (`tool-naming`, tool-quality, lesson) — вводит: Осмысленные имена; требует: map-tool-environment-checkpoint
247. **PEP 8 и Black** (`tool-format`, tool-quality, lesson) — вводит: PEP 8 и Black; требует: tool-naming
248. **Дублирование и магические числа** (`tool-smells`, tool-quality, lesson) — вводит: Дублирование и магические числа; требует: tool-format
249. **Логирование вместо случайных print** (`tool-logging`, tool-quality, lesson) — вводит: Логирование вместо случайных print; требует: tool-smells
250. **Повторение: Осмысленные имена / PEP 8 и Black / Дублирование и магические числа / Логирование вместо случайных print** (`map-review-046`, tool-quality, review) — вводит: —; требует: tool-logging, tool-naming, tool-format, tool-smells
251. **Pythonic обход коллекций** (`tool-pythonic`, tool-quality, lesson) — вводит: Pythonic обход коллекций; требует: map-review-046
252. **Ловушки изменяемых объектов** (`tool-gotchas`, tool-quality, lesson) — вводит: Ловушки изменяемых объектов; требует: tool-pythonic
253. **Контракт функции** (`tool-functions`, tool-quality, lesson) — вводит: Контракт функции; требует: tool-gotchas
254. **Docstring и аннотации** (`tool-docs`, tool-quality, lesson) — вводит: Docstring и аннотации; требует: tool-functions
255. **Повторение: Pythonic обход коллекций / Ловушки изменяемых объектов / Контракт функции / Docstring и аннотации** (`map-review-047`, tool-quality, review) — вводит: —; требует: tool-docs, tool-pythonic, tool-gotchas, tool-functions
256. **Контрольная по модулю: Осмысленные имена** (`map-tool-quality-checkpoint`, tool-quality, checkpoint) — вводит: —; требует: map-review-047, tool-naming, tool-format, tool-smells, tool-logging, map-review-046, tool-pythonic, tool-gotchas, tool-functions, tool-docs
257. **Git: рабочее дерево и коммиты** (`tool-git`, tool-workflow, lesson) — вводит: Git: рабочее дерево и коммиты; требует: map-tool-quality-checkpoint
258. **Git: ветки и ревью** (`tool-branches`, tool-workflow, lesson) — вводит: Git: ветки и ревью; требует: tool-git
259. **Измерение производительности** (`tool-performance`, tool-workflow, lesson) — вводит: Измерение производительности; требует: tool-branches
260. **Ревью и рефакторинг** (`tool-review`, tool-workflow, lesson) — вводит: Ревью и рефакторинг; требует: tool-performance
261. **Повторение: Git: рабочее дерево и коммиты / Git: ветки и ревью / Измерение производительности / Ревью и рефакторинг** (`map-review-048`, tool-workflow, review) — вводит: —; требует: tool-review, tool-git, tool-branches, tool-performance
262. **Контрольная по модулю: Git: рабочее дерево и коммиты** (`map-tool-workflow-checkpoint`, tool-workflow, checkpoint) — вводит: —; требует: map-review-048, tool-git, tool-branches, tool-performance, tool-review
263. **Мини-проект: оформление и диагностика утилиты** (`map-tools-project`, tool-workflow, project) — вводит: —; требует: map-tool-workflow-checkpoint
264. **SELECT и проекция** (`sql-select`, sql-read, lesson) — вводит: SELECT и проекция; требует: map-tools-project
265. **Фильтрация WHERE** (`sql-where`, sql-read, lesson) — вводит: Фильтрация WHERE; требует: sql-select
266. **Порядок строк ORDER BY** (`sql-order`, sql-read, lesson) — вводит: sql.order; требует: sql-where
267. **Ограничение числа строк** (`map-sql-limit`, sql-read, lesson) — вводит: sql.limit; требует: sql-order
268. **Повторение: SELECT и проекция / Фильтрация WHERE / Порядок строк ORDER BY / Ограничение числа строк** (`map-review-049`, sql-read, review) — вводит: —; требует: map-sql-limit, sql-select, sql-where, sql-order
269. **Поиск LIKE** (`sql-like`, sql-read, lesson) — вводит: Поиск LIKE; требует: map-review-049
270. **DISTINCT** (`sql-distinct`, sql-read, lesson) — вводит: DISTINCT; требует: sql-like
271. **Подсчёт строк COUNT** (`sql-count`, sql-read, lesson) — вводит: sql.count; требует: sql-distinct
272. **Сумма значений** (`map-sql-sum`, sql-read, lesson) — вводит: sql.sum; требует: sql-count
273. **Повторение: Поиск LIKE / DISTINCT / Подсчёт строк COUNT / Сумма значений** (`map-review-050`, sql-read, review) — вводит: —; требует: map-sql-sum, sql-like, sql-distinct, sql-count
274. **GROUP BY** (`sql-group`, sql-read, lesson) — вводит: GROUP BY; требует: map-review-050
275. **HAVING и фильтрация групп** (`sql-having`, sql-read, lesson) — вводит: HAVING и фильтрация групп; требует: sql-group
276. **Контрольная по модулю: SELECT и проекция** (`map-sql-read-checkpoint`, sql-read, checkpoint) — вводит: —; требует: sql-having, sql-select, sql-where, sql-order, map-sql-limit, map-review-049, sql-like, sql-distinct, sql-count, map-sql-sum, map-review-050, sql-group
277. **NULL и IS NULL** (`sql-null`, sql-relations, lesson) — вводит: NULL и IS NULL; требует: map-sql-read-checkpoint
278. **INNER JOIN** (`sql-join`, sql-relations, lesson) — вводит: INNER JOIN; требует: sql-null
279. **LEFT JOIN и отсутствующие связи** (`sql-left-join`, sql-relations, lesson) — вводит: LEFT JOIN и отсутствующие связи; требует: sql-join
280. **Подзапросы** (`sql-subquery`, sql-relations, lesson) — вводит: Подзапросы; требует: sql-left-join
281. **Повторение: NULL и IS NULL / INNER JOIN / LEFT JOIN и отсутствующие связи / Подзапросы** (`map-review-052`, sql-relations, review) — вводит: —; требует: sql-subquery, sql-null, sql-join, sql-left-join
282. **Параметризованные запросы** (`sql-params`, sql-relations, lesson) — вводит: Параметризованные запросы; требует: map-review-052
283. **Контрольная по модулю: NULL и IS NULL** (`map-sql-relations-checkpoint`, sql-relations, checkpoint) — вводит: —; требует: sql-params, sql-null, sql-join, sql-left-join, sql-subquery, map-review-052
284. **Первичный ключ** (`sql-constraints`, sql-write, lesson) — вводит: sql.primary-key; требует: map-sql-relations-checkpoint
285. **Ограничение CHECK** (`map-sql-check`, sql-write, lesson) — вводит: sql.check; требует: sql-constraints
286. **INSERT и идентификаторы** (`sql-insert`, sql-write, lesson) — вводит: INSERT и идентификаторы; требует: map-sql-check
287. **Изменение строк UPDATE** (`sql-update`, sql-write, lesson) — вводит: sql.update; требует: sql-insert
288. **Повторение: Первичный ключ / Ограничение CHECK / INSERT и идентификаторы / Изменение строк UPDATE** (`map-review-054`, sql-write, review) — вводит: —; требует: sql-update, sql-constraints, map-sql-check, sql-insert
289. **Удаление строк** (`map-sql-delete`, sql-write, lesson) — вводит: sql.delete; требует: map-review-054
290. **Транзакции и rollback** (`sql-transactions`, sql-write, lesson) — вводит: Транзакции и rollback; требует: map-sql-delete
291. **Индексы и план запроса** (`sql-indexes`, sql-write, lesson) — вводит: Индексы и план запроса; требует: sql-transactions
292. **Повторение: Удаление строк / Транзакции и rollback / Индексы и план запроса** (`map-review-055`, sql-write, review) — вводит: —; требует: sql-indexes, map-sql-delete, sql-transactions
293. **Контрольная по модулю: Первичный ключ** (`map-sql-write-checkpoint`, sql-write, checkpoint) — вводит: —; требует: map-review-055, sql-constraints, map-sql-check, sql-insert, sql-update, map-review-054, map-sql-delete, sql-transactions, sql-indexes
294. **Мини-проект: каталог книг в базе данных** (`map-sql-project`, sql-write, project) — вводит: —; требует: map-sql-write-checkpoint
295. **Запрос HTTP** (`api-http`, api-foundation, lesson) — вводит: http.request; требует: map-sql-project
296. **Ответ HTTP** (`map-http-response`, api-foundation, lesson) — вводит: http.response; требует: api-http
297. **Статусы HTTP** (`api-status`, api-foundation, lesson) — вводит: Статусы HTTP; требует: map-http-response
298. **Ресурс REST** (`api-rest`, api-foundation, lesson) — вводит: rest-resource; требует: api-status
299. **Повторение: Запрос HTTP / Ответ HTTP / Статусы HTTP / Ресурс REST** (`map-review-056`, api-foundation, review) — вводит: —; требует: api-rest, api-http, map-http-response, api-status
300. **Операции CRUD** (`map-crud`, api-foundation, lesson) — вводит: crud; требует: map-review-056
301. **Запуск FastAPI** (`api-setup`, api-foundation, lesson) — вводит: fastapi-app; требует: map-crud
302. **Сервер Uvicorn** (`map-uvicorn`, api-foundation, lesson) — вводит: uvicorn; требует: api-setup
303. **Первый маршрут GET** (`api-route`, api-foundation, lesson) — вводит: Первый маршрут GET; требует: map-uvicorn
304. **Повторение: Операции CRUD / Запуск FastAPI / Сервер Uvicorn / Первый маршрут GET** (`map-review-057`, api-foundation, review) — вводит: —; требует: api-route, map-crud, api-setup, map-uvicorn
305. **Параметры пути** (`api-path`, api-foundation, lesson) — вводит: Параметры пути; требует: map-review-057
306. **Query-параметры** (`api-query`, api-foundation, lesson) — вводит: Query-параметры; требует: api-path
307. **Pydantic и модели данных** (`api-models`, api-foundation, lesson) — вводит: Pydantic и модели данных; требует: api-query
308. **JSON и тело POST** (`api-body`, api-foundation, lesson) — вводит: JSON и тело POST; требует: api-models
309. **Повторение: Параметры пути / Query-параметры / Pydantic и модели данных / JSON и тело POST** (`map-review-058`, api-foundation, review) — вводит: —; требует: api-body, api-path, api-query, api-models
310. **Модель ответа и фильтрация полей** (`api-response`, api-foundation, lesson) — вводит: Модель ответа и фильтрация полей; требует: map-review-058
311. **OpenAPI и Swagger UI** (`api-openapi`, api-foundation, lesson) — вводит: OpenAPI и Swagger UI; требует: api-response
312. **Контрольная по модулю: Запрос HTTP** (`map-api-foundation-checkpoint`, api-foundation, checkpoint) — вводит: —; требует: api-openapi, api-http, map-http-response, api-status, api-rest, map-review-056, map-crud, api-setup, map-uvicorn, api-route, map-review-057, api-path, api-query, api-models, api-body, map-review-058, api-response
313. **Ограничения полей** (`api-validation`, api-structure, lesson) — вводит: Ограничения полей; требует: map-api-foundation-checkpoint
314. **Depends и внедрение зависимостей** (`api-dependency`, api-structure, lesson) — вводит: Depends и внедрение зависимостей; требует: api-validation
315. **APIRouter и организация маршрутов** (`api-routers`, api-structure, lesson) — вводит: APIRouter и организация маршрутов; требует: api-dependency
316. **Пагинация и лимиты** (`api-pagination`, api-structure, lesson) — вводит: Пагинация и лимиты; требует: api-routers
317. **Повторение: Ограничения полей / Depends и внедрение зависимостей / APIRouter и организация маршрутов / Пагинация и лимиты** (`map-review-060`, api-structure, review) — вводит: —; требует: api-pagination, api-validation, api-dependency, api-routers
318. **Фильтрация и сортировка API** (`api-sorting`, api-structure, lesson) — вводит: Фильтрация и сортировка API; требует: map-review-060
319. **Сервисный слой** (`api-service`, api-structure, lesson) — вводит: Сервисный слой; требует: api-sorting
320. **Слой данных и Repository** (`api-repository`, api-structure, lesson) — вводит: Слой данных и Repository; требует: api-service
321. **HTTPException и доменные ошибки** (`api-errors`, api-structure, lesson) — вводит: HTTPException и доменные ошибки; требует: api-repository
322. **Повторение: Фильтрация и сортировка API / Сервисный слой / Слой данных и Repository / HTTPException и доменные ошибки** (`map-review-061`, api-structure, review) — вводит: —; требует: api-errors, api-sorting, api-service, api-repository
323. **Контрольная по модулю: Ограничения полей** (`map-api-structure-checkpoint`, api-structure, checkpoint) — вводит: —; требует: map-review-061, api-validation, api-dependency, api-routers, api-pagination, map-review-060, api-sorting, api-service, api-repository, api-errors
324. **async/await в маршрутах** (`api-async`, api-production, lesson) — вводит: async/await в маршрутах; требует: map-api-structure-checkpoint
325. **Аутентификация: кто пользователь** (`api-authn`, api-production, lesson) — вводит: Аутентификация: кто пользователь; требует: api-async
326. **Авторизация и права доступа** (`api-authz`, api-production, lesson) — вводит: Авторизация и права доступа; требует: api-authn
327. **Политика CORS** (`api-cors`, api-production, lesson) — вводит: cors; требует: api-authz
328. **Повторение: async/await в маршрутах / Аутентификация: кто пользователь / Авторизация и права доступа / Политика CORS** (`map-review-062`, api-production, review) — вводит: —; требует: api-cors, api-async, api-authn, api-authz
329. **Промежуточный обработчик** (`map-middleware`, api-production, lesson) — вводит: middleware; требует: map-review-062
330. **Тестирование API через TestClient** (`api-pytest`, api-production, lesson) — вводит: Тестирование API через TestClient; требует: map-middleware
331. **Тестовые зависимости и подмены** (`api-overrides`, api-production, lesson) — вводит: Тестовые зависимости и подмены; требует: api-pytest
332. **Журналы и наблюдаемость** (`api-logging`, api-production, lesson) — вводит: Журналы и наблюдаемость; требует: api-overrides
333. **Повторение: Промежуточный обработчик / Тестирование API через TestClient / Тестовые зависимости и подмены / Журналы и наблюдаемость** (`map-review-063`, api-production, review) — вводит: —; требует: api-logging, map-middleware, api-pytest, api-overrides
334. **Файлы и ограничения загрузки** (`api-uploads`, api-production, lesson) — вводит: Файлы и ограничения загрузки; требует: map-review-063
335. **Данные формы** (`api-forms`, api-production, lesson) — вводит: http-form; требует: api-uploads
336. **Шаблон HTML** (`map-templates`, api-production, lesson) — вводит: html-template; требует: api-forms
337. **Развёртывание и production** (`api-deployment`, api-production, lesson) — вводит: Развёртывание и production; требует: map-templates
338. **Повторение: Файлы и ограничения загрузки / Данные формы / Шаблон HTML / Развёртывание и production** (`map-review-064`, api-production, review) — вводит: —; требует: api-deployment, api-uploads, api-forms, map-templates
339. **Контрольная по модулю: async/await в маршрутах** (`map-api-production-checkpoint`, api-production, checkpoint) — вводит: —; требует: map-review-064, api-async, api-authn, api-authz, api-cors, map-review-062, map-middleware, api-pytest, api-overrides, api-logging, map-review-063, api-uploads, api-forms, map-templates, api-deployment
340. **Backend-проект: Book API** (`api-capstone`, api-production, project) — вводит: —; требует: map-api-production-checkpoint
341. **Модель предметной области** (`arch-domain`, domain, lesson) — вводит: Модель предметной области; требует: api-capstone
342. **Сущность** (`arch-value`, domain, lesson) — вводит: entity; требует: arch-domain
343. **Объект-значение** (`map-value-object`, domain, lesson) — вводит: value-object; требует: arch-value
344. **Repository: порт к хранилищу** (`arch-repository`, domain, lesson) — вводит: Repository: порт к хранилищу; требует: map-value-object
345. **Повторение: Модель предметной области / Сущность / Объект-значение / Repository: порт к хранилищу** (`map-review-065`, domain, review) — вводит: —; требует: arch-repository, arch-domain, arch-value, map-value-object
346. **Сервисный слой и сценарии** (`arch-service`, domain, lesson) — вводит: Сервисный слой и сценарии; требует: map-review-065
347. **Unit of Work и транзакции** (`arch-uow`, domain, lesson) — вводит: Unit of Work и транзакции; требует: arch-service
348. **Агрегаты и согласованность** (`arch-aggregate`, domain, lesson) — вводит: Агрегаты и согласованность; требует: arch-uow
349. **Повторение: Сервисный слой и сценарии / Unit of Work и транзакции / Агрегаты и согласованность** (`map-review-066`, domain, review) — вводит: —; требует: arch-aggregate, arch-service, arch-uow
350. **Контрольная по модулю: Модель предметной области** (`map-domain-checkpoint`, domain, checkpoint) — вводит: —; требует: map-review-066, arch-domain, arch-value, map-value-object, arch-repository, map-review-065, arch-service, arch-uow, arch-aggregate
351. **Событие предметной области** (`arch-events`, events, lesson) — вводит: domain-event; требует: map-domain-checkpoint
352. **Команда** (`map-command`, events, lesson) — вводит: domain-command; требует: arch-events
353. **Обработчик события** (`map-handler`, events, lesson) — вводит: event-handler; требует: map-command
354. **CQRS и модели чтения** (`arch-cqrs`, events, lesson) — вводит: CQRS и модели чтения; требует: map-handler
355. **Повторение: Событие предметной области / Команда / Обработчик события / CQRS и модели чтения** (`map-review-067`, events, review) — вводит: —; требует: arch-cqrs, arch-events, map-command, map-handler
356. **Внедрение зависимостей** (`arch-di`, events, lesson) — вводит: Внедрение зависимостей; требует: map-review-067
357. **Контрольная по модулю: Событие предметной области** (`map-events-checkpoint`, events, checkpoint) — вводит: —; требует: arch-di, arch-events, map-command, map-handler, arch-cqrs, map-review-067
358. **Мини-проект: модель выдачи книг** (`map-architecture-project`, events, project) — вводит: —; требует: map-events-checkpoint
359. **Планирование небольшого проекта** (`map-project-plan`, integration, lesson) — вводит: project-plan; требует: map-architecture-project
360. **Критерии готовности проекта** (`map-project-contract`, integration, lesson) — вводит: project-acceptance; требует: map-project-plan
361. **Демонстрация результата** (`map-project-demo`, integration, lesson) — вводит: project-demo; требует: map-project-contract
362. **Повторение: Планирование небольшого проекта / Критерии готовности проекта / Демонстрация результата** (`map-review-069`, integration, review) — вводит: —; требует: map-project-demo, map-project-plan, map-project-contract
363. **Контрольная по модулю: Планирование небольшого проекта** (`map-integration-checkpoint`, integration, checkpoint) — вводит: —; требует: map-review-069, map-project-plan, map-project-contract, map-project-demo
364. **Мини-проект: самостоятельная консольная игра** (`map-workshop-project`, integration, project) — вводит: —; требует: map-integration-checkpoint
365. **BookFlow · бизнес-правила выдачи** (`project-domain`, bookflow, project) — вводит: —; требует: map-workshop-project
366. **BookFlow · сценарий и транзакция** (`project-service`, bookflow, project) — вводит: —; требует: project-domain
367. **BookFlow · события и отчёт** (`project-events`, bookflow, project) — вводит: —; требует: project-service
368. **Контрольная по модулю: bookflow** (`map-bookflow-checkpoint`, bookflow, checkpoint) — вводит: —; требует: project-events, project-domain, project-service
369. **BookFlow · итоговая проверка** (`project-final`, bookflow, project) — вводит: —; требует: map-bookflow-checkpoint
