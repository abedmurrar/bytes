// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/bytes 3.1.5 (DefinitelyTyped, MIT), so code
// typed against @types/bytes compiles unchanged.

export = bytes

/**
 * Format a number of bytes as a string such as `1.5KB`, or parse a string
 * such as `1.5kb` into a number of bytes. `null` for anything else.
 */
declare function bytes(value: number, options?: bytes.BytesOptions): string | null
declare function bytes(value: string): number | null

declare namespace bytes {
  /** A unit `format()` writes in: `B`, `KB`, `MB`, `GB`, `TB` or `PB`, in either case. */
  type Unit = 'b' | 'gb' | 'kb' | 'mb' | 'pb' | 'tb' | 'B' | 'GB' | 'KB' | 'MB' | 'PB' | 'TB'
  /** The options `format()` reads. */
  interface BytesOptions {
    /** Digits after the decimal point; 2 by default. */
    decimalPlaces?: number | undefined
    /** Keep trailing zeros after the decimal point. */
    fixedDecimals?: boolean | undefined
    /** Separator between thousands, such as `,`. */
    thousandsSeparator?: string | undefined
    /** The unit to write in; the largest that keeps the value at least 1 by default. */
    unit?: Unit | undefined
    /** Separator between the number and the unit, such as a space. */
    unitSeparator?: string | undefined
  }
  /** Format a number of bytes as a string, or `null` when it isn't finite. */
  function format(value: number, options?: BytesOptions): string | null
  /** Parse a string such as `1.5kb` into a number of bytes (a number is returned as it is), or `null`. */
  function parse(value: string | number): number | null
}
