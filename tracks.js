/**
 * ТРЕКИ И СЦЕНАРИИ — ЭНДШПИЛЬ · МОЯ МАМА
 * Таймкоды применены по LRC пользователя.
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
        end: 19.27,
        text: "Эндшпиль — Моя Мама",
        widget: "intro",
        theme: "theme-night"
      },

      // [Интро / Запев]
      {
        start: 19.27,
        end: 22.6,
        text: "Ты была первой, кто меня узнала",
        widget: "first_light",
        theme: "theme-warm"
      },
      {
        start: 22.6,
        end: 24.58,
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
        start: 24.58,
        end: 27.44,
        text: "Твоя молитва меня ведёт",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 27.44,
        end: 29.51,
        text: "Мама, мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 29.51,
        end: 32.37,
        text: "Я растворяюсь в любви твоей, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 32.37,
        end: 34.56,
        text: "Мама, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 34.56,
        end: 37.83,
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
        start: 37.83,
        end: 40.6,
        text: "Мама, мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },

      // [Куплет]
      {
        start: 40.6,
        end: 42.76,
        text: "Обернись, посмотри, как мы жили",
        widget: "memories",
        theme: "theme-sunset"
      },
      {
        start: 42.76,
        end: 44.82,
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
        start: 44.82,
        end: 49.57,
        text: "Самый сильный, незаменимый человек",
        widget: "shield",
        theme: "theme-warm"
      },
      {
        start: 49.57,
        end: 50.61,
        text: "Моя мама",
        widget: "shield",
        theme: "theme-warm"
      },
      {
        start: 50.61,
        end: 52.96,
        text: "Я люблю от земли и до неба",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 52.96,
        end: 54.68,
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
        start: 54.68,
        end: 57.3,
        text: "О тебе лишь мой путь и победы",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 57.3,
        end: 60.27,
        text: "Дала жизнь, дала веру",
        widget: "prayer",
        theme: "theme-prayer"
      },

      // [Припев 1]
      {
        start: 60.27,
        end: 63.1,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 63.1,
        end: 65.73,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 65.73,
        end: 68.22,
        text: "Ночь пройдёт, моя мама",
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
        start: 68.22,
        end: 70.42,
        text: "(Приду к тебе)",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 70.42,
        end: 73.18,
        text: "Знаю как, моя мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 73.18,
        end: 75.7,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 75.7,
        end: 78.66,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 78.66,
        end: 80.45,
        text: "Моя",
        widget: "love_ocean",
        theme: "theme-rose"
      },

      // [Припев 2]
      {
        start: 80.45,
        end: 83.25,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 83.25,
        end: 85.66,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 85.66,
        end: 88.39,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 88.39,
        end: 90.42,
        text: "(Приду к тебе)",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 90.42,
        end: 93.43,
        text: "Знаю как, моя мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 93.43,
        end: 95.74,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 95.74,
        end: 98.98,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 98.98,
        end: 100.53,
        text: "Моя",
        widget: "love_ocean",
        theme: "theme-rose"
      },

      // [Хук: Мой дом, мама]
      {
        start: 100.53,
        end: 102.31,
        text: "Мой дом, мама",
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
        start: 102.31,
        end: 103.53,
        text: "Там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 103.53,
        end: 105.64,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 105.64,
        end: 107.18,
        text: "Мой дом, мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 107.18,
        end: 108.38,
        text: "Там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 108.38,
        end: 110.75,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 110.75,
        end: 112.1,
        text: "Мой дом, мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 112.1,
        end: 113.43,
        text: "Там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 113.43,
        end: 115.78,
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
        start: 115.78,
        end: 117.16,
        text: "Мой дом, мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 117.16,
        end: 118.25,
        text: "Там мама",
        widget: "home",
        theme: "theme-home"
      },
      {
        start: 118.25,
        end: 121.54,
        text: "Где мама, ты? (мама)",
        widget: "home",
        theme: "theme-home"
      },

      // [Финальный припев]
      {
        start: 121.54,
        end: 123.95,
        text: "Улыбнись, моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 123.95,
        end: 126.44,
        text: "Свет мой — моя мама",
        widget: "smile",
        theme: "theme-dawn"
      },
      {
        start: 126.44,
        end: 128.7,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 128.7,
        end: 131.06,
        text: "(Приду к тебе)",
        widget: "angel",
        theme: "theme-sky"
      },
      {
        start: 131.06,
        end: 133.87,
        text: "Знаю как, моя мама",
        widget: "prayer",
        theme: "theme-prayer"
      },
      {
        start: 133.87,
        end: 136.11,
        text: "Любовь несёт, моя мама",
        widget: "love_ocean",
        theme: "theme-rose"
      },
      {
        start: 136.11,
        end: 139.18,
        text: "Ночь пройдёт, моя мама",
        widget: "night_pass",
        theme: "theme-night"
      },
      {
        start: 139.18,
        end: 141.75,
        text: "Приду, к тебе",
        widget: "shield",
        theme: "theme-warm"
      },

      // [Аутро — голосовое сообщение]
      {
        start: 141.75,
        end: 146.32,
        text: "Бабуля, ты самая лучшая в мире",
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
        start: 146.32,
        end: 150.73,
        text: "Мы тебя любим до луны и обратно",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 150.73,
        end: 152.22,
        text: "Сто раз",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 152.22,
        end: 157.27,
        text: "Ты самая красивая, самая добрая",
        widget: "grandma",
        theme: "theme-outro"
      },
      {
        start: 157.27,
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
