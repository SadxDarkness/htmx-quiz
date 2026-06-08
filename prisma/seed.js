const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const quizzes = [
  {
    slug: 'http-basics',
    title: 'HTTP: основы',
    description: 'Методы, коды ответов и заголовки',
    questions: [
      {
        text: 'Какой HTTP-метод обычно используют для получения ресурса?',
        order: 1,
        options: [
          { text: 'GET', isCorrect: true },
          { text: 'POST', isCorrect: false },
          { text: 'DELETE', isCorrect: false },
        ],
      },
      {
        text: 'Какой код означает «ресурс не найден»?',
        order: 2,
        options: [
          { text: '200', isCorrect: false },
          { text: '404', isCorrect: true },
          { text: '500', isCorrect: false },
        ],
      },
      {
        text: 'Заголовок Content-Type указывает…',
        order: 3,
        options: [
          { text: 'Тип тела ответа или запроса', isCorrect: true },
          { text: 'IP клиента', isCorrect: false },
          { text: 'Версию Node.js', isCorrect: false },
        ],
      },
      {
        text: 'Какой метод обычно используют для отправки данных на сервер?',
        order: 4,
        options: [
          { text: 'POST', isCorrect: true },
          { text: 'GET', isCorrect: false },
          { text: 'HEAD', isCorrect: false },
        ],
      },
      {
        text: 'Код 500 означает…',
        order: 5,
        options: [
          { text: 'Ошибку на стороне сервера', isCorrect: true },
          { text: 'Успешный ответ', isCorrect: false },
          { text: 'Редирект', isCorrect: false },
        ],
      },
      {
        text: 'Заголовок Authorization используют для…',
        order: 6,
        options: [
          { text: 'Передачи учётных данных или токена', isCorrect: true },
          { text: 'Указания кодировки страницы', isCorrect: false },
          { text: 'Кэширования ответа', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'git-basics',
    title: 'Git: базовые команды',
    description: 'Коммиты, ветки и удалённый репозиторий',
    questions: [
      {
        text: 'Какая команда создаёт новый коммит?',
        order: 1,
        options: [
          { text: 'git commit', isCorrect: true },
          { text: 'git push', isCorrect: false },
          { text: 'git branch', isCorrect: false },
        ],
      },
      {
        text: 'git push отправляет коммиты…',
        order: 2,
        options: [
          { text: 'На удалённый репозиторий', isCorrect: true },
          { text: 'Только в stash', isCorrect: false },
          { text: 'В .gitignore', isCorrect: false },
        ],
      },
      {
        text: 'git add добавляет изменения…',
        order: 3,
        options: [
          { text: 'В индекс (staging area)', isCorrect: true },
          { text: 'Сразу в удалённый репозиторий', isCorrect: false },
          { text: 'В .gitignore', isCorrect: false },
        ],
      },
      {
        text: 'git status показывает…',
        order: 4,
        options: [
          { text: 'Состояние рабочей директории и индекса', isCorrect: true },
          { text: 'Историю всех коммитов', isCorrect: false },
          { text: 'Список удалённых веток', isCorrect: false },
        ],
      },
      {
        text: 'git branch без аргументов показывает…',
        order: 5,
        options: [
          { text: 'Список локальных веток', isCorrect: true },
          { text: 'Только текущую ветку', isCorrect: false },
          { text: 'Удалённые теги', isCorrect: false },
        ],
      },
      {
        text: 'git pull по сути выполняет…',
        order: 6,
        options: [
          { text: 'git fetch и слияние изменений', isCorrect: true },
          { text: 'Только git push', isCorrect: false },
          { text: 'Удаление локальной ветки', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'html-css-basics',
    title: 'HTML и CSS',
    description: 'Разметка, селекторы и блочная модель',
    questions: [
      {
        text: 'Какой тег задаёт гиперссылку?',
        order: 1,
        options: [
          { text: '<a>', isCorrect: true },
          { text: '<link>', isCorrect: false },
          { text: '<href>', isCorrect: false },
        ],
      },
      {
        text: 'Свойство display: flex включает…',
        order: 2,
        options: [
          { text: 'Flexbox-раскладку', isCorrect: true },
          { text: 'Табличную вёрстку', isCorrect: false },
          { text: 'Абсолютное позиционирование', isCorrect: false },
        ],
      },
      {
        text: 'Селектор .menu выбирает элементы с…',
        order: 3,
        options: [
          { text: 'class="menu"', isCorrect: true },
          { text: 'id="menu"', isCorrect: false },
          { text: 'name="menu"', isCorrect: false },
        ],
      },
      {
        text: 'Селектор #header выбирает элемент с…',
        order: 4,
        options: [
          { text: 'id="header"', isCorrect: true },
          { text: 'class="header"', isCorrect: false },
          { text: 'name="header"', isCorrect: false },
        ],
      },
      {
        text: 'В блочной модели CSS padding — это…',
        order: 5,
        options: [
          { text: 'Внутренний отступ между содержимым и границей', isCorrect: true },
          { text: 'Внешний отступ за границей', isCorrect: false },
          { text: 'Толщина линии границы', isCorrect: false },
        ],
      },
      {
        text: 'Медиа-запрос @media используют для…',
        order: 6,
        options: [
          { text: 'Адаптивных стилей под размер экрана', isCorrect: true },
          { text: 'Подключения JavaScript', isCorrect: false },
          { text: 'Импорта шрифтов', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'javascript-basics',
    title: 'JavaScript: основы',
    description: 'Типы, функции и работа с DOM',
    questions: [
      {
        text: 'Как объявить константу в ES6?',
        order: 1,
        options: [
          { text: 'const x = 1', isCorrect: true },
          { text: 'constant x = 1', isCorrect: false },
          { text: 'let const x = 1', isCorrect: false },
        ],
      },
      {
        text: 'typeof [] в JavaScript возвращает…',
        order: 2,
        options: [
          { text: '"object"', isCorrect: true },
          { text: '"array"', isCorrect: false },
          { text: '"list"', isCorrect: false },
        ],
      },
      {
        text: 'document.querySelector() возвращает…',
        order: 3,
        options: [
          { text: 'Первый подходящий элемент', isCorrect: true },
          { text: 'Массив всех элементов', isCorrect: false },
          { text: 'Только id', isCorrect: false },
        ],
      },
      {
        text: 'Оператор === сравнивает значения…',
        order: 4,
        options: [
          { text: 'С учётом типа', isCorrect: true },
          { text: 'Без учёта типа', isCorrect: false },
          { text: 'Только строки', isCorrect: false },
        ],
      },
      {
        text: 'Стрелочная функция записывается как…',
        order: 5,
        options: [
          { text: '() => {}', isCorrect: true },
          { text: 'function => ()', isCorrect: false },
          { text: 'fn :: ()', isCorrect: false },
        ],
      },
      {
        text: 'JSON.parse() преобразует строку…',
        order: 6,
        options: [
          { text: 'В JavaScript-объект или массив', isCorrect: true },
          { text: 'В HTML-элемент', isCorrect: false },
          { text: 'В булево значение', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'sql-basics',
    title: 'SQL: основы',
    description: 'SELECT, WHERE и JOIN',
    questions: [
      {
        text: 'Какая команда выбирает данные из таблицы?',
        order: 1,
        options: [
          { text: 'SELECT', isCorrect: true },
          { text: 'GET', isCorrect: false },
          { text: 'FETCH', isCorrect: false },
        ],
      },
      {
        text: 'WHERE в запросе задаёт…',
        order: 2,
        options: [
          { text: 'Условие фильтрации строк', isCorrect: true },
          { text: 'Сортировку', isCorrect: false },
          { text: 'Имя таблицы', isCorrect: false },
        ],
      },
      {
        text: 'JOIN объединяет строки из…',
        order: 3,
        options: [
          { text: 'Нескольких таблиц', isCorrect: true },
          { text: 'Только одной таблицы', isCorrect: false },
          { text: 'Лог-файлов', isCorrect: false },
        ],
      },
      {
        text: 'ORDER BY в запросе задаёт…',
        order: 4,
        options: [
          { text: 'Порядок сортировки результатов', isCorrect: true },
          { text: 'Условие фильтрации', isCorrect: false },
          { text: 'Имя таблицы', isCorrect: false },
        ],
      },
      {
        text: 'PRIMARY KEY гарантирует…',
        order: 5,
        options: [
          { text: 'Уникальность строки в таблице', isCorrect: true },
          { text: 'Сортировку по алфавиту', isCorrect: false },
          { text: 'Шифрование данных', isCorrect: false },
        ],
      },
      {
        text: 'INSERT INTO добавляет…',
        order: 6,
        options: [
          { text: 'Новые строки в таблицу', isCorrect: true },
          { text: 'Новую таблицу в базу', isCorrect: false },
          { text: 'Индекс к колонке', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'docker-basics',
    title: 'Docker: основы',
    description: 'Образы, контейнеры и Dockerfile',
    questions: [
      {
        text: 'Docker-образ — это…',
        order: 1,
        options: [
          { text: 'Шаблон для создания контейнеров', isCorrect: true },
          { text: 'Запущенный процесс ОС', isCorrect: false },
          { text: 'Виртуальная машина', isCorrect: false },
        ],
      },
      {
        text: 'Команда docker ps показывает…',
        order: 2,
        options: [
          { text: 'Запущенные контейнеры', isCorrect: true },
          { text: 'Только образы', isCorrect: false },
          { text: 'Сетевые порты хоста', isCorrect: false },
        ],
      },
      {
        text: 'Dockerfile описывает…',
        order: 3,
        options: [
          { text: 'Шаги сборки образа', isCorrect: true },
          { text: 'Логи контейнера', isCorrect: false },
          { text: 'Права пользователя Linux', isCorrect: false },
        ],
      },
      {
        text: 'docker run создаёт и…',
        order: 4,
        options: [
          { text: 'Запускает контейнер из образа', isCorrect: true },
          { text: 'Удаляет образ', isCorrect: false },
          { text: 'Публикует образ в registry', isCorrect: false },
        ],
      },
      {
        text: 'docker build используют для…',
        order: 5,
        options: [
          { text: 'Сборки образа по Dockerfile', isCorrect: true },
          { text: 'Остановки контейнера', isCorrect: false },
          { text: 'Просмотра логов', isCorrect: false },
        ],
      },
      {
        text: 'Docker volume нужен для…',
        order: 6,
        options: [
          { text: 'Сохранения данных между перезапусками контейнера', isCorrect: true },
          { text: 'Ускорения сборки образа', isCorrect: false },
          { text: 'Шифрования сетевого трафика', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'networking-basics',
    title: 'Сети: основы',
    description: 'IP, DNS и порты',
    questions: [
      {
        text: 'DNS преобразует…',
        order: 1,
        options: [
          { text: 'Доменное имя в IP-адрес', isCorrect: true },
          { text: 'IP в MAC без таблиц', isCorrect: false },
          { text: 'Порт в протокол', isCorrect: false },
        ],
      },
      {
        text: 'Порт 443 обычно используется для…',
        order: 2,
        options: [
          { text: 'HTTPS', isCorrect: true },
          { text: 'FTP', isCorrect: false },
          { text: 'SSH', isCorrect: false },
        ],
      },
      {
        text: 'localhost указывает на…',
        order: 3,
        options: [
          { text: 'Текущий компьютер', isCorrect: true },
          { text: 'Публичный DNS', isCorrect: false },
          { text: 'Шлюз провайдера', isCorrect: false },
        ],
      },
      {
        text: 'Порт 80 обычно используется для…',
        order: 4,
        options: [
          { text: 'HTTP', isCorrect: true },
          { text: 'HTTPS', isCorrect: false },
          { text: 'SMTP', isCorrect: false },
        ],
      },
      {
        text: 'IP-адрес — это…',
        order: 5,
        options: [
          { text: 'Числовой идентификатор узла в сети', isCorrect: true },
          { text: 'Имя домена второго уровня', isCorrect: false },
          { text: 'MAC-адрес сетевой карты', isCorrect: false },
        ],
      },
      {
        text: 'HTTPS отличается от HTTP тем, что…',
        order: 6,
        options: [
          { text: 'Шифрует трафик с помощью TLS', isCorrect: true },
          { text: 'Работает только на порту 80', isCorrect: false },
          { text: 'Не использует TCP', isCorrect: false },
        ],
      },
    ],
  },
];

const createQuestions = (questions) =>
  questions.map((question) => {
    const { options, ...questionData } = question;
    return {
      ...questionData,
      options: { create: options },
    };
  });

async function main() {
  for (const quiz of quizzes) {
    const { questions, ...quizData } = quiz;

    const existing = await prisma.quiz.findUnique({
      where: { slug: quizData.slug },
    });

    if (existing) {
      await prisma.question.deleteMany({ where: { quizId: existing.id } });
      await prisma.quiz.update({
        where: { id: existing.id },
        data: {
          title: quizData.title,
          description: quizData.description,
          questions: { create: createQuestions(questions) },
        },
      });
    } else {
      await prisma.quiz.create({
        data: {
          ...quizData,
          questions: { create: createQuestions(questions) },
        },
      });
    }
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
