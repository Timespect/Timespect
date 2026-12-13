export type CustomizationOptions = {
  pageType: 'grid' | 'lined' | 'dots' | 'blank' | null
  inkColor: string | null
  pageFormat: 'A5' | 'A4' | null
  density: 'touch' | 'maximum' | 'medium' | 'minimum' | null
  filenamePrefix: string
  exportFormat: 'PNG' | 'JPG' | 'PDF' | null
  refineWithAI: boolean
}

export const DEFAULT_CUSTOMIZATION: CustomizationOptions = {
  pageType: null,
  inkColor: null,
  pageFormat: null,
  density: null,
  filenamePrefix: '',
  exportFormat: null,
  refineWithAI: false,
}

export function createCustomizationFormData(files: File[], options: CustomizationOptions) {
  const data = new FormData()
  files.forEach((file) => data.append('files', file, file.name))
  data.append('options', JSON.stringify(options))
  return data
}
