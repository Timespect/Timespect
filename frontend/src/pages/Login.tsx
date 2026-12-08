import { Button, Field, PixelBox, PixelFilters, Text } from '../../pixelization/index'
import { Link } from 'react-router-dom'

/** Экран входа из макета. Нужен, чтобы быстро проверить, что всё выглядит как в Figma. */
export default function Login() {
  return (
    <>
      <PixelFilters />
      <main className={`mx-auto max-w-160 p-8 text-center`}>
        <div className={`flex justify-center`}>
          <Link to="/" className={`absolute left-12 top-12`}>
            <Button
                variant="solid"
                size="icon"
                aria-label="Назад"
                className={`h-14! w-14!`}
            >
                <img src='/back.svg' width="36" height="36" 
                />
            </Button>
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
