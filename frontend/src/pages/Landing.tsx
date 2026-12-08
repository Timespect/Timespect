import { Link } from 'react-router-dom'
import { Button, Heading, PixelBox, PixelFilters, Text } from '../../pixelization/index'

type Props = {
  onRegister?: () => void
  onLogin?: () => void
}

const pixelImg = 'object-contain [image-rendering:pixelated] [filter:url(#px-text)]'

const features = [
  { img: '/landing/convert.svg', text: 'Слайды в конспект без переписывания от руки' },
  { img: '/landing/clock.svg', text: 'Меньше переписывания, больше времени на учебу' },
  { img: '/landing/download.svg', text: 'Скачай результат и занимайся в удобном формате' },
]

// ширина блока с цифрой растёт, получается ступенька как в макете
const steps = [
  { n: '1', text: 'Загрузи презентацию', numWidth: '14%' },
  { n: '2', text: 'Выбери оформление', numWidth: '23%' },
  { n: '3', text: 'Получи результат', numWidth: '32%' },
]

// Координаты в процентах от картинки why.svg (экспорт группы: верх, волна, низ).
// left, top, width считаются от размеров картинки, descWidth в cqw (ширина картинки / 100).
const benefits = [
  {
    title: '1. Разнообразный почерк',
    text: 'Загружайте несколько образцов почерка, а сервис будет чередовать их в итоговом конспекте',
    left: 7.1, top: 4, width: 40, descWidth: 33.5,
  },
  {
    title: '2. Математические формулы',
    text: 'Распознаём и переносим формулы, сохраняя их структуру',
    left: 7.1, top: 21.5, width: 46, descWidth: 31,
  },
  {
    title: '3. Графики и\nдиаграммы',
    text: 'Обрабатываем визуальные материалы со слайдов, чтобы важная информация не терялась',
    left: 66.9, top: 52, width: 29, descWidth: 29,
  },
  {
    title: '4. Проверка распознанного текста',
    text: 'После OCR нейросеть исправляет возможные ошибки распознавания',
    left: 36.8, top: 73, width: 58, descWidth: 58,
  },
  {
    title: '5. Конспект по всей презентации',
    text: 'Можно загрузить несколько слайдов или файлов и получить материал по всей теме в одном месте',
    left: 26.6, top: 86.8, width: 58, descWidth: 46,
  },
]

const start = [
  {
    step: 'Шаг 1',
    title: 'Создай аккаунт',
    text: 'это нужно для сохранения твоего шрифта, а также конвертированных конспектов',
  },
  {
    step: 'Шаг 2',
    title: 'Загрузи свой почерк',
    text: 'для создания персонального шрифта',
  },
  {
    step: 'Шаг 3',
    title: 'Подожди обработки',
    text: 'после обработки ты сразу можешь начать конвертацию',
  },
]

export default function LandingPage({ onRegister, onLogin }: Props) {
  return (
    <>
      <PixelFilters />
      <main className="mx-auto max-w-5xl px-6 py-8">
        <header className="text-center">
          <Text className="font-chaos text-6xl">Таймспект</Text>
        </header>

        {/* Три плашки с преимуществами */}
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <li key={f.text} className="text-center">
              <PixelBox className="flex h-48 items-center justify-center p-4">
                <img src={f.img} alt="" className={`max-h-full ${pixelImg} max-w-full`} />
              </PixelBox>
              <Text className="mt-3 text-2xl leading-5">{f.text}</Text>
            </li>
          ))}
        </ul>

        {/* Как это работает */}
        <section aria-labelledby="how" className="mt-12">
          <Heading id="how" level={2} className='text-4xl'>
            Как это работает
          </Heading>
          <ol className="mt-4 grid gap-3">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-4">
                <PixelBox
                  className="grid place-items-center py-3 text-2xl"
                  style={{ width: s.numWidth }}
                >
                  <Text as="span">{s.n}</Text>
                </PixelBox>
                <PixelBox className="grid flex-1 place-items-center py-3 text-2xl">
                  <Text as="span">{s.text}</Text>
                </PixelBox>
              </li>
            ))}
          </ol>
        </section>

        {/* Почему именно мы */}
        <section aria-labelledby="why" className="mt-12">
          <Heading id="why" level={2} className='text-4xl'>
            Почему именно мы?
          </Heading>

          {/* От md и шире. Одна картинка (верх, волна, низ) и настоящий текст поверх неё */}
          <div className="relative mt-4 hidden [container-type:inline-size] md:block">
            <img
              src="/landing/why.svg"
              alt=""
              className="block h-auto w-full [image-rendering:pixelated]"
            />
            <ol>
              {benefits.map((b) => (
                <li
                  key={b.title}
                  className="absolute"
                  style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%` }}
                >
                  <Heading level={3} className="whitespace-pre text-[36px] mt-3 leading-6">
                    {b.title}
                  </Heading>
                  <Text
                    tone="muted"
                    className="mt-[0.8cqw] text-[max(20px,1.2cqw)] leading-5"
                    style={{ maxWidth: `${b.descWidth}cqw` }}
                  >
                    {b.text}
                  </Text>
                </li>
              ))}
            </ol>
          </div>

          {/* На телефонах без картинки, обычный список */}
          <ol className="mt-4 grid gap-6 md:hidden">
            {benefits.map((b) => (
              <li key={b.title}>
                <Heading level={3} className="whitespace-pre-line text-xl">
                  {b.title}
                </Heading>
                <Text tone="muted" className="mt-1 text-sm">
                  {b.text}
                </Text>
              </li>
            ))}
          </ol>
        </section>

        {/* Как начать */}
        <section aria-labelledby="start" className="mt-12">
          <Heading id="start" level={2} className='text-4xl'>
            Как начать пользоваться?
          </Heading>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {start.map((s) => (
              <PixelBox as="li" key={s.step} className="flex min-h-72 flex-col">
                <Heading level={2} className="py-3 text-center text-3xl">
                  {s.step}
                </Heading>
                <div className="h-1 bg-black [filter:url(#px-border)]" />
                <div className="grid flex-1 content-start gap-1 px-5 pb-5 pt-16 text-center">
                  <Heading level={3} className="text-3xl">
                    {s.title}
                  </Heading>
                  <Text tone="muted" className="text-xl leading-5">
                    {s.text}
                  </Text>
                </div>
              </PixelBox>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap justify-center gap-4 pb-8">
          <Link to="/register">
            <Button onClick={onRegister} className="min-w-75 text-2xl">
              Зарегистрироваться
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="solid" onClick={onLogin} className="min-w-75 text-2xl">
              У меня уже есть аккаунт
            </Button>
          </Link>
        </div>
      </main>
    </>
  )
}
