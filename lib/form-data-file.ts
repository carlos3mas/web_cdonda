/** Archivo subido vía FormData, compatible con Node sin global File. */
export type UploadedFormFile = {
  name: string
  type: string
  size: number
  arrayBuffer: () => Promise<ArrayBuffer>
}

function getBlobName(raw: Blob, fallbackName: string): string {
  if (typeof File !== 'undefined' && raw instanceof File && raw.name) {
    return raw.name
  }
  const maybeName = (raw as Blob & { name?: unknown }).name
  if (typeof maybeName === 'string' && maybeName.trim()) {
    return maybeName
  }
  return fallbackName
}

/**
 * Extrae un archivo de FormData (File o Blob) en Route Handlers de Next.js.
 * Evita `new File()` / `instanceof File` cuando File no existe en el runtime Node.
 */
export function getFormDataUploadFile(
  raw: FormDataEntryValue | null,
  fallbackName = 'justificante'
): UploadedFormFile | null {
  if (raw === null || typeof raw === 'string') return null
  if (typeof Blob === 'undefined' || !(raw instanceof Blob) || raw.size <= 0) {
    return null
  }

  const blob = raw
  const type = blob.type || 'application/octet-stream'
  const name = getBlobName(blob, fallbackName)

  return {
    name,
    type,
    size: blob.size,
    arrayBuffer: () => blob.arrayBuffer(),
  }
}
