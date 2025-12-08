import Image from "next/image";

const makeImage = (
  name: string,
  width = 1200,
  height = 800,
  ext: "png" | "svg" = "svg",
) => ({
  src: `/images/${encodeURIComponent(name)}.${ext}`,
  width,
  height,
});

const images = {
  // Каркас экрана и карточек из свежих SVG
  heroFrame: makeImage("Rectangle 322", 1390, 531),
  heroLeft: makeImage("Rectangle 147", 563, 452, "png"),
  heroRight: makeImage("Rectangle 148", 793, 452),
  principleFrames: [
    makeImage("Rectangle 323", 408, 200, "png"),
    makeImage("Rectangle 324", 408, 200, "png"),
    makeImage("Rectangle 325", 408, 200, "png"),
  ],
  compositionFrames: [
    makeImage("Rectangle 168", 448, 493),
    makeImage("Rectangle 328", 448, 492),
    makeImage("Rectangle 168", 448, 493),
  ],
  contactFrame: makeImage("Group 88", 909, 493),
  contactLeft: makeImage("Rectangle 314", 563, 492),
  contactRight: makeImage("Rectangle 329", 333, 492),

  // Фото/контент и иконки из макета
  logo: makeImage("Group 1", 185, 42),
  logoSmall: makeImage("Group 1", 185, 42),
  routerClose: makeImage("Rectangle 323", 408, 200, "png"),
  screenMap: makeImage("Rectangle 324", 408, 200, "png"),
  fiberImg: makeImage("Rectangle 325", 408, 200, "png"),
  heroPhoto: makeImage("Rectangle 317", 290, 220, "png"),
  routerIcon: makeImage("mrnet мультироутер", 98, 33),
  clientsIcon: makeImage("клиентские устройства", 120, 30),
  staticIp: makeImage("статичный IP", 94, 12),
  sumServer: makeImage("mrnet суммирующий сервер", 105, 52),
  lanWifi: makeImage("LAN или Wi-Fi", 120, 20),
  internet: makeImage("Component 4", 334, 36),
  speed20: makeImage("20 Мбит/с", 70, 12),
  speed15: makeImage("15 Мбит/с", 70, 12),
  speed5: makeImage("5 Мбит/с", 60, 12),
  speed50: makeImage("50 Мбит/с", 70, 12),
  speedSum: makeImage("20 + 15 + 5 + 50 = 90 Мбит/с", 170, 12),

  // Текстовые SVG, чтобы совпасть с макетом
  heroTitle: makeImage(
    "РЕШЕНИЕ mrnet С ТЕХНОЛОГИЕЙ BONDING ОБЪЕДИНЯЕТ ВСЕ ДОСТУПНЫЕ КАНАЛЫ СВЯЗИ В ЕДИНЫЙ ВИРТУАЛЬНЫЙ КАНАЛ, СУММИРУЕТ СКОРОСТЬ ПЕРЕДАЧИ ДАННЫХ И ",
    687,
    170,
  ),
  heroSubtitle: makeImage(
    "Оставьте заявку и с вами свяжется менеджер и договорится о запуске пилота. Без необходимости отключения от текущего провайдера и заклю",
    704,
    62,
  ),
  heroCtaBg: makeImage("Rectangle 330", 678, 146),
  heroCtaText: makeImage("Оставить заявку", 140, 10),
  phoneSvg: makeImage("+ 7 (800) 600-35-38", 140, 13),
  headingPrinciple: makeImage("Принцип работы", 348, 30),
  headingScheme: makeImage("Схема работы решения mrnet", 637, 31),
  headingComposition: makeImage("Состав решения", 348, 25),
  headingSupport: makeImage("ТЕХПОДДЕРЖКА 24/7", 408, 34),
  contactLeftText: makeImage(
    "Хотите узнать больше, рассчитать стоимость или забрать устройство на бесплатный тест_",
    316,
    305,
  ),
};

const navItems = [
  "Технология",
  "Платформа",
  "Тест-драйв",
  "Схема",
  "Заявка",
];

const principles = [
  {
    title: "По «бондингу» агрегируем несколько операторов связи в мультирутере",
    image: images.routerClose,
    border: "border-orange-500/80",
  },
  {
    title: "Платформа управления в облаке обеспечивает мониторинг и управление",
    image: images.screenMap,
    border: "border-cyan-400/80",
  },
  {
    title: "Агрегирование нескольких каналов и облачная платформа повышают отказоустойчивость интернета",
    image: images.fiberImg,
    border: "border-orange-500/80",
  },
];

const composition = [
  {
    badge: "У клиента",
    title: "Мультирутер",
    desc: "Подключается к LTE/Wi‑Fi/LAN и везёт трафик по нескольким каналам параллельно. До 250 Мбит/с суммарно.",
    image: images.heroPhoto,
    border: "border-orange-500/80",
  },
  {
    badge: "В дата-центре / у клиента",
    title: "ПО «Бондинг»",
    desc: "Агрегирует трафик, шифрует и держит единую сессию даже при отвале канала.",
    image: images.routerClose,
    border: "border-cyan-400/80",
  },
  {
    badge: "В облаке",
    title: "Платформа управления",
    desc: "Мониторинг, перезапуск, обновления, отчёты по каналам и устройствам в одном интерфейсе.",
    image: images.screenMap,
    border: "border-cyan-400/80",
  },
];

const support = [
  { title: "Видим", text: "Работоспособность, сигнал, доступность каналов и узлов." },
  { title: "Делаем удалённо", text: "Настройка, перезапуск, обновление ПО — без выезда." },
  { title: "Отвечаем", text: "24/7: телефон, почта, Telegram. Живые инженеры." },
];

const operatorSpeeds = ["20 Мбит/с", "15 Мбит/с", "5 Мбит/с", "50 Мбит/с"];

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(0,216,230,0.25),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(255,77,0,0.2),transparent_30%),radial-gradient(circle_at_50%_60%,rgba(139,111,209,0.15),transparent_35%)]" />

      <div className="relative mx-auto max-w-screen-2xl px-4 pb-16 pt-6 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <Image {...images.logoSmall} alt="mrnet" className="h-6 w-auto" priority />
            <a href="tel:+78006003538" className="flex items-center gap-2 text-sm text-cyan-200 hover:text-cyan-100">
              <Image {...images.phoneSvg} alt="+7 (800) 600-35-38" className="h-[13px] w-auto" />
            </a>
          </div>
          <nav className="hidden flex-1 items-center justify-center gap-6 text-[11px] uppercase tracking-[0.18em] text-white/70 md:flex">
            {navItems.map((item) => (
              <a key={item} className="hover:text-white" href="#sections">
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-black shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
          >
            Оставить заявку
          </a>
        </header>

        <main className="mt-10 space-y-16 md:space-y-20">
          <section className="mt-4 flex justify-center">
            <div className="relative w-full max-w-[1390px]">
              <div className="relative aspect-[1390/531] overflow-hidden rounded-[18px]">
                <Image
                  {...images.heroFrame}
                  alt="Каркас первого экрана"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  priority
                />
                <div className="relative grid h-full gap-4 p-4 lg:grid-cols-[563px_1fr] lg:p-7">
                  <div className="relative overflow-hidden rounded-[16px] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)]">
                    <Image
                      {...images.heroLeft}
                      alt="Мультирутер mrnet"
                      className="absolute inset-0 h-full w-full object-cover"
                      priority
                    />
                  </div>
                  <div className="relative overflow-hidden rounded-[16px]">
                    <Image
                      {...images.heroRight}
                      alt="Градиент карточки"
                      className="absolute inset-0 h-full w-full object-cover"
                      priority
                    />
                    <div className="relative flex h-full flex-col gap-5 px-6 py-6 text-white md:px-8 md:py-7">
                      <Image
                        {...images.heroTitle}
                        alt="Решение mrnet"
                        className="h-auto w-full max-w-[720px]"
                        priority
                      />
                      <a href="#contact" className="relative inline-flex w-full max-w-[360px] items-center justify-center">
                        <Image {...images.heroCtaBg} alt="CTA фон" className="h-auto w-full" />
                        <Image
                          {...images.heroCtaText}
                          alt="Оставить заявку"
                          className="pointer-events-none absolute inset-0 m-auto h-auto w-[140px]"
                        />
                      </a>
                      <Image
                        {...images.heroSubtitle}
                        alt="Описание"
                        className="h-auto w-full max-w-[740px]"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="sections" className="space-y-6">
            <div className="flex justify-start">
              <Image {...images.headingPrinciple} alt="Принцип работы" className="h-auto w-[min(90%,340px)]" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {principles.map((card, idx) => (
                <div key={card.title} className="relative overflow-hidden rounded-3xl">
                  <Image
                    {...images.principleFrames[idx]}
                    alt="Фон карточки"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="relative flex h-full flex-col gap-3 p-3">
                    <div className="relative h-40 overflow-hidden rounded-[18px] bg-black/70 shadow-inner">
                      <Image
                        {...card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                    <p className="px-2 pb-2 text-[13px] font-semibold leading-relaxed text-white">
                      {card.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex justify-center">
              <Image {...images.headingScheme} alt="Схема работы решения mrnet" className="h-auto w-[min(90%,640px)]" />
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-[1390px]">
                <div className="relative aspect-[1390/531] overflow-hidden rounded-[18px] border border-cyan-400/80 bg-gradient-to-b from-[#050a13] via-[#07101b] to-[#050a13] shadow-[0_40px_90px_-60px_rgba(0,0,0,0.9)]">
                  <Image
                    {...images.heroFrame}
                    alt="Каркас схемы"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  />
                  <div className="relative flex h-full flex-col px-8 py-8 text-white sm:px-14">
                    <div className="grid gap-4 text-[11px] uppercase tracking-[0.18em] text-cyan-200 sm:grid-cols-[1fr_1fr_1fr]">
                      <p className="text-left">На стороне клиента</p>
                      <p className="text-center">Разные операторы</p>
                      <p className="text-right">Суммируем скорость по каналам</p>
                    </div>

                    <div className="relative mt-3 flex-1">
                      <div className="absolute left-[7%] top-1/4 flex flex-col items-center gap-3 text-[11px] text-white/80">
                        <Image {...images.clientsIcon} alt="клиентские устройства" className="h-7 w-auto" />
                        <Image {...images.lanWifi} alt="LAN или Wi‑Fi" className="h-4 w-auto" />
                        <div className="h-20 w-px bg-gradient-to-b from-cyan-400 via-cyan-400/60 to-cyan-400/0" />
                        <Image {...images.routerIcon} alt="mrnet мультирутер" className="h-8 w-auto" />
                        <p className="text-center text-white/70">мультирутер</p>
                      </div>

                      <div className="absolute left-1/2 top-8 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[11px] text-white/75">
                        <div className="flex flex-col items-center gap-2">
                          <div className="h-28 w-px bg-gradient-to-b from-cyan-400 via-cyan-300/60 to-cyan-400/0" />
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3 rounded-full border border-cyan-400/50 bg-black/50 px-4 py-2">
                              <span className="text-white/85">мобильная сеть</span>
                              <Image {...images.speed20} alt="20 Мбит/с" className="h-3 w-auto" />
                            </div>
                            <div className="flex items-center gap-3 rounded-full border border-cyan-400/50 bg-black/50 px-4 py-2">
                              <span className="text-white/85">мобильная сеть</span>
                              <Image {...images.speed15} alt="15 Мбит/с" className="h-3 w-auto" />
                            </div>
                            <div className="flex items-center gap-3 rounded-full border border-cyan-400/50 bg-black/50 px-4 py-2">
                              <span className="text-white/85">мобильная сеть</span>
                              <Image {...images.speed5} alt="5 Мбит/с" className="h-3 w-auto" />
                            </div>
                            <div className="flex items-center gap-3 rounded-full border border-cyan-400/50 bg-black/50 px-4 py-2">
                              <span className="text-white/85">оптическая сеть</span>
                              <Image {...images.speed50} alt="50 Мбит/с" className="h-3 w-auto" />
                            </div>
                          </div>
                          <Image {...images.speedSum} alt="Суммарная скорость" className="h-3 w-auto" />
                        </div>
                      </div>

                      <div className="absolute left-[80%] top-1/4 flex -translate-x-1/2 flex-col items-center gap-6 text-[11px] text-white/70">
                        <Image {...images.sumServer} alt="суммирующий сервер" className="h-12 w-auto" />
                        <Image {...images.staticIp} alt="статичный IP" className="h-5 w-auto" />
                        <Image {...images.internet} alt="интернет" className="h-9 w-auto" />
                      </div>

                      <div className="absolute left-[20%] right-[60%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-white/0 via-cyan-400 to-white/0" />
                      <div className="absolute left-[40%] right-[20%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-white/0 via-cyan-400 to-white/0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex justify-start">
              <Image {...images.headingComposition} alt="Состав решения" className="h-auto w-[min(90%,340px)]" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {composition.map((card, idx) => (
                <div key={card.title} className="relative overflow-hidden rounded-3xl">
                  <Image
                    {...images.compositionFrames[idx]}
                    alt="Фон карточки состава"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="relative flex h-full flex-col gap-4 p-4">
                    <div className="relative h-48 overflow-hidden rounded-[18px] bg-black/70">
                      <Image {...card.image} alt={card.title} className="h-full w-full object-cover" />
                    </div>
                    <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                      {card.badge}
                    </span>
                    <p className="text-lg font-semibold text-white">{card.title}</p>
                    <p className="text-sm leading-relaxed text-white/75">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex justify-start">
              <Image {...images.headingSupport} alt="Техподдержка 24/7" className="h-auto w-[min(90%,420px)]" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {support.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-black/70 p-5"
                >
                  <div className="flex items-center gap-2 text-cyan-300">
                    <span className="text-lg">0{idx + 1}</span>
                    <p className="text-base font-semibold text-white">{item.title}</p>
                  </div>
                  <p className="mt-2 text-sm text-white/70">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/80 px-5 py-4 text-sm text-white/70">
              Наши специалисты на связи круглосуточно: отвечают по телефону, в почте и Telegram.
            </div>
          </section>

          <section id="contact" className="flex justify-center">
            <div className="relative w-full max-w-[1100px]">
              <div className="relative aspect-[909/493] overflow-hidden rounded-[18px]">
                <Image
                  {...images.contactFrame}
                  alt="Каркас блока заявки"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                />
                <div className="relative grid h-full gap-4 p-4 lg:grid-cols-[1.05fr_0.95fr] lg:p-6">
                  <div className="relative overflow-hidden rounded-[16px]">
                    <Image
                      {...images.contactLeft}
                      alt="Градиент инфо-карточки"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="relative flex h-full flex-col justify-between gap-3 p-5 text-white">
                      <div className="space-y-3">
                        <Image
                          {...images.contactLeftText}
                          alt="Хотите узнать больше?"
                          className="h-auto w-full max-w-[320px]"
                        />
                        <p className="text-sm text-white/85">
                          Коротко опишите задачу — вернёмся с планом и сроками. Суммарная скорость до 250 Мбит/с с четырёх
                          каналов связи.
                        </p>
                      </div>
                      <Image {...images.logo} alt="mrnet" className="h-9 w-auto" />
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[16px]">
                    <Image
                      {...images.contactRight}
                      alt="Градиент формы"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="relative h-full space-y-4 p-5">
                      <p className="text-sm uppercase tracking-[0.12em] text-white">Услуга доступна только для юр. лиц</p>
                      <form className="mt-1 flex h-full flex-col gap-3">
                        {["Ваше имя *", "Оставьте ваши контакты", "Ваш телефон +7 (___) ___-__-__ *", "Ваш ник в tg"].map(
                          (label) => (
                            <input
                              key={label}
                              aria-label={label}
                              placeholder={label}
                              className="w-full rounded-full border border-white/25 bg-black/65 px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none transition focus:border-cyan-300 focus:bg-black/80"
                            />
                          ),
                        )}
                        <label className="flex items-start gap-2 text-[11px] text-white/80">
                          <input
                            type="checkbox"
                            className="mt-1 h-4 w-4 accent-cyan-400"
                            defaultChecked
                            aria-label="Согласие на обработку персональных данных"
                          />
                          <span>
                            Я даю согласие на обработку моих персональных данных. Ознакомиться с условиями — политика
                            обработки данных ООО «Ньюком Дистрибьюшн».
                          </span>
                        </label>
                        <button
                          type="submit"
                          className="mt-auto inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
                        >
                          НАЧАТЬ!
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="space-y-6 rounded-3xl border border-white/10 bg-black/80 p-6">
            <div className="grid gap-6 md:grid-cols-4">
              <div className="space-y-3">
                <Image {...images.logoSmall} alt="mrnet" className="h-6 w-auto" />
                <p className="text-xs text-white/60">Категорически новый интернет для бизнеса</p>
              </div>
              <div className="space-y-2 text-xs text-white/60">
                <p>ООО «Ньюком Дистрибьюшн»</p>
                <p>ОГРН 1207700420784</p>
                <p>Юридический адрес: 119017, Россия, Москва, ул. Большая Ордынка, д. 54 стр. 2</p>
              </div>
              <div className="space-y-2 text-xs text-white/60">
                <p>Почта: info@mrnet.ru</p>
                <p>График: 9:00–19:00 по Москве</p>
                <p>Поддержка: 24/7 — helpdesk@mrnet.ru, +7 (800) 600-35-38</p>
              </div>
              <div className="flex items-end justify-end">
                <Image {...images.logo} alt="mrnet" className="h-10 w-auto" />
              </div>
            </div>
            <p className="text-[11px] text-white/40">©2025 mrnet.ru · Все права защищены.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
