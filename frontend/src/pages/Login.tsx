import { Button, Field, PixelBox, PixelFilters } from '../../pixelization/index'

/** Экран входа из макета. Нужен, чтобы быстро проверить, что всё выглядит как в Figma. */
export default function LoginDemo() {
  return (
    <>
      <PixelFilters />
      <main className={`mx-auto max-w-160 p-8 text-center`}>
        <p className={`font-chaos text-6xl -m-2`}>Таймспект</p>
        <p className={`font-chaos text-accent text-4xl`}>вход</p>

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

          <Button type="submit" variant="solid" className={`min-w-65 justify-self-center`}>
            Далее
          </Button>

        </PixelBox>
      </main>
    </>
  )
}
