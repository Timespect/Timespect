import { Button, Field, PixelBox, PixelFilters, Text } from '../../pixelization/index'
import { Link } from 'react-router-dom'

/** Экран входа из макета. Нужен, чтобы быстро проверить, что всё выглядит как в Figma. */
export default function Login() {
  return (
    <>
      <PixelFilters />
      <main className={`mx-auto max-w-160 p-8 text-center`}>
        <div className={`flex justify-center`}>
          <Link
            to="/"
            aria-label="Назад"
            className="px-btn px-btn--solid px-btn--icon absolute left-6 top-6 z-10 size-16! min-h-0! p-0! sm:left-12 sm:top-12"
          >
            <img src="/icons/back.svg" width="32" height="32" alt="" />
          </Link>
          
          <div className={`flex flex-col`}>
            <Text className={`font-chaos text-6xl -m-2`}>Таймспект</Text>
            <Text className={`font-chaos text-accent text-4xl`}>вход</Text>
          </div>
        </div>

        <PixelBox
          as="form"
          className={`mt-12 grid gap-5 px-14 py-10 text-left`}
          onSubmit={(e) => e.preventDefault()}
        >
          <Field 
          label="Введите почту или юзернейм"
          name="login"
          autoComplete="username" 
          className={`text-4xl`}
          />

          <Field 
          label="Введите пароль" 
          name="password" 
          type="password" 
          autoComplete="current-password" 
          />

          <Button type="submit" variant="solid" className={`min-w-65 justify-self-center text-xl`}>
            Далее
          </Button>

        </PixelBox>
      </main>
    </>
  )
}
