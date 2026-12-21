'use strict'

// The fork against bytes 3.1.2 on the same calls: operations per second for
// each, and the ratio. Run with `npm run bench`. CI writes the table to the
// job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('bytes-3.1.2')

const cases = {
  'parse, "100kb"': ['parse', ['100kb']],
  'parse, number': ['parse', [1024]],
  'parse, "1048576"': ['parse', ['1048576']],
  'format, 1536': ['format', [1536]],
  'format, with options': ['format', [1234567890, { thousandsSeparator: ',', unitSeparator: ' ', decimalPlaces: 3 }]]
}

async function main() {
  for (const [fn, args] of Object.values(cases)) {
    if (fork[fn](...args) !== reference[fn](...args)) throw new Error('different results for ' + fn)
  }

  const rows = []
  for (const [name, [fn, args]] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('3.1.2', () => reference[fn](...args))
    bench.add('fork', () => fork[fn](...args))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 3.1.2 (ops/s) | fork (ops/s) | fork / 3.1.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
