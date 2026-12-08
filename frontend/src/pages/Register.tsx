import { useState,  } from 'react'
import { Button, Field, PixelBox, PixelFilters, Text } from '../../pixelization/index'
import { Link } from 'react-router-dom'

export default function Register() {
  const [error, setError] = useState('')

  return (
    <>
      <PixelFilters />

      <Link to="/" className="absolute left-12 top-12">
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

      <main className="mx-auto max-w-4xl p-8 text-center">
        <Text className="font-chaos text-6xl -m-2">Таймспект</Text>
        <Text className="font-chaos text-accent text-4xl">регистрация</Text>

        <PixelBox
          as="form"
          className="mt-12 grid gap-8 px-9 py-8 text-left md:grid-cols-[1fr_auto]"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-4">
            <Field label="Придумайте юзернейм" name="username" autoComplete="username" required />
            <Field label="Введите почту" name="email" type="email" autoComplete="email" required />
            <Field
              label="Придумайте пароль"
              name="password"
              type="password"
              autoComplete="new-password"
              required
            />
            <Field
              label="Подтвердите пароль"
              name="passwordConfirm"
              type="password"
              autoComplete="new-password"
              required
            />
            {error && (
              <Text tone="accent" role="alert">
                {error}
              </Text>
            )}
          </div>

          <div className="flex flex-col items-center justify-end gap-6">
            <img src="/clippy.png" alt="Клиппи" className="w-48" />
            <Button type="submit" variant="solid" className="min-w-65 text-xl">
              Далее
            </Button>
          </div>
        </PixelBox>
      </main>
    </>
  )
}
