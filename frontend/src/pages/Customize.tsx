import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Field, PixelFilters, Text } from '../../pixelization/index'
import AppLayout from './AppLayout'
import { createCustomizationFormData, type CustomizationOptions } from '../types/customization'

type Props = {
  files: File[]
  options: CustomizationOptions
  onOptionsChange: (options: CustomizationOptions) => void
  onBack: () => void
}

const papers = [
  { value: 'grid', label: 'в клетку', icon: '/icons/grid_paper.svg' },
  { value: 'lined', label: 'в линейку', icon: '/icons/lined_paper.svg' },
  { value: 'dots', label: 'в точку', icon: '/icons/dot_grid_paper.svg' },
  { value: 'blank', label: 'чистый', icon: '/icons/blank_paper.svg' },
] as const
const colors = ['#3049BE', '#9428F0', '#55D12D', '#F03638']

export default function Customize({ files, options, onOptionsChange, onBack }: Props) {
  const navigate = useNavigate()
  const colorInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const update = <K extends keyof CustomizationOptions>(key: K, value: CustomizationOptions[K]) => {
    setError('')
    onOptionsChange({ ...options, [key]: value })
  }
  const toggle = <K extends 'pageType' | 'inkColor' | 'pageFormat' | 'density' | 'exportFormat'>(key: K, value: NonNullable<CustomizationOptions[K]>) =>
    update(key, options[key] === value ? null as CustomizationOptions[K] : value as CustomizationOptions[K])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const missing: string[] = []
    if (!options.pageType) missing.push('тип страницы')
    if (!options.inkColor) missing.push('цвет чернил')
    if (!options.pageFormat) missing.push('формат страницы')
    if (!options.density) missing.push('плотность конспекта')
    if (!options.exportFormat) missing.push('формат экспорта')
    if (missing.length) {
      setError(`Выберите: ${missing.join(', ')}.`)
      return
    }
    setError('')
    const request = createCustomizationFormData(files, options)
    window.dispatchEvent(new CustomEvent('timespect:customization-ready', { detail: request }))
    navigate('/loading')
  }

  return (
    <>
      <PixelFilters />
      <AppLayout subtitle="главная / кастомизация">
        <Link to="/home" onClick={onBack} aria-label="Назад к загрузке файлов" className="px-btn px-btn--solid px-btn--icon fixed left-6 top-24 z-30 size-16! min-h-0! p-0! sm:left-12 sm:top-32">
          <img src="/icons/back.svg" width="32" height="32" alt="" />
        </Link>
        {files.length === 0 ? (
          <Text role="alert" className="text-center">Сначала загрузите файлы на главной странице.</Text>
        ) : (
          <form onSubmit={submit} className="grid gap-8">
            <section>
              <Text as="h2" className="mb-4 text-2xl">Тип страницы</Text>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
                {papers.map((paper) => (
                  <button type="button" key={paper.value} aria-pressed={options.pageType === paper.value} onClick={() => toggle('pageType', paper.value)} className="relative flex min-w-0 flex-col items-center gap-2">
                    <img src={paper.icon} alt="" className="w-full max-w-[214px]" />
                    {options.pageType === paper.value && <img src="/icons/selected.svg" alt="" className="absolute top-[30%] size-20 sm:size-24" />}
                    <span className="px-text text-xl">{paper.label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <Text as="h2" className="mb-3 text-2xl">Цвет чернил</Text>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button key={color} type="button" aria-label={`Цвет чернил ${color}`} aria-pressed={options.inkColor === color} onClick={() => toggle('inkColor', color)} className="px-box relative grid size-20 place-items-center" style={{ '--px-edge-bg': color } as React.CSSProperties}>
                    {options.inkColor === color && <img src="/icons/selected.svg" alt="" className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2" />}
                  </button>
                ))}
                <button type="button" aria-label="Выбрать свой цвет" onClick={() => colorInput.current?.click()} className="px-box grid size-20 place-items-center">
                  <img src="/icons/pipette.svg" alt="" className="size-12" />
                  {options.inkColor?.startsWith('#') && !colors.includes(options.inkColor) && <img src="/icons/selected.svg" alt="" className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2" />}
                </button>
                <input ref={colorInput} type="color" className="sr-only" aria-label="Свой цвет чернил" onChange={(event) => update('inkColor', event.target.value)} />
              </div>
            </section>

            <section>
              <Text as="h2" className="mb-3 text-2xl">Формат страницы</Text>
              <div className="flex gap-3">
                {(['A5', 'A4'] as const).map((format) => <Button key={format} type="button" aria-pressed={options.pageFormat === format} variant={options.pageFormat === format ? 'solid' : 'outline'} onClick={() => toggle('pageFormat', format)} className="h-20 min-w-24 px-8 text-2xl">{format}</Button>)}
              </div>
            </section>

            <section>
              <Text as="h2" className="mb-3 text-2xl">Плотность конспекта</Text>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {([['touch', 'Точь-в-точь'], ['maximum', 'Максимальная'], ['medium', 'Средняя'], ['minimum', 'Минимальная']] as const).map(([value, label]) => <Button key={value} type="button" aria-pressed={options.density === value} variant={options.density === value ? 'solid' : 'outline'} onClick={() => toggle('density', value)} className="text-xl">{label}</Button>)}
              </div>
            </section>

            <Field label="Префикс в названии" placeholder="Введите префикс..." value={options.filenamePrefix} onChange={(event) => update('filenamePrefix', event.target.value)} className="[&_.px-field__input]:text-lg" />

            <section>
              <Text as="h2" className="mb-3 text-2xl">Формат экспорта</Text>
              <div className="grid grid-cols-3 gap-3">
                {(['PNG', 'JPG', 'PDF'] as const).map((format) => <Button key={format} type="button" aria-pressed={options.exportFormat === format} variant={options.exportFormat === format ? 'solid' : 'outline'} onClick={() => toggle('exportFormat', format)} className="text-xl">{format}</Button>)}
              </div>
            </section>

            <button type="button" role="switch" aria-checked={options.refineWithAI} onClick={() => update('refineWithAI', !options.refineWithAI)} className="flex cursor-pointer items-center gap-3 text-left">
              <span className={`relative h-8 w-16 rounded-full [filter:url(#px-border)] ${options.refineWithAI ? 'bg-accent' : 'bg-gray-400'}`}><span className={`absolute top-1 size-6 rounded-full bg-white [filter:url(#px-border)] transition-transform ${options.refineWithAI ? 'translate-x-9' : 'translate-x-1'}`} /></span>
              <span className="px-text text-xl">Дополнить и уточнить материал (ИИ)</span>
            </button>

            <div className="grid justify-items-center gap-2">
              {error && <Text role="alert" tone="accent" className="m-0 text-center text-lg">{error}</Text>}
              <Button type="submit" variant="solid" className="mx-auto min-w-65 text-xl">Далее</Button>
            </div>
          </form>
        )}
      </AppLayout>
    </>
  )
}
