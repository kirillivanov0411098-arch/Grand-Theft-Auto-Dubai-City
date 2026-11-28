
export const missions = [
  {
    chapter: 1,
    title: "Первый угон",
    character: "CLAUDE",
    description: "Claude начинает свою криминальную историю."
  },
  {
    chapter: 1,
    title: "Погоня",
    character: "CLAUDE",
    description: "После угона Claude сталкивается с полицией."
  },
  {
    chapter: 1,
    title: "Старый знакомый",
    character: "MIKE",
    description: "Claude знакомится с Mike."
  },
  {
    chapter: 1,
    title: "Человек из прошлого",
    character: "JAMES",
    description: "Mike знакомит Claude с James."
  },
  {
    chapter: 1,
    title: "Ночной налёт",
    character: "JAMES",
    description: "Первое совместное задание заканчивается неожиданно."
  },
  {
    chapter: 2,
    title: "Новая команда",
    character: "CLAUDE",
    description: "Трое начинают работать вместе."
  },
  {
    chapter: 2,
    title: "Первые деньги",
    character: "CLAUDE",
    description: "Команда выполняет криминальное поручение."
  },
  {
    chapter: 2,
    title: "Проблемы с полицией",
    character: "CLAUDE",
    description: "Полиция начинает интересоваться Claude."
  },
  {
    chapter: 2,
    title: "Чужая территория",
    character: "CLAUDE",
    description: "Команда сталкивается с людьми Victor."
  },
  {
    chapter: 2,
    title: "Большое ограбление",
    character: "CLAUDE",
    description: "Команда проводит первое крупное ограбление."
  },
  {
    chapter: 3,
    title: "Ювелирный магазин",
    character: "CLAUDE",
    description: "Команда берётся за новое опасное дело."
  },
  {
    chapter: 3,
    title: "Последствия",
    character: "CLAUDE",
    description: "Полиция начинает расследование."
  },
  {
    chapter: 3,
    title: "Дорогая ошибка",
    character: "MIKE",
    description: "Ошибка Mike ставит команду под угрозу."
  },
  {
    chapter: 3,
    title: "Старые враги",
    character: "JAMES",
    description: "James встречает человека из своего прошлого."
  },
  {
    chapter: 3,
    title: "Предложение Victor",
    character: "VICTOR",
    description: "Victor предлагает Claude сотрудничество."
  },
  {
    chapter: 4,
    title: "Неожиданный звонок",
    character: "CLAUDE",
    description: "Claude получает предупреждение о предателе."
  },
  {
    chapter: 4,
    title: "Засада",
    character: "CLAUDE",
    description: "Команда попадает в ловушку людей Victor."
  },
  {
    chapter: 4,
    title: "Разделение",
    character: "CLAUDE",
    description: "Герои вынуждены разделиться."
  },
  {
    chapter: 4,
    title: "Правда о James",
    character: "JAMES",
    description: "Раскрывается важная тайна прошлого James."
  },
  {
    chapter: 4,
    title: "Последний шанс",
    character: "CLAUDE",
    description: "Claude собирает команду заново."
  },
  {
    chapter: 5,
    title: "Возвращение",
    character: "CLAUDE",
    description: "Команда возвращается в Дубай."
  },
  {
    chapter: 5,
    title: "Последствия войны",
    character: "CLAUDE",
    description: "Город меняется после масштабных событий."
  },
  {
    chapter: 5,
    title: "Старые долги",
    character: "JAMES",
    description: "James встречается со старыми знакомыми."
  },
  {
    chapter: 5,
    title: "Последний союзник",
    character: "MIKE",
    description: "Mike находит союзника для команды."
  },
  {
    chapter: 5,
    title: "Большая погоня",
    character: "CLAUDE",
    description: "Claude участвует в масштабной погоне."
  },
  {
    chapter: 6,
    title: "Последняя встреча",
    character: "CLAUDE",
    description: "Claude получает приглашение от Victor."
  },
  {
    chapter: 6,
    title: "Предательство",
    character: "VICTOR",
    description: "Victor раскрывает свою ловушку."
  },
  {
    chapter: 6,
    title: "Последний бой",
    character: "CLAUDE",
    description: "Начинается решающее противостояние."
  },
  {
    chapter: 6,
    title: "Конец империи",
    character: "CLAUDE",
    description: "Claude добирается до Victor."
  },
  {
    chapter: 6,
    title: "Новая империя",
    character: "CLAUDE",
    description: "Финал первой части. Дубай. 10 лет спустя..."
  }
];

export function getMission(index) {
  return missions[index] || null;
}
