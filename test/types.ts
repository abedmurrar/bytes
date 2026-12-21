// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import bytes = require('..')
import implementation = require('../src/index')

const f1: typeof implementation.format = bytes.format
const f2: typeof bytes.format = implementation.format
const p1: typeof implementation.parse = bytes.parse
const p2: typeof bytes.parse = implementation.parse
const b1: typeof implementation = bytes
const b2: typeof bytes = implementation
void [f1, f2, p1, p2, b1, b2]

const o1: implementation.BytesOptions = {} as bytes.BytesOptions
const o2: bytes.BytesOptions = {} as implementation.BytesOptions
const u1: implementation.Unit = 'KB' as bytes.Unit
void [o1, o2, u1]

// what code typed against @types/bytes 3.1.5 writes (Express among it)
const limit: number | null = bytes.parse('100kb')
const asNumber: number | null = bytes('1mb')
const asString: string | null = bytes(1024, { unitSeparator: ' ', unit: 'KB' })
const formatted: string | null = bytes.format(1536, { decimalPlaces: 1, thousandsSeparator: ',' })
void [limit, asNumber, asString, formatted]

// @ts-expect-error the unit is one of the listed ones
bytes.format(1, { unit: 'KiB' })
// @ts-expect-error bytes() of a string gives a number
const wrong: string | null = bytes('1kb')
void wrong
