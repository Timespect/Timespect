import { useRef, useState, type ChangeEvent, type DragEvent, type MouseEvent } from 'react'
import { Button, PixelBox, Text } from '../../pixelization/index'
import AppLayout from './AppLayout'

const ALLOWED = ['pptx', 'ppt', 'pdf', 'docx', 'doc', 'txt', 'png', 'jpg', 'jpeg']

const ext = (name: string) => name.split('.').pop()?.toLowerCase() ?? ''
const keyOf = (f: File) => `${f.name}:${f.size}:${f.lastModified}`

function iconFor(name: string) {
  switch (ext(name)) {
    case 'pptx':
    case 'ppt':
      return '/icons/pptx.svg'
    case 'docx':
    case 'doc':
      return '/icons/docx.svg'
    case 'pdf':
      return '/icons/pdf.svg'
    case 'png':
    case 'jpg':
    case 'jpeg':
      return '/icons/image.svg'
    default:
      return '/icons/file.svg'
  }
}

type Props = {
  initialFiles?: File[]
  onContinue?: (files: File[]) => void
}

export default function Home({ initialFiles = [], onContinue }: Props) {
  const [files, setFiles] = useState<File[]>(initialFiles)
  const [dragging, setDragging] = useState(false)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function addFiles(list: FileList | null) {
    if (!list) return
    const incoming = Array.from(list)
    const ok = incoming.filter((f) => ALLOWED.includes(ext(f.name)))
    const rejected = incoming.length - ok.length
    setFiles((prev) => {
      const seen = new Set(prev.map(keyOf))
      return [...prev, ...ok.filter((f) => !seen.has(keyOf(f)))]
    })
    setNotice(rejected > 0 ? `Не подошло файлов: ${rejected}. Нужны презентации, документы, pdf, txt или картинки` : '')
  }

  function handleDrop(e: DragEvent<HTMLElement>) {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  function handleZoneClick(e: MouseEvent<HTMLElement>) {
    if (e.target === inputRef.current) return
    inputRef.current?.click()
  }

  function removeFile(file: File) {
    setFiles((prev) => prev.filter((f) => keyOf(f) !== keyOf(file)))
    setNotice('')
  }

  function handleInput(e: ChangeEvent<HTMLInputElement>) {
    addFiles(e.target.files)
    e.target.value = ''
  }

  return (
    <AppLayout subtitle="главная">
      <PixelBox
        variant="dashed"
        onClick={handleZoneClick}
        onDragOver={(e: DragEvent<HTMLElement>) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex min-h-[26rem] cursor-pointer p-8 has-[:focus-visible]:[--px-edge-color:var(--px-accent)] ${
          dragging ? '[--px-edge-color:var(--px-accent)]' : ''
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ALLOWED.map((x) => `.${x}`).join(',')}
          onChange={handleInput}
          className="sr-only"
          aria-label="Выбрать файлы"
        />

        {files.length === 0 ? (
          <div className="m-auto grid place-items-center gap-4 text-center">
            <img src="/icons/file.svg" alt="" className="size-24 object-contain" />
            <Text className="text-2xl leading-5">
              Перетащите файлы
              <br />в это окно
            </Text>
          </div>
        ) : (
          <ul className="grid w-full grid-cols-2 content-start gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4">
            {files.map((f) => (
              <li key={keyOf(f)} className="flex min-w-0 flex-col items-center gap-2">
                <div className="relative size-24">
                  <img src={iconFor(f.name)} alt="" className="size-full object-contain" />
                  <Button
                    size="icon"
                    aria-label={`Удалить ${f.name}`}
                    title="Удалить"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeFile(f)
                    }}
                    className="absolute -right-3 -top-3 z-10 size-8! min-h-0! p-0! [--px-radius:9999px]"
                  >
                    <img src="/icons/cross.svg" alt="" className="size-4" />
                  </Button>
                </div>
                <Text as="span" title={f.name} className="max-w-full truncate text-xl">
                  {f.name}
                </Text>
              </li>
            ))}
          </ul>
        )}
      </PixelBox>

      <Text role="status" tone="accent" className="mt-3 min-h-6 text-center text-lg">
        {notice}
      </Text>

      <div className="mt-4 flex justify-center">
        <Button variant="solid" disabled={files.length === 0} onClick={() => onContinue?.(files)} className="min-w-65 text-xl">
          Продолжить
        </Button>
      </div>
    </AppLayout>
  )
}
