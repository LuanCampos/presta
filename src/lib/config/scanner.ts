/** Formatos de código de barras suportados (ex.: EAN-13, EAN-8, UPC). */
export const SUPPORTED_BARCODE_FORMATS = ['ean_13', 'ean_8', 'upc_a', 'upc_e'] as const
export type SupportedBarcodeFormat = (typeof SUPPORTED_BARCODE_FORMATS)[number]
