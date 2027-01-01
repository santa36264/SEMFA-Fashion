import type { SizeScale } from '../types/product'

export const LETTER_SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export const NUMERIC_EU_SIZES = ['40', '41', '42', '43', '44', '45'] as const
export const ONE_SIZE = ['One Size'] as const

export interface SizeGuideDefinition {
  key: SizeScale
  title: string
  sizeLabels: readonly string[]
  measurementUnitNote: string
  measurementDataAvailable: false
  note: string
}

export const sizeGuides: Record<SizeScale, SizeGuideDefinition> = {
  letter: {
    key: 'letter',
    title: 'Letter sizing',
    sizeLabels: LETTER_SIZES,
    measurementUnitNote: 'Measurements would be provided in centimetres once verified data exists.',
    measurementDataAvailable: false,
    note: 'Development fixture: verified measurement charts are not available yet, so no measurement table is shown.',
  },
  'numeric-eu': {
    key: 'numeric-eu',
    title: 'EU numeric sizing',
    sizeLabels: NUMERIC_EU_SIZES,
    measurementUnitNote: 'Footwear measurements would be provided in centimetres once verified data exists.',
    measurementDataAvailable: false,
    note: 'Development fixture: verified footwear measurement charts are not available yet, so no measurement table is shown.',
  },
  'one-size': {
    key: 'one-size',
    title: 'One size',
    sizeLabels: ONE_SIZE,
    measurementUnitNote: 'One-size fixtures do not require a measurement chart.',
    measurementDataAvailable: false,
    note: 'Development fixture: this product uses a single development size.',
  },
}
