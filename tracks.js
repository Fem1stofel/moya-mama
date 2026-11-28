/**
 * ТРЕКИ И СЦЕНАРИИ — ЭНДШПИЛЬ · МОЯ МАМА
 * Таймкоды выверены по аудио-дорожке и 50ms вокально-басовому профилю (164.21 сек).
 */

const TRACKS_CONFIG = [
  {
    id: "moya_mama",
    title: "Моя Мама",
    artist: "Эндшпиль",
    audio: "Эндшпиль Моя Мама.mp3",
    duration: 164.21,
    lyrics: [
      {
        start: 0.0,
        end: 19.3,
        text: "Эндшпиль — Моя Мама",
        widget: "intro",
        theme: "theme-night"
      },

      // [Интро / Запев]
      {
        start: 19.3,
        end: 23.3,
        text: "Ты была первой, кто меня узнала",
        widget: "first_light",
        theme: "theme-warm"
      },
      {
        start: 23.3,
        end: 24.55,
        text: "Мама, мама",
        widget: "first_light",
        theme: "theme-warm",
        notification: {
          app: "Telegram",
          sender: "Мама 🤍",
          icon: "💬",
          text: "Ты покушал? Надень шапку, на улице прохладно...",
          time: "сейчас"
        }
      },
      {
        start: 24.55,
        end: 28.35,
        text: "Твоя молитва меня ведёт",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 28.35,
        end: 29.6,
        text: "Мама, мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 29.6,
        end: 33.4,
        text: "Я растворяюсь в любви твоей, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 33.4,
        end: 34.65,
        text: "Мама, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 34.65,
        end: 38.45,
        text: "Самая милая, самая лучшая",
        widget: "love_ocean",
        theme: "theme-rose",
        notification: {
          app: "Заметки",
          sender: "Важное 🕊️",
          icon: "📝",
          text: "Позвонить маме сегодня и просто сказать, как сильно люблю.",
          time: "сейчас"
        }
      },
      {
        start: 38.45,
        end: 40.35,
        text: "Мама, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },

      // [Куплет]
      {
        start: 40.35,
        end: 43.35,
        text: "Обернись, посмотри, как мы жили",
        widget: "memories",
        theme: "theme-sunset"
      },
      {
        start: 43.35,
        end: 45.4,
        text: "Ты сворачивала горы ради нас",
        widget: "memories",
        theme: "theme-sunset",
        notification: {
          app: "Фото",
          sender: "Воспоминания 📸",
          icon: "🏔️",
          text: "Найдено фото из детства — она всегда держала тебя за руку.",
          time: "тогда"
        }
      },
      {
        start: 45.4,
        end: 49.5,
        text: "Самый сильный, незаменимый человек",
        widget: "shield",
        theme: "theme-warm"
      },
      {
        start: 49.5,
        end: 50.45,
        text: "Моя мама",
        widget: "shield",
        theme: "theme-warm"
      },
      {
        start: 50.45,
        end: 53.2,
        text: "Я люблю от земли и до неба",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 53.2,
        end: 55.1,
        text: "Моя душа, ты мой ангел",
        widget: "angel",
        theme: "theme-sky",
        notification: {
          app: "Telegram",
          sender: "Мама 🤍",
          icon: "🕊️",
          text: "Береги себя, родной. Я всегда за тебя молюсь.",
          time: "сейчас"
        }
      },
      {
        start: 55.1,
        end: 58.15,
        text: "О тебе лишь мой путь и победы",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 58.15,
        end: 60.65,
        text: "Дала жизнь, дала веру",
        widget: "prayer",
        theme: "theme-prayer"
      },

      // [Припев 1]
      {
        start: 60.65,
        end: 62.4,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 62.4,
        end: 63.6,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 63.6,
        end: 65.65,
        text: "Ночь пройдёт, моя мама (Приду к тебе)",
        widget: "night_pass",
        theme: "theme-night",
        notification: {
          app: "Напоминания",
          sender: "Скоро ✨",
          icon: "🌅",
          text: "Ночь пройдёт — и я обязательно приду к тебе.",
          time: "сейчас"
        }
      },
      {
        start: 65.65,
        end: 67.45,
        text: "Знаю как, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 67.45,
        end: 68.75,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 68.75,
        end: 70.7,
        text: "Ночь пройдёт, моя мама... Моя",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 70.7,
        end: 72.5,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 72.5,
        end: 73.7,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 73.7,
        end: 75.75,
        text: "Ночь пройдёт, моя мама (Приду к тебе)",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 75.75,
        end: 77.6,
        text: "Знаю как, моя мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 77.6,
        end: 78.85,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 78.85,
        end: 80.8,
        text: "Ночь пройдёт, моя мама... Моя",
        widget: "night_pass",
        theme: "theme-night"
      },

      // [Хук: Мой дом, мама — часть 1]
      {
        start: 80.8,
        end: 83.35,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home",
        notification: {
          app: "Локатор",
          sender: "Мой дом 📍",
          icon: "🏠",
          text: "Дом — это не адрес. Дом — это там, где мама.",
          time: "всегда"
        }
      },
      {
        start: 83.35,
        end: 85.95,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 85.95,
        end: 88.4,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 88.4,
        end: 90.95,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 90.95,
        end: 93.45,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 93.45,
        end: 96.0,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 96.0,
        end: 97.8,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 97.8,
        end: 100.7,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },

      // [Хук: Мой дом, мама — часть 2]
      {
        start: 100.7,
        end: 103.5,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 103.5,
        end: 105.75,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home",
        notification: {
          app: "Сообщения",
          sender: "Маме 💌",
          icon: "🤍",
          text: "Спасибо тебе за жизнь, за веру и за каждое тёплое слово.",
          time: "сейчас"
        }
      },
      {
        start: 105.75,
        end: 108.6,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 108.6,
        end: 111.1,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 111.1,
        end: 113.65,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 113.65,
        end: 115.85,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 115.85,
        end: 118.7,
        text: "Мой дом, мама, там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 118.7,
        end: 121.25,
        text: "Где мама, ты? (мама...)",
        widget: "home",
        theme: "theme-home"
      },

      // [Финальный припев]
      {
        start: 121.25,
        end: 122.9,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 122.9,
        end: 124.2,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 124.2,
        end: 126.55,
        text: "Ночь пройдёт, моя мама (Приду к тебе)",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 126.55,
        end: 128.2,
        text: "Знаю как, моя мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 128.2,
        end: 129.75,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 129.75,
        end: 131.35,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 131.35,
        end: 133.05,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 133.05,
        end: 134.2,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 134.2,
        end: 136.65,
        text: "Ночь пройдёт, моя мама (Приду к тебе)",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 136.65,
        end: 138.3,
        text: "Знаю как, моя мама",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 138.3,
        end: 139.8,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 139.8,
        end: 141.75,
        text: "Ночь пройдёт, моя мама (Приду к тебе)",
        widget: "shield",
        theme: "theme-warm"
      },

      // [Аутро — голосовое сообщение]
      {
        start: 141.75,
        end: 144.0,
        text: "Бабуля...",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 144.0,
        end: 146.8,
        text: "Ты самая лучшая в мире",
        widget: "grandma",
        theme: "theme-outro",
        notification: {
          app: "Telegram",
          sender: "Самые родные 🌙",
          icon: "🎙️",
          text: "Мы тебя любим до луны и обратно — сто раз! 🤍",
          time: "сейчас"
        }
      },
      {
        start: 146.8,
        end: 150.8,
        text: "Мы тебя любим до луны и обратно",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 150.8,
        end: 152.5,
        text: "Сто раз!",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 152.5,
        end: 154.1,
        text: "Ты самая красивая",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 154.1,
        end: 156.9,
        text: "Ты самая добрая",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 156.9,
        end: 164.21,
        text: "Спасибо Богу за то, что ты у нас есть",
        widget: "grandma",
        theme: "theme-outro"
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.TRACKS_CONFIG = TRACKS_CONFIG;
}
