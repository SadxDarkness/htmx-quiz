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
    ],
  },
];

async function main() {
  for (const quiz of quizzes) {
    const { questions, ...quizData } = quiz;

    await prisma.quiz.upsert({
      where: { slug: quizData.slug },
      update: {
        title: quizData.title,
        description: quizData.description,
      },
      create: {
        ...quizData,
        questions: {
          create: questions.map((question) => {
            const { options, ...questionData } = question;
            return {
              ...questionData,
              options: { create: options },
            };
          }),
        },
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
