export default [
  {
    "id": "1.1-print",
    "chapter": 1,
    "pages": "22–32",
    "goal": "Уметь запускать программу и читать вывод.",
    "explanation": "Python выполняет инструкции последовательно. print принимает значения, преобразует их в текст и добавляет перевод строки. Параметр sep определяет разделитель, end — окончание вывода. Код в PyLearn выполняется в редакторе, а не в терминальной строке >>>.",
    "example": "print('PyLearn', 'Python', sep=' · ')\nprint('Готово')",
    "output": "PyLearn · Python\nГотово",
    "mistake": "Кавычки нужны вокруг текста, но не вокруг имени переменной. Не копируй символы >>> в файл .py.",
    "practice": {
      "type": "code",
      "prompt": "Напиши функцию announce(topic), которая выводит ровно строку «Урок: <topic>».",
      "starter": "def announce(topic):\n    pass",
      "solution": "def announce(topic):\n    print('Урок:', topic)",
      "tests": [
        "import io, contextlib\nbuf=io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    announce('Python')\nassert buf.getvalue()=='Урок: Python\\n'",
        "import io, contextlib\nbuf=io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    announce('Циклы')\nassert buf.getvalue()=='Урок: Циклы\\n'"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-variables",
    "chapter": 2,
    "pages": "33–36",
    "goal": "Связывать имена со значениями и отслеживать их изменение.",
    "explanation": "Присваивание вычисляет правую часть, затем связывает результат с именем слева. Повторное присваивание меняет привязку имени. Осмысленные имена в snake_case помогают читать программу и искать NameError.",
    "example": "minutes = 15\nminutes = minutes + 10\nprint(minutes)",
    "output": "25",
    "mistake": "= не означает сравнение. Имя должно совпадать по регистру и не начинаться с цифры.",
    "practice": {
      "type": "code",
      "prompt": "Верни новое число баллов после начисления bonus; не меняй переданные значения.",
      "starter": "def add_points(points, bonus):\n    pass",
      "solution": "def add_points(points, bonus):\n    return points + bonus",
      "tests": [
        "assert add_points(10,5)==15",
        "assert add_points(0,0)==0"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-numbers",
    "chapter": 2,
    "pages": "43–46",
    "goal": "Различать int, float и операции деления.",
    "explanation": "/ возвращает вещественный результат, // — округлённое вниз частное, % — остаток. Скобки помогают явно выразить порядок вычислений. Денежные целые суммы удобно хранить в минимальных единицах.",
    "example": "seconds = 125\nprint(seconds // 60, seconds % 60)",
    "output": "2 5",
    "mistake": "// для отрицательных чисел округляет вниз, а не к нулю; float может содержать погрешность.",
    "practice": {
      "type": "code",
      "prompt": "Преобразуй неотрицательное число секунд в пару (минуты, остаток секунд).",
      "starter": "def split_time(seconds):\n    pass",
      "solution": "def split_time(seconds):\n    return seconds // 60, seconds % 60",
      "tests": [
        "assert split_time(125)==(2,5)",
        "assert split_time(60)==(1,0)",
        "assert split_time(0)==(0,0)"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-strings",
    "chapter": 2,
    "pages": "37–43",
    "goal": "Обрабатывать текст, индексировать и объединять строки.",
    "explanation": "Строка — неизменяемая последовательность символов. Индекс 0 указывает на первый символ; отрицательный индекс отсчитывается от конца. Методы возвращают новые строки, поэтому сохраняй результат.",
    "example": "name = '  Ada  '\nprint(name.strip())\nprint(name)",
    "output": "Ada\n  Ada  ",
    "mistake": "name.strip() без присваивания не изменяет name. Не обращайся к индексу пустой строки.",
    "practice": {
      "type": "code",
      "prompt": "Верни очищенное от пробелов имя с первой заглавной буквой и остальными строчными.",
      "starter": "def clean_name(name):\n    pass",
      "solution": "def clean_name(name):\n    return name.strip().capitalize()",
      "tests": [
        "assert clean_name('  aDA  ')=='Ada'",
        "assert clean_name('   ')==''"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-types",
    "chapter": 7,
    "pages": "128–132",
    "goal": "Преобразовывать пользовательский ввод в числа.",
    "explanation": "input() возвращает str, даже если пользователь вводит цифры. Для арифметики нужна явная конвертация int или float. В Python Lab значения для input() задаются заранее, по одному на строку.",
    "example": "raw = '12'\nprint(raw + '3')\nprint(int(raw) + 3)",
    "output": "123\n15",
    "mistake": "int('3.5') вызовет ValueError; не путай склеивание строк и сложение чисел.",
    "practice": {
      "type": "code",
      "prompt": "Напиши total_text(a,b), принимающую две строки с целыми числами и возвращающую их числовую сумму.",
      "starter": "def total_text(a,b):\n    pass",
      "solution": "def total_text(a,b):\n    return int(a) + int(b)",
      "tests": [
        "assert total_text('12','3')==15",
        "assert total_text('-5','2')==-3"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-conditions",
    "chapter": 5,
    "pages": "86–100",
    "goal": "Выбирать действие в зависимости от условия.",
    "explanation": "Условие проверяется на истинность. После if ставится двоеточие; отступ определяет тело ветки. else выполняется только когда условие ложно. Проверяй значение на границе.",
    "example": "points = 70\nif points >= 70:\n    print('Зачёт')\nelse:\n    print('Повторить')",
    "output": "Зачёт",
    "mistake": "Не используй = вместо ==. Условие > 70 исключает ровно 70.",
    "practice": {
      "type": "code",
      "prompt": "Верни 'pass' при результате от 70 включительно, иначе 'retry'.",
      "starter": "def grade(points):\n    pass",
      "solution": "def grade(points):\n    return 'pass' if points >= 70 else 'retry'",
      "tests": [
        "assert grade(70)=='pass'",
        "assert grade(69)=='retry'",
        "assert grade(100)=='pass'"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-bool",
    "chapter": 5,
    "pages": "87–93",
    "goal": "Сочетать логические условия.",
    "explanation": "and требует истинности обоих условий, or — хотя бы одного, not инвертирует результат. Python вычисляет их слева направо с коротким замыканием. Скобки делают смешанные условия понятнее.",
    "example": "logged_in = True\nblocked = False\nprint(logged_in and not blocked)",
    "output": "True",
    "mistake": "and и or могут возвращать сами операнды, а не только True/False; в условиях это нормально.",
    "practice": {
      "type": "code",
      "prompt": "Верни True, если возраст не меньше 16 и пользователь не заблокирован.",
      "starter": "def allowed(age, blocked):\n    pass",
      "solution": "def allowed(age, blocked):\n    return age >= 16 and not blocked",
      "tests": [
        "assert allowed(16,False) is True",
        "assert allowed(15,False) is False",
        "assert allowed(30,True) is False"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-elif",
    "chapter": 5,
    "pages": "93–104",
    "goal": "Создавать взаимоисключающие ветви.",
    "explanation": "Цепочка if/elif/else останавливается на первой истинной ветви. Для пороговых категорий порядок важен: проверяй более строгие условия раньше.",
    "example": "score = 85\nif score >= 90:\n    print('A')\nelif score >= 70:\n    print('B')\nelse:\n    print('C')",
    "output": "B",
    "mistake": "Несколько отдельных if могут выполнить сразу несколько веток.",
    "practice": {
      "type": "code",
      "prompt": "Верни 'gold' для 100 и выше, 'silver' для 50–99, иначе 'bronze'.",
      "starter": "def medal(score):\n    pass",
      "solution": "def medal(score):\n    if score >= 100:\n        return 'gold'\n    elif score >= 50:\n        return 'silver'\n    return 'bronze'",
      "tests": [
        "assert medal(100)=='gold'",
        "assert medal(50)=='silver'",
        "assert medal(49)=='bronze'"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-loops",
    "chapter": 4,
    "pages": "64–71",
    "goal": "Перебирать элементы последовательности и накапливать результат.",
    "explanation": "for последовательно связывает имя цикла с очередным элементом. Тело выполняется один раз для каждого элемента. Накопитель создаётся до цикла, а обновляется внутри него.",
    "example": "total = 0\nfor price in [4, 6, 8]:\n    total += price\nprint(total)",
    "output": "18",
    "mistake": "Если обнулить total внутри цикла, сохраняется только последний вклад.",
    "practice": {
      "type": "code",
      "prompt": "С помощью for посчитай суммарное время всех занятий.",
      "starter": "def study_total(minutes):\n    pass",
      "solution": "def study_total(minutes):\n    total = 0\n    for value in minutes:\n        total += value\n    return total",
      "tests": [
        "assert study_total([10,15,20])==45",
        "assert study_total([])==0"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-range",
    "chapter": 4,
    "pages": "71–75",
    "goal": "Создавать последовательности целых чисел с нужным шагом.",
    "explanation": "range(start, stop, step) включает start, исключает stop и не хранит все числа списком. Шаг не может быть нулём. Для убывания нужен отрицательный шаг.",
    "example": "print(list(range(2, 9, 2)))\nprint(list(range(3, 0, -1)))",
    "output": "[2, 4, 6, 8]\n[3, 2, 1]",
    "mistake": "range(1, 5) не содержит 5.",
    "practice": {
      "type": "code",
      "prompt": "Верни список положительных чётных чисел не больше limit.",
      "starter": "def evens(limit):\n    pass",
      "solution": "def evens(limit):\n    return list(range(2, limit + 1, 2))",
      "tests": [
        "assert evens(7)==[2,4,6]",
        "assert evens(2)==[2]",
        "assert evens(0)==[]"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "3.1-while",
    "chapter": 7,
    "pages": "132–142",
    "goal": "Повторять действия до выполнения условия остановки.",
    "explanation": "while проверяет условие перед каждым проходом. Внутри меняется состояние, от которого зависит завершение. При работе с input() можно завершать цикл по команде пользователя; в Lab ввод предоставляется заранее.",
    "example": "left = 3\nwhile left > 0:\n    print(left)\n    left -= 1",
    "output": "3\n2\n1",
    "mistake": "Без изменения left цикл будет бесконечным. В Lab сработает ограничение времени.",
    "practice": {
      "type": "code",
      "prompt": "Верни число удвоений, необходимых для достижения или превышения target, начиная с 1.",
      "starter": "def doublings(target):\n    pass",
      "solution": "def doublings(target):\n    value, steps = 1, 0\n    while value < target:\n        value *= 2\n        steps += 1\n    return steps",
      "tests": [
        "assert doublings(9)==4",
        "assert doublings(1)==0",
        "assert doublings(8)==3"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-break",
    "chapter": 7,
    "pages": "132–138",
    "goal": "Управлять завершением и пропуском итераций.",
    "explanation": "break завершает ближайший цикл, continue переходит к следующей итерации. Если continue пропускает обновление счётчика в while, цикл может застрять.",
    "example": "for n in [2, -1, 4, 0, 9]:\n    if n == 0:\n        break\n    if n < 0:\n        continue\n    print(n)",
    "output": "2\n4",
    "mistake": "break во вложенном цикле не завершает автоматически внешний.",
    "practice": {
      "type": "code",
      "prompt": "Верни положительные элементы до первого нуля, пропуская отрицательные.",
      "starter": "def until_zero(values):\n    pass",
      "solution": "def until_zero(values):\n    result = []\n    for value in values:\n        if value == 0:\n            break\n        if value < 0:\n            continue\n        result.append(value)\n    return result",
      "tests": [
        "assert until_zero([2,-1,4,0,9])==[2,4]",
        "assert until_zero([0,5])==[]"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-nested",
    "chapter": 6,
    "pages": "120–127",
    "goal": "Перебирать вложенные коллекции.",
    "explanation": "Внешний цикл выбирает группу, внутренний — элементы этой группы. Число внутренних операций равно сумме длин групп. Вложение полезно для таблиц и списков записей.",
    "example": "for row in [[1, 2], [3]]:\n    for cell in row:\n        print(cell)",
    "output": "1\n2\n3",
    "mistake": "Не перепутай имена row и cell. Отступ определяет принадлежность к циклу.",
    "practice": {
      "type": "code",
      "prompt": "Объедини вложенные списки в один плоский список, сохранив порядок.",
      "starter": "def flatten(rows):\n    pass",
      "solution": "def flatten(rows):\n    result = []\n    for row in rows:\n        for cell in row:\n            result.append(cell)\n    return result",
      "tests": [
        "assert flatten([[1,2],[],[3]])==[1,2,3]",
        "assert flatten([])==[]"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "1.1-lists",
    "chapter": 3,
    "pages": "50–63",
    "goal": "Создавать, изменять и читать списки.",
    "explanation": "Список хранит элементы в определённом порядке. append добавляет элемент в конец, insert — по индексу, pop удаляет и возвращает элемент. Индексы от нуля; обращение вне границ вызывает IndexError.",
    "example": "tasks = ['read', 'code']\ntasks.append('test')\nprint(tasks[0], tasks[-1])",
    "output": "read test",
    "mistake": "Методы append и sort изменяют список и возвращают None; не присваивай их результат обратно.",
    "practice": {
      "type": "code",
      "prompt": "Верни новый список с добавленной задачей, не меняя исходный список.",
      "starter": "def add_task(tasks, task):\n    pass",
      "solution": "def add_task(tasks, task):\n    result = tasks.copy()\n    result.append(task)\n    return result",
      "tests": [
        "a=['read']; assert add_task(a,'code')==['read','code'] and a==['read']",
        "assert add_task([],'test')==['test']"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "3.1-tuples",
    "chapter": 4,
    "pages": "80–82",
    "goal": "Использовать неизменяемые последовательности.",
    "explanation": "Кортеж удобен для небольшой записи фиксированной структуры, например координат. Его элементы нельзя переназначить, но вложенные изменяемые объекты всё равно могут меняться. Кортеж из одного элемента требует запятой.",
    "example": "point = (4, 7)\nx, y = point\nprint(x + y)",
    "output": "11",
    "mistake": "(5) — число, (5,) — кортеж.",
    "practice": {
      "type": "code",
      "prompt": "Верни кортеж из минимального и максимального значения непустого списка.",
      "starter": "def bounds(values):\n    pass",
      "solution": "def bounds(values):\n    return min(values), max(values)",
      "tests": [
        "assert bounds([9,2,5])==(2,9)",
        "assert bounds([4])==(4,4)"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "3.1-dict",
    "chapter": 6,
    "pages": "106–114",
    "goal": "Хранить данные как пары ключ–значение.",
    "explanation": "Словарь связывает уникальные хешируемые ключи со значениями. Квадратные скобки читают существующий ключ; get может вернуть запасное значение. Присваивание по ключу обновляет либо создаёт запись.",
    "example": "stock = {'pen': 4}\nprint(stock.get('book', 0))\nstock['pen'] += 2\nprint(stock['pen'])",
    "output": "0\n6",
    "mistake": "d[key] для отсутствующего ключа вызывает KeyError. get не вставляет отсутствующий ключ.",
    "practice": {
      "type": "code",
      "prompt": "Верни частоты всех элементов списка.",
      "starter": "def frequency(values):\n    pass",
      "solution": "def frequency(values):\n    result = {}\n    for value in values:\n        result[value] = result.get(value, 0) + 1\n    return result",
      "tests": [
        "assert frequency(['a','b','a'])=={'a':2,'b':1}",
        "assert frequency([])=={}"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "3.1-sets",
    "chapter": 0,
    "pages": "",
    "goal": "Удалять дубликаты и сравнивать множества.",
    "explanation": "Множество хранит уникальные хешируемые элементы без гарантированного порядка обхода. & даёт пересечение, | объединение, - разность. Проверка принадлежности удобна при поиске повторов.",
    "example": "print(sorted({'a','b'} & {'b','c'}))",
    "output": "['b']",
    "mistake": "{} создаёт пустой словарь; пустое множество — set().",
    "practice": {
      "type": "code",
      "prompt": "Верни число различных общих тегов двух списков.",
      "starter": "def shared_tags(a,b):\n    pass",
      "solution": "def shared_tags(a,b):\n    return len(set(a) & set(b))",
      "tests": [
        "assert shared_tags(['a','a','b'],['b','a'])==2",
        "assert shared_tags([],['a'])==0"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-enumerate",
    "chapter": 0,
    "pages": "",
    "goal": "Перебирать значения вместе с индексом.",
    "explanation": "enumerate возвращает пары (номер, значение) лениво; start задаёт начальный номер. Это проще ручного счётчика и полезно при формировании нумерованного списка.",
    "example": "for i, word in enumerate(['read','code'], start=1):\n    print(i, word)",
    "output": "1 read\n2 code",
    "mistake": "start изменяет номер, но не порядок и не состав исходной коллекции.",
    "practice": {
      "type": "code",
      "prompt": "Верни строки вида '1. read' для каждого элемента списка.",
      "starter": "def numbered(items):\n    pass",
      "solution": "def numbered(items):\n    return [f'{i}. {item}' for i,item in enumerate(items,1)]",
      "tests": [
        "assert numbered(['read','code'])==['1. read','2. code']",
        "assert numbered([])==[]"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "5.1-zip",
    "chapter": 0,
    "pages": "",
    "goal": "Соединять параллельные последовательности.",
    "explanation": "zip выдаёт кортежи из элементов на одинаковых позициях и обычно останавливается на самой короткой последовательности. Для строгой проверки равной длины в современном Python есть strict=True.",
    "example": "print(list(zip(['A','B'], [10,20,30])))",
    "output": "[('A', 10), ('B', 20)]",
    "mistake": "Без strict=True лишние значения не вызывают ошибку, а просто не попадают в результат.",
    "practice": {
      "type": "code",
      "prompt": "Собери словарь имён и баллов; входные списки имеют равную длину.",
      "starter": "def scores(names, points):\n    pass",
      "solution": "def scores(names, points):\n    return dict(zip(names, points))",
      "tests": [
        "assert scores(['Ada','Lin'],[4,8])=={'Ada':4,'Lin':8}",
        "assert scores([],[])=={}"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  },
  {
    "id": "6.1-split",
    "chapter": 0,
    "pages": "",
    "goal": "Разбивать и собирать текстовые данные.",
    "explanation": "split без разделителя группирует последовательности пробельных символов и удаляет крайние пробелы. join соединяет строки через заданный разделитель. Это основа простой обработки текста.",
    "example": "text = '  read   code  '\nprint('-'.join(text.split()))",
    "output": "read-code",
    "mistake": "join вызывается у разделителя, а не у списка; элементы должны быть строками.",
    "practice": {
      "type": "code",
      "prompt": "Верни текст, в котором последовательности пробелов заменены одним пробелом, а крайние пробелы удалены.",
      "starter": "def normalize_spaces(text):\n    pass",
      "solution": "def normalize_spaces(text):\n    return ' '.join(text.split())",
      "tests": [
        "assert normalize_spaces('  hello   world\\n')=='hello world'",
        "assert normalize_spaces('   ')==''"
      ],
      "hint": "Сначала воспроизведи разобранный пример, затем проверь решение на обычном и граничном случае.",
      "explain": "Автопроверка сравнивает наблюдаемое поведение программы с требованиями задачи."
    }
  }
];
