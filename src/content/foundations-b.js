export default [
  {
    "id": "6.1-format",
    "chapter": 2,
    "pages": "37–43",
    "goal": "Форматировать значения в сообщениях.",
    "explanation": "f-строка вычисляет выражения в фигурных скобках. Спецификатор после двоеточия управляет видом результата: .2f показывает два знака после точки, а не изменяет само число.",
    "example": "price=12.5\nprint(f'Цена: {price:.2f}')",
    "output": "Цена: 12.50",
    "mistake": "Не забывай префикс f, иначе скобки останутся текстом.",
    "practice": {
      "type": "code",
      "prompt": "Верни строку 'Итого: 12.50' для суммы 12.5.",
      "starter": "def receipt(amount):\n    pass",
      "solution": "def receipt(amount):\n    return f'Итого: {amount:.2f}'",
      "tests": [
        "assert receipt(12.5)=='Итого: 12.50'",
        "assert receipt(0)=='Итого: 0.00'"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "6.1-methods",
    "chapter": 2,
    "pages": "37–43",
    "goal": "Очищать и проверять текст.",
    "explanation": "strip удаляет крайние пробельные символы, lower меняет регистр, replace заменяет совпадения. Цепочка методов позволяет последовательно нормализовать значение, не меняя оригинал.",
    "example": "raw='  PYTHON  '\nprint(raw.strip().lower())",
    "output": "python",
    "mistake": "strip не удаляет пробелы в середине строки; replace заменяет все совпадения по умолчанию.",
    "practice": {
      "type": "code",
      "prompt": "Нормализуй тег: убери крайние пробелы, приведи к нижнему регистру и замени пробелы дефисами.",
      "starter": "def tag(text):\n    pass",
      "solution": "def tag(text):\n    return text.strip().lower().replace(' ', '-')",
      "tests": [
        "assert tag('  Web Dev  ')=='web-dev'",
        "assert tag('PYTHON')=='python'"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "6.1-slice",
    "chapter": 4,
    "pages": "75–80",
    "goal": "Получать части последовательностей.",
    "explanation": "Срез [start:stop:step] включает начало и исключает конец. Пропущенные границы выбирают начало или конец. Срез списка создаёт новый внешний список.",
    "example": "letters=['a','b','c','d']\nprint(letters[1:3], letters[::-1])",
    "output": "['b', 'c'] ['d', 'c', 'b', 'a']",
    "mistake": "Индекс за границей вызывает ошибку, а срез обычно корректно ограничивается длиной.",
    "practice": {
      "type": "code",
      "prompt": "Верни последние три элемента списка в исходном порядке.",
      "starter": "def recent(items):\n    pass",
      "solution": "def recent(items):\n    return items[-3:]",
      "tests": [
        "assert recent([1,2,3,4])==[2,3,4]",
        "assert recent([1])==[1]",
        "assert recent([])==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "6.1-sort",
    "chapter": 3,
    "pages": "59–63",
    "goal": "Сортировать без потери исходных данных.",
    "explanation": "sorted возвращает новый список; list.sort изменяет существующий. key вычисляет признак сортировки, reverse меняет направление. При равных ключах сохраняется исходный относительный порядок.",
    "example": "names=['Zoe','ada','Ben']\nprint(sorted(names,key=str.lower))",
    "output": "['ada', 'Ben', 'Zoe']",
    "mistake": "Не записывай a=a.sort(): результат метода None.",
    "practice": {
      "type": "code",
      "prompt": "Отсортируй слова по длине, при равенстве сохрани их порядок.",
      "starter": "def by_length(words):\n    pass",
      "solution": "def by_length(words):\n    return sorted(words,key=len)",
      "tests": [
        "assert by_length(['bbb','a','cc','dd'])==['a','cc','dd','bbb']",
        "a=['bb','a']; assert by_length(a)==['a','bb'] and a==['bb','a']"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "6.1-dictitems",
    "chapter": 6,
    "pages": "114–120",
    "goal": "Обрабатывать ключи и значения словаря.",
    "explanation": "items позволяет распаковать пару ключ–значение прямо в for. keys перебирает ключи, values — значения. Фильтруя записи, лучше создавать новый словарь, а не удалять элементы во время обхода.",
    "example": "stock={'pen':2,'book':0}\nfor name,count in stock.items():\n    if count>0:\n        print(name)",
    "output": "pen",
    "mistake": "Изменение размера словаря во время итерации может вызвать RuntimeError.",
    "practice": {
      "type": "code",
      "prompt": "Верни словарь только доступных товаров с количеством больше нуля.",
      "starter": "def available(stock):\n    pass",
      "solution": "def available(stock):\n    return {name:n for name,n in stock.items() if n>0}",
      "tests": [
        "assert available({'pen':2,'book':0})=={'pen':2}",
        "assert available({})=={}"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "6.1-dedup",
    "chapter": 0,
    "pages": "",
    "goal": "Удалять повторения, сохраняя порядок.",
    "explanation": "Множество помогает помнить уже встреченные элементы, список — сохранить порядок первого появления. Для хешируемых значений dict.fromkeys также сохраняет порядок вставки.",
    "example": "print(list(dict.fromkeys(['b','a','b','c'])))",
    "output": "['b', 'a', 'c']",
    "mistake": "list(set(items)) не обещает исходный порядок.",
    "practice": {
      "type": "code",
      "prompt": "Верни уникальные элементы в порядке их первого появления.",
      "starter": "def unique(items):\n    pass",
      "solution": "def unique(items):\n    return list(dict.fromkeys(items))",
      "tests": [
        "assert unique([3,1,3,2,1])==[3,1,2]",
        "assert unique([])==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "3.1-comprehensions",
    "chapter": 4,
    "pages": "71–75",
    "goal": "Преобразовывать и фильтровать списки.",
    "explanation": "Списковое включение имеет форму [выражение for элемент in коллекция if условие]. Сначала выбираются подходящие элементы, затем вычисляется выражение. Для сложной логики обычный цикл читается лучше.",
    "example": "print([x*x for x in range(6) if x%2==0])",
    "output": "[0, 4, 16]",
    "mistake": "Условие фильтра стоит после for; условное выражение для значения располагается перед for.",
    "practice": {
      "type": "code",
      "prompt": "Верни квадраты только положительных чисел.",
      "starter": "def squares(values):\n    pass",
      "solution": "def squares(values):\n    return [x*x for x in values if x>0]",
      "tests": [
        "assert squares([-2,0,3,4])==[9,16]",
        "assert squares([])==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "2.1-functions-intro",
    "chapter": 8,
    "pages": "143–156",
    "goal": "Выделять повторяемую логику в функцию.",
    "explanation": "def создаёт функцию, параметры получают значения при вызове. return возвращает результат и завершает выполнение. Без return функция возвращает None. Разделяй вычисление и отображение результата.",
    "example": "def area(w,h):\n    return w*h\nprint(area(3,4))",
    "output": "12",
    "mistake": "print внутри функции не заменяет return, если результат нужен другому коду.",
    "practice": {
      "type": "code",
      "prompt": "Верни периметр прямоугольника.",
      "starter": "def perimeter(w,h):\n    pass",
      "solution": "def perimeter(w,h):\n    return 2*(w+h)",
      "tests": [
        "assert perimeter(3,4)==14",
        "assert perimeter(0,5)==10"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-defaults",
    "chapter": 8,
    "pages": "145–151",
    "goal": "Задавать безопасные значения по умолчанию.",
    "explanation": "Параметр со значением по умолчанию можно не передавать. Выражение по умолчанию вычисляется при определении функции. Для нового изменяемого списка используй None и создавай список внутри.",
    "example": "def greet(name='друг'):\n    return f'Привет, {name}!'\nprint(greet())",
    "output": "Привет, друг!",
    "mistake": "Изменяемый аргумент по умолчанию может повторно использоваться между вызовами.",
    "practice": {
      "type": "code",
      "prompt": "Реализуй add_note(note, notes=None): добавь заметку в новый список, не меняя переданный.",
      "starter": "def add_note(note,notes=None):\n    pass",
      "solution": "def add_note(note,notes=None):\n    return ([] if notes is None else list(notes)) + [note]",
      "tests": [
        "assert add_note('a')==['a'] and add_note('b')==['b']",
        "n=['x']; assert add_note('y',n)==['x','y'] and n==['x']"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-keywords",
    "chapter": 8,
    "pages": "145–151",
    "goal": "Вызывать функции с именованными аргументами.",
    "explanation": "Именованный аргумент связывается с параметром по имени, а не по позиции. Это делает вызовы с несколькими числами или флагами понятнее. Один параметр нельзя заполнить дважды.",
    "example": "def move(x,y):\n    return x,y\nprint(move(y=9,x=2))",
    "output": "(2, 9)",
    "mistake": "move(2,x=3) передаёт x дважды и вызывает TypeError.",
    "practice": {
      "type": "code",
      "prompt": "Реализуй booking(city, days=1), возвращающую строку 'Осло: 3' для соответствующих аргументов.",
      "starter": "def booking(city,days=1):\n    pass",
      "solution": "def booking(city,days=1):\n    return f'{city}: {days}'",
      "tests": [
        "assert booking(days=3,city='Осло')=='Осло: 3'",
        "assert booking('Лунд')=='Лунд: 1'"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-args",
    "chapter": 8,
    "pages": "159–163",
    "goal": "Принимать переменное число аргументов.",
    "explanation": "*args собирает дополнительные позиционные аргументы в кортеж, **kwargs — именованные в словарь. При вызове звёздочки распаковывают коллекции. Выбирай явные параметры, когда контракт известен.",
    "example": "def total(*values):\n    return sum(values)\nprint(total(2,3,4))",
    "output": "9",
    "mistake": "args — кортеж, а не одно число. **kwargs не принимает произвольные позиционные значения.",
    "practice": {
      "type": "code",
      "prompt": "Создай функцию summary(*values), возвращающую пару (число значений, сумма).",
      "starter": "def summary(*values):\n    pass",
      "solution": "def summary(*values):\n    return len(values),sum(values)",
      "tests": [
        "assert summary(2,3)==(2,5)",
        "assert summary()==(0,0)"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-scope",
    "chapter": 0,
    "pages": "",
    "goal": "Различать локальные и внешние имена.",
    "explanation": "Присваивание внутри функции обычно создаёт локальное имя. Чтение ищет имя в ближайшей подходящей области. Предпочитай явные параметры и return вместо изменения глобального состояния.",
    "example": "count=10\ndef local():\n    count=2\n    return count\nprint(local(),count)",
    "output": "2 10",
    "mistake": "Если функция присваивает имя, чтение этого локального имени до присваивания может вызвать UnboundLocalError.",
    "practice": {
      "type": "code",
      "prompt": "Верни обновлённый счётчик без глобальных переменных.",
      "starter": "def increment(value,step=1):\n    pass",
      "solution": "def increment(value,step=1):\n    return value+step",
      "tests": [
        "assert increment(2)==3",
        "assert increment(2,5)==7"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-lambda",
    "chapter": 0,
    "pages": "",
    "goal": "Использовать короткие функции как аргументы.",
    "explanation": "lambda создаёт функцию с одним выражением. Особенно полезна как key при сортировке. Для нескольких операций, документации и сложных условий выбирай def.",
    "example": "items=[('a',3),('b',1)]\nprint(sorted(items,key=lambda pair: pair[1]))",
    "output": "[('b', 1), ('a', 3)]",
    "mistake": "lambda не требует return и не содержит блок операторов.",
    "practice": {
      "type": "code",
      "prompt": "Верни записи (имя, балл) по убыванию баллов.",
      "starter": "def leaderboard(records):\n    pass",
      "solution": "def leaderboard(records):\n    return sorted(records,key=lambda item:item[1],reverse=True)",
      "tests": [
        "assert leaderboard([('a',2),('b',5)])==[('b',5),('a',2)]",
        "assert leaderboard([])==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-recursion",
    "chapter": 0,
    "pages": "",
    "goal": "Разбивать задачу на меньшие подзадачи.",
    "explanation": "Рекурсивная функция вызывает себя с меньшим входом. Нужен базовый случай и гарантированное приближение к нему. Глубокая рекурсия может превысить предел стека; цикл часто проще.",
    "example": "def count(n):\n    if n==0:\n        return 0\n    return 1+count(n-1)\nprint(count(3))",
    "output": "3",
    "mistake": "Не допускай отрицательные входы для рекурсии, которая уменьшает n до нуля.",
    "practice": {
      "type": "code",
      "prompt": "Рекурсивно вычисли сумму чисел от 1 до n, где n >= 0.",
      "starter": "def triangular(n):\n    pass",
      "solution": "def triangular(n):\n    if n==0:\n        return 0\n    return n+triangular(n-1)",
      "tests": [
        "assert triangular(5)==15",
        "assert triangular(0)==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "4.1-checkpoint",
    "chapter": 0,
    "pages": "",
    "goal": "Объединять коллекции, циклы, условия и функции.",
    "explanation": "Сначала сформулируй вход и результат. Разбей обработку на фильтрацию и накопление, проверь пустой вход. Такой подход позволяет решать задачи без привязки к интерфейсу.",
    "example": "values=[3,-2,7]\nprint(sum(x for x in values if x>0))",
    "output": "10",
    "mistake": "Не используй максимум или среднее без проверки пустого набора.",
    "practice": {
      "type": "code",
      "prompt": "Верни словарь с ключами total и count для строго положительных чисел.",
      "starter": "def stats(values):\n    pass",
      "solution": "def stats(values):\n    positive=[x for x in values if x>0]\n    return {'total':sum(positive),'count':len(positive)}",
      "tests": [
        "assert stats([3,-2,7])=={'total':10,'count':2}",
        "assert stats([])=={'total':0,'count':0}"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-class",
    "chapter": 9,
    "pages": "171–175",
    "goal": "Создавать объекты с собственным состоянием.",
    "explanation": "class описывает тип объекта, __init__ устанавливает начальные атрибуты экземпляра. self указывает на текущий объект. Два экземпляра могут иметь разные значения одинаковых атрибутов.",
    "example": "class Task:\n    def __init__(self,title):\n        self.title=title\nprint(Task('Читать').title)",
    "output": "Читать",
    "mistake": "Не забывай self при записи атрибута и в объявлении метода.",
    "practice": {
      "type": "code",
      "prompt": "Создай класс Book(title,pages), хранящий два переданных атрибута.",
      "starter": "class Book:\n    pass",
      "solution": "class Book:\n    def __init__(self,title,pages):\n        self.title=title\n        self.pages=pages",
      "tests": [
        "b=Book('Python',100); assert (b.title,b.pages)==('Python',100)",
        "assert Book('A',1).title!=Book('B',2).title"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-methods",
    "chapter": 9,
    "pages": "175–180",
    "goal": "Изменять состояние объекта через методы.",
    "explanation": "Метод получает текущий экземпляр через self, поэтому может читать и менять его атрибуты. При вызове obj.method() Python подставляет self автоматически. Метод должен сохранять допустимое состояние объекта.",
    "example": "class Counter:\n    def __init__(self): self.value=0\n    def add(self): self.value+=1\nc=Counter(); c.add()\nprint(c.value)",
    "output": "1",
    "mistake": "Атрибут self.value отличается от локальной переменной value.",
    "practice": {
      "type": "code",
      "prompt": "Реализуй Wallet с balance=0 и методом deposit(amount), увеличивающим баланс.",
      "starter": "class Wallet:\n    pass",
      "solution": "class Wallet:\n    def __init__(self):\n        self.balance=0\n    def deposit(self,amount):\n        self.balance+=amount",
      "tests": [
        "w=Wallet(); w.deposit(3); w.deposit(5); assert w.balance==8",
        "assert Wallet().balance==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-inherit",
    "chapter": 9,
    "pages": "180–187",
    "goal": "Расширять поведение базового класса.",
    "explanation": "Подкласс наследует методы и атрибуты базового класса. super() даёт доступ к следующей реализации по порядку разрешения методов. Наследование подходит для отношений «является разновидностью».",
    "example": "class Device:\n    def label(self): return 'device'\nclass Phone(Device):\n    def label(self): return super().label()+' phone'\nprint(Phone().label())",
    "output": "device phone",
    "mistake": "Если подкласс переопределяет __init__, базовую инициализацию часто нужно вызвать явно.",
    "practice": {
      "type": "code",
      "prompt": "Создай PremiumPlan(Plan), у которого cost() возвращает базовую стоимость плюс 10.",
      "starter": "class Plan:\n    def cost(self): return 20\nclass PremiumPlan(Plan):\n    pass",
      "solution": "class Plan:\n    def cost(self): return 20\nclass PremiumPlan(Plan):\n    def cost(self): return super().cost()+10",
      "tests": [
        "assert PremiumPlan().cost()==30",
        "assert isinstance(PremiumPlan(),Plan) and Plan().cost()==20"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-property",
    "chapter": 0,
    "pages": "",
    "goal": "Представлять вычисляемые характеристики как атрибуты.",
    "explanation": "@property позволяет читать значение через obj.name без скобок, хотя оно вычисляется методом. Сеттер можно добавить, если нужна контролируемая запись. Не прячь тяжёлые операции за свойством.",
    "example": "class Square:\n    def __init__(self,side): self.side=side\n    @property\n    def area(self): return self.side**2\nprint(Square(3).area)",
    "output": "9",
    "mistake": "Свойство без сеттера нельзя присвоить напрямую; area() ошибочно вызывает число.",
    "practice": {
      "type": "code",
      "prompt": "Создай Rectangle(w,h) со свойством area.",
      "starter": "class Rectangle:\n    pass",
      "solution": "class Rectangle:\n    def __init__(self,w,h):\n        self.w=w\n        self.h=h\n    @property\n    def area(self): return self.w*self.h",
      "tests": [
        "assert Rectangle(3,4).area==12",
        "r=Rectangle(1,2); r.w=5; assert r.area==10"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-dataclass",
    "chapter": 0,
    "pages": "",
    "goal": "Описывать простые записи с помощью dataclass.",
    "explanation": "@dataclass генерирует ряд стандартных методов, в том числе __init__ и сравнение по полям. Аннотации задают поля, но сами по себе не проверяют тип при выполнении.",
    "example": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x:int\n    y:int\nprint(Point(1,2)==Point(1,2))",
    "output": "True",
    "mistake": "Для изменяемого значения по умолчанию используй field(default_factory=list).",
    "practice": {
      "type": "code",
      "prompt": "Создай dataclass Product с полями name: str и price: int.",
      "starter": "from dataclasses import dataclass\n\n# Product",
      "solution": "from dataclasses import dataclass\n@dataclass\nclass Product:\n    name:str\n    price:int",
      "tests": [
        "assert Product('pen',2)==Product('pen',2)",
        "assert Product('pen',2).price==2"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-dunder",
    "chapter": 0,
    "pages": "",
    "goal": "Подключать объекты к встроенным операциям.",
    "explanation": "Специальные методы реализуют протоколы языка: __len__ поддерживает len(), __str__ — str(), __repr__ — диагностическое представление. Возвращай значение нужного типа.",
    "example": "class Box:\n    def __len__(self): return 3\nprint(len(Box()))",
    "output": "3",
    "mistake": "__len__ должен возвращать неотрицательное целое число.",
    "practice": {
      "type": "code",
      "prompt": "Создай Bag(items), поддерживающий len(bag) по числу элементов.",
      "starter": "class Bag:\n    pass",
      "solution": "class Bag:\n    def __init__(self,items): self.items=list(items)\n    def __len__(self): return len(self.items)",
      "tests": [
        "assert len(Bag([1,2]))==2",
        "assert len(Bag([]))==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "9.1-composition",
    "chapter": 9,
    "pages": "180–187",
    "goal": "Собирать объект из независимых частей.",
    "explanation": "Композиция выражает отношение «содержит»: один объект хранит другой и делегирует ему работу. Это позволяет заменять части без изменения наследования. Передавай зависимости через конструктор.",
    "example": "class Clock:\n    def now(self): return '09:00'\nclass Display:\n    def __init__(self,clock): self.clock=clock\n    def show(self): return self.clock.now()\nprint(Display(Clock()).show())",
    "output": "09:00",
    "mistake": "Не наследуй Display от Clock только ради доступа к now.",
    "practice": {
      "type": "code",
      "prompt": "Реализуй Order(payment) с методом pay(amount), возвращающим payment.charge(amount).",
      "starter": "class Order:\n    pass",
      "solution": "class Order:\n    def __init__(self,payment): self.payment=payment\n    def pay(self,amount): return self.payment.charge(amount)",
      "tests": [
        "class Payment:\n    def charge(self,n): return n*2\nassert Order(Payment()).pay(5)==10",
        "class Free:\n    def charge(self,n): return 0\nassert Order(Free()).pay(10)==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-iter",
    "chapter": 0,
    "pages": "",
    "goal": "Различать итерируемые объекты и итераторы.",
    "explanation": "iter получает итератор, next извлекает очередное значение. После исчерпания возникает StopIteration или возвращается переданное значение по умолчанию. Цикл for управляет этим автоматически.",
    "example": "it=iter([10,20])\nprint(next(it),next(it),next(it,None))",
    "output": "10 20 None",
    "mistake": "Один исчерпанный итератор не начинает обход заново.",
    "practice": {
      "type": "code",
      "prompt": "Верни первые два элемента итерируемого объекта; для недостающих используй None.",
      "starter": "def first_two(items):\n    pass",
      "solution": "def first_two(items):\n    it=iter(items)\n    return next(it,None),next(it,None)",
      "tests": [
        "assert first_two([1,2,3])==(1,2)",
        "assert first_two([1])==(1,None)"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-generator",
    "chapter": 0,
    "pages": "",
    "goal": "Создавать ленивые последовательности.",
    "explanation": "Функция с yield возвращает генератор. При next она продолжает исполнение с места остановки. Генератор хранит состояние, но не обязан хранить весь результат в памяти.",
    "example": "def countdown(n):\n    while n>0:\n        yield n\n        n-=1\nprint(list(countdown(3)))",
    "output": "[3, 2, 1]",
    "mistake": "Генератор исчерпывается после обхода; для повтора создай новый.",
    "practice": {
      "type": "code",
      "prompt": "Создай генератор positive(values), выдающий строго положительные элементы.",
      "starter": "def positive(values):\n    pass",
      "solution": "def positive(values):\n    for x in values:\n        if x>0: yield x",
      "tests": [
        "assert list(positive([-1,2,0,3]))==[2,3]",
        "assert iter(positive([])) is not None and list(positive([]))==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-decorator",
    "chapter": 0,
    "pages": "",
    "goal": "Оборачивать функции дополнительным поведением.",
    "explanation": "Декоратор принимает функцию и возвращает функцию или другой вызываемый объект. Запись @decorator эквивалентна присваиванию f=decorator(f). functools.wraps сохраняет метаданные обёрнутой функции.",
    "example": "def double(fn):\n    def wrapped(*a,**kw): return 2*fn(*a,**kw)\n    return wrapped\n@double\ndef value(): return 4\nprint(value())",
    "output": "8",
    "mistake": "Обёртка должна возвращать результат исходной функции, если контракт этого требует.",
    "practice": {
      "type": "code",
      "prompt": "Напиши декоратор uppercase, преобразующий строковый результат функции в верхний регистр.",
      "starter": "def uppercase(fn):\n    pass",
      "solution": "from functools import wraps\ndef uppercase(fn):\n    @wraps(fn)\n    def wrapped(*a,**kw):\n        return fn(*a,**kw).upper()\n    return wrapped",
      "tests": [
        "assert uppercase(lambda x:x)('abc')=='ABC'",
        "assert uppercase(lambda name='a':name)(name='b')=='B'"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-complexity",
    "chapter": 0,
    "pages": "",
    "goal": "Оценивать рост количества операций.",
    "explanation": "O(n) описывает линейный рост относительно размера входа, O(n²) — квадратичный. Это не время в секундах. Перебор всех элементов обычно линейный; перебор всех упорядоченных пар — квадратичный.",
    "example": "values=[1,2,3]\nprint(len(values)**2)",
    "output": "9",
    "mistake": "Два последовательных цикла по n не дают O(n²); вложенный полный обход даёт.",
    "practice": {
      "type": "code",
      "prompt": "Верни число уникальных пар разных позиций без учёта порядка для n элементов.",
      "starter": "def pair_count(n):\n    pass",
      "solution": "def pair_count(n):\n    return n*(n-1)//2",
      "tests": [
        "assert pair_count(5)==10",
        "assert pair_count(0)==0",
        "assert pair_count(1)==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-stack",
    "chapter": 0,
    "pages": "",
    "goal": "Применять порядок LIFO.",
    "explanation": "Стек возвращает последний добавленный элемент первым. Список поддерживает append и pop с конца; стек полезен для отмены действий и проверки вложенных скобок.",
    "example": "stack=[]\nstack.append('A'); stack.append('B')\nprint(stack.pop(),stack.pop())",
    "output": "B A",
    "mistake": "pop пустого списка вызывает IndexError; сначала проверяй наличие элементов.",
    "practice": {
      "type": "code",
      "prompt": "Проверь баланс круглых скобок в строке, игнорируя прочие символы.",
      "starter": "def balanced(text):\n    pass",
      "solution": "def balanced(text):\n    stack=[]\n    for char in text:\n        if char=='(': stack.append(char)\n        elif char==')':\n            if not stack: return False\n            stack.pop()\n    return not stack",
      "tests": [
        "assert balanced('(a(b))')",
        "assert not balanced(')(')",
        "assert not balanced('(()')"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-queue",
    "chapter": 0,
    "pages": "",
    "goal": "Применять порядок FIFO.",
    "explanation": "Очередь обслуживает самый ранний элемент первой. collections.deque позволяет быстро добавлять справа и извлекать слева. Это удобнее удаления начала обычного списка.",
    "example": "from collections import deque\nq=deque(['A','B'])\nprint(q.popleft(),q.popleft())",
    "output": "A B",
    "mistake": "pop удаляет справа; для FIFO нужен popleft.",
    "practice": {
      "type": "code",
      "prompt": "Верни первые n обслуженных заявок в порядке поступления; заявок может быть меньше n.",
      "starter": "def serve(items,n):\n    pass",
      "solution": "from collections import deque\ndef serve(items,n):\n    q=deque(items)\n    return [q.popleft() for _ in range(min(n,len(q)))]",
      "tests": [
        "assert serve(['a','b','c'],2)==['a','b']",
        "assert serve(['a'],5)==['a']"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "4.1-search",
    "chapter": 0,
    "pages": "",
    "goal": "Искать значение в отсортированной последовательности.",
    "explanation": "Двоичный поиск сравнивает цель с серединой интервала и отбрасывает половину. Границы должны уменьшаться на каждом шаге. Для отсортированного списка число сравнений растёт логарифмически.",
    "example": "from bisect import bisect_left\nprint(bisect_left([2,4,8],4))",
    "output": "1",
    "mistake": "Не применяй двоичный поиск к неотсортированным данным; позиция вставки не всегда означает совпадение.",
    "practice": {
      "type": "code",
      "prompt": "Верни индекс target в отсортированном списке уникальных чисел, либо -1.",
      "starter": "def search(values,target):\n    pass",
      "solution": "def search(values,target):\n    lo,hi=0,len(values)-1\n    while lo<=hi:\n        mid=(lo+hi)//2\n        if values[mid]==target: return mid\n        if values[mid]<target: lo=mid+1\n        else: hi=mid-1\n    return -1",
      "tests": [
        "assert search([1,3,5],5)==2",
        "assert search([1,3,5],2)==-1",
        "assert search([],1)==-1"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "3.1-exceptions",
    "chapter": 10,
    "pages": "206–215",
    "goal": "Обрабатывать ожидаемые ошибки.",
    "explanation": "try выполняет потенциально проблемный код; except перехватывает указанный тип ошибки. Обрабатывай только ожидаемые исключения, не скрывая неожиданные сбои.",
    "example": "try:\n    print(int('x'))\nexcept ValueError:\n    print('Некорректное число')",
    "output": "Некорректное число",
    "mistake": "Не используй голый except для любой ошибки: он скрывает лишние проблемы.",
    "practice": {
      "type": "code",
      "prompt": "Верни целое число из строки, либо None при ValueError.",
      "starter": "def parse_number(text):\n    pass",
      "solution": "def parse_number(text):\n    try: return int(text)\n    except ValueError: return None",
      "tests": [
        "assert parse_number('42')==42",
        "assert parse_number('x') is None"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-finally",
    "chapter": 0,
    "pages": "",
    "goal": "Гарантировать очистку ресурсов.",
    "explanation": "finally выполняется при обычном завершении try и при исключении. Для файлов предпочитай with, который автоматически закрывает ресурс. Не возвращай значение из finally, если не хочешь скрыть исходную ошибку.",
    "example": "try:\n    print('работа')\nfinally:\n    print('очистка')",
    "output": "работа\nочистка",
    "mistake": "finally не означает, что исключение обработано: оно может продолжить распространение.",
    "practice": {
      "type": "code",
      "prompt": "Вызови work(), верни результат и гарантированно вызови cleanup().",
      "starter": "def execute(work,cleanup):\n    pass",
      "solution": "def execute(work,cleanup):\n    try: return work()\n    finally: cleanup()",
      "tests": [
        "log=[]; assert execute(lambda:3,lambda:log.append('done'))==3 and log==['done']",
        "log=[]\ndef fail(): raise ValueError()\ntry: execute(fail,lambda:log.append('done'))\nexcept ValueError: pass\nelse: raise AssertionError('missing error')\nassert log==['done']"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-raise",
    "chapter": 0,
    "pages": "",
    "goal": "Сообщать о нарушениях контракта.",
    "explanation": "raise создаёт исключение и прерывает текущий путь. ValueError подходит для значения правильного типа, но недопустимого диапазона. Проверяй вход до изменения состояния.",
    "example": "def age(n):\n    if n<0: raise ValueError('negative')\n    return n\nprint(age(21))",
    "output": "21",
    "mistake": "Не возвращай объект ValueError вместо raise: вызывающий код не получит исключение.",
    "practice": {
      "type": "code",
      "prompt": "Верни количество товара, если оно неотрицательно, иначе подними ValueError.",
      "starter": "def quantity(n):\n    pass",
      "solution": "def quantity(n):\n    if n<0: raise ValueError('negative quantity')\n    return n",
      "tests": [
        "assert quantity(0)==0 and quantity(5)==5",
        "try: quantity(-1)\nexcept ValueError: pass\nelse: raise AssertionError('missing error')"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-json",
    "chapter": 10,
    "pages": "215–221",
    "goal": "Сохранять и восстанавливать структурированные данные.",
    "explanation": "json.dumps преобразует совместимые значения в текст JSON, json.loads выполняет обратное преобразование. Для файлов используются dump и load. JSON не сохраняет все Python-типы без преобразования.",
    "example": "import json\ntext=json.dumps({'done':True})\nprint(json.loads(text)['done'])",
    "output": "True",
    "mistake": "JSON использует true, false и null, а Python — True, False, None. Не используй eval для разбора.",
    "practice": {
      "type": "code",
      "prompt": "Из JSON-строки со списком задач верни названия выполненных задач.",
      "starter": "def done_names(text):\n    pass",
      "solution": "import json\ndef done_names(text):\n    return [x['name'] for x in json.loads(text) if x['done']]",
      "tests": [
        "assert done_names('[{\"name\":\"a\",\"done\":true},{\"name\":\"b\",\"done\":false}]')==['a']",
        "assert done_names('[]')==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-csv",
    "chapter": 16,
    "pages": "347–361",
    "goal": "Читать табличный текст с учётом кавычек.",
    "explanation": "CSV хранит строки записей и разделители полей. csv.DictReader использует заголовки как ключи. Поля читаются как строки, поэтому числа нужно преобразовывать. В браузере удобно работать с io.StringIO.",
    "example": "import csv,io\nrows=csv.DictReader(io.StringIO('name,score\\nAda,7'))\nprint(next(rows)['score'])",
    "output": "7",
    "mistake": "split(',') ломается на полях с запятыми внутри кавычек.",
    "practice": {
      "type": "code",
      "prompt": "Верни сумму столбца amount из CSV-строки с заголовком.",
      "starter": "def csv_total(text):\n    pass",
      "solution": "import csv,io\ndef csv_total(text):\n    return sum(int(row['amount']) for row in csv.DictReader(io.StringIO(text)))",
      "tests": [
        "assert csv_total('name,amount\\nA,2\\nB,5\\n')==7",
        "assert csv_total('name,amount\\n')==0"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-files",
    "chapter": 10,
    "pages": "196–206",
    "goal": "Читать и записывать текст с безопасным закрытием.",
    "explanation": "with open(..., encoding='utf-8') закрывает файл при выходе из блока. Режим r читает, w перезаписывает, a добавляет. В браузере файловая система виртуальная, между запусками её состояние не гарантируется.",
    "example": "with open('note.txt','w',encoding='utf-8') as f:\n    f.write('Python')\nwith open('note.txt',encoding='utf-8') as f:\n    print(f.read())",
    "output": "Python",
    "mistake": "Режим w уничтожает старое содержимое файла; используй a для дополнения.",
    "practice": {
      "type": "code",
      "prompt": "Реализуй read_nonempty(path): верни непустые очищенные строки файла.",
      "starter": "def read_nonempty(path):\n    pass",
      "solution": "def read_nonempty(path):\n    with open(path,encoding='utf-8') as f:\n        return [line.strip() for line in f if line.strip()]",
      "tests": [
        "with open('pylearn_test.txt','w',encoding='utf-8') as f: f.write(' a \\n\\nб\\n')\nassert read_nonempty('pylearn_test.txt')==['a','б']",
        "with open('pylearn_empty.txt','w',encoding='utf-8') as f: f.write('')\nassert read_nonempty('pylearn_empty.txt')==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "7.1-pure",
    "chapter": 0,
    "pages": "",
    "goal": "Отделять вычисление от побочных эффектов.",
    "explanation": "Чистая функция при одинаковых входах возвращает одинаковый результат и не меняет внешнее состояние. Это упрощает тесты. Ввод, запись файлов и вывод размещай на границах приложения.",
    "example": "def discounted(price):\n    return price*90//100\nprint(discounted(100))",
    "output": "90",
    "mistake": "Изменение переданного списка — побочный эффект, даже без глобальных переменных.",
    "practice": {
      "type": "code",
      "prompt": "Верни новый список с удвоенными числами, не изменяя исходный.",
      "starter": "def doubled(values):\n    pass",
      "solution": "def doubled(values):\n    return [v*2 for v in values]",
      "tests": [
        "a=[1,2]; assert doubled(a)==[2,4] and a==[1,2]",
        "assert doubled([])==[]"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-assert",
    "chapter": 11,
    "pages": "222–229",
    "goal": "Проверять ожидаемое поведение кода.",
    "explanation": "assert проверяет условие и поднимает AssertionError, если оно ложно. В книге для систематических тестов используется unittest; assert в PyLearn служит компактной проверкой. Не используй assert для обязательной проверки пользовательского ввода.",
    "example": "def add(a,b): return a+b\nassert add(2,3)==5\nprint('Тест пройден')",
    "output": "Тест пройден",
    "mistake": "При оптимизированном запуске Python инструкции assert могут быть отключены.",
    "practice": {
      "type": "code",
      "prompt": "Напиши check_add(add), проверяющую через assert сложение 2+3 и -1+1.",
      "starter": "def check_add(add):\n    pass",
      "solution": "def check_add(add):\n    assert add(2,3)==5\n    assert add(-1,1)==0",
      "tests": [
        "check_add(lambda a,b:a+b)",
        "try: check_add(lambda a,b:a-b)\nexcept AssertionError: pass\nelse: raise AssertionError('test did not fail')"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "8.1-edge",
    "chapter": 11,
    "pages": "222–235",
    "goal": "Проверять границы и исключения.",
    "explanation": "Раздели входы на классы: обычные, пустые, минимальные, максимальные и ошибочные. Для каждого класса выбери представителя. Тест должен сообщать, какое поведение нарушено.",
    "example": "def eligible(age): return age>=18\nassert not eligible(17)\nassert eligible(18)\nprint('Граница проверена')",
    "output": "Граница проверена",
    "mistake": "Проверка только значений 20 и 30 не ловит ошибку на границе 18.",
    "practice": {
      "type": "code",
      "prompt": "Напиши clamp(n,low,high) для low<=high, ограничивающую число диапазоном.",
      "starter": "def clamp(n,low,high):\n    pass",
      "solution": "def clamp(n,low,high):\n    return max(low,min(n,high))",
      "tests": [
        "assert clamp(3,1,5)==3",
        "assert clamp(0,1,5)==1",
        "assert clamp(9,1,5)==5"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "4.1-budget",
    "chapter": 0,
    "pages": "",
    "goal": "Собрать отчёт из записей о расходах.",
    "explanation": "Определи формат записи и правила агрегации. Сначала накопи суммы по категориям, затем отдельно отображай результат. Используй целые суммы и проверяй пустой список.",
    "example": "expenses=[('food',5),('food',3),('travel',2)]\nprint(sum(amount for _,amount in expenses))",
    "output": "10",
    "mistake": "Не используй float для точных денежных расчётов; договорись о единицах суммы.",
    "practice": {
      "type": "code",
      "prompt": "Верни словарь суммарных расходов по категориям из пар (категория, сумма).",
      "starter": "def budget(expenses):\n    pass",
      "solution": "def budget(expenses):\n    result={}\n    for category,amount in expenses:\n        result[category]=result.get(category,0)+amount\n    return result",
      "tests": [
        "assert budget([('food',5),('food',3),('travel',2)])=={'food':8,'travel':2}",
        "assert budget([])=={}"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  },
  {
    "id": "10.1-project",
    "chapter": 0,
    "pages": "",
    "goal": "Построить самостоятельный анализатор текста.",
    "explanation": "Разбей задачу на нормализацию, разбиение на слова и подсчёт. Определи правила токенизации заранее. Здесь словом считается последовательность непробельных символов; знаки препинания остаются частью слова.",
    "example": "from collections import Counter\nprint(dict(Counter('Code code test'.lower().split())))",
    "output": "{'code': 2, 'test': 1}",
    "mistake": "Не меняй правила токенизации между тестами: 'code!' и 'code' здесь разные слова.",
    "practice": {
      "type": "code",
      "prompt": "Верни словарь частот слов без учёта регистра, используя split без аргументов.",
      "starter": "def word_report(text):\n    pass",
      "solution": "from collections import Counter\ndef word_report(text):\n    return dict(Counter(text.lower().split()))",
      "tests": [
        "assert word_report('Code code test')=={'code':2,'test':1}",
        "assert word_report('  ')=={}",
        "assert word_report('a! a')=={'a!':1,'a':1}"
      ],
      "hint": "Проверь контракт функции и используй разобранный пример.",
      "explain": "Сравни результат с требованиями и проверь граничные случаи."
    }
  }
];
