// The pages that this package alone can write: the reference of the Sass API, generated from the SassDoc comments (`///`) of the
// source, so that it cannot drift from the code. One page for each family (functions, mixins, variables, placeholders, config),
// and an overview.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import examplePages from './examples.mjs'

const files = {
  config: ['config.scss', 'Configuration', 'The settings: base font size, default grid, element separator. Set them with `@use ... with (...)`.'],
  functions: ['functions.scss', 'Functions', 'Sass functions: colors, units, lookups in the tokens.'],
  mixins: ['mixins.scss', 'Mixins', 'Sass mixins: media queries, grid, spacing, theme and export of CSS variables.'],
  variables: [
    'variables.scss',
    'Variables',
    'The design tokens, and `vars()` to reference them. Every token is `!default`: override it before the first `@use`. The settings are in the configuration page.',
  ],
  placeholders: ['placeholders.scss', 'Placeholders', 'Placeholders to `@extend`: flex, grid, typography.'],
}

// An example without the indentation that its comment gives to every line.
function dedent(text) {
  const lines = text.split('\n')
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => /^ */.exec(line)[0].length))

  return lines.map((line) => line.slice(indent)).join('\n').trim()
}

// The text of a comment block, without the separators (=====) and the leading slashes.
function parseBlock(lines) {
  const text = lines.map((line) => line.replace(/^\s*\/\/\/ ?/, ''))
  const description = []
  const params = []
  const examples = []
  let returns = ''
  let throws = ''
  let mode = 'description'
  let example = []

  for (const line of text) {
    if (/^=+$/.test(line.trim())) {
      continue
    }

    const tag = /^@(\w+)\s*(.*)$/.exec(line)

    if (tag) {
      if ('example' === mode && example.length) {
        examples.push(dedent(example.join('\n')))
        example = []
      }

      mode = tag[1]

      if ('param' === tag[1]) {
        const match = /^(?:\{([^}]+)\}\s*)?(\$[\w-]+)\s*(?:-\s*)?(.*)$/.exec(tag[2])

        if (match) {
          params.push({ type: match[1] ?? '', name: match[2], description: match[3] })
        }
      } else if ('return' === tag[1]) {
        returns = tag[2].replace(/^\{[^}]+\}\s*-?\s*/, '')
      } else if ('throws' === tag[1]) {
        throws = tag[2]
      } else if ('example' === tag[1] && tag[2] && !/^(?:scss|sass|css)$/.test(tag[2])) {
        example.push(tag[2])
      }
    } else if ('example' === mode) {
      example.push(line)
    } else if ('description' === mode) {
      description.push(line)
    }
  }

  if (example.length) {
    examples.push(dedent(example.join('\n')))
  }

  return { description: description.join('\n').trim(), params, returns, throws, examples }
}

function entriesOf(src, file, kind) {
  const lines = readFileSync(join(src, file), 'utf8').split('\n')
  const entries = []
  let block = []

  for (const line of lines) {
    if (/^\s*\/\/\//.test(line) && !/^\s{2,}/.test(line)) {
      block.push(line)

      continue
    }

    const match =
      'functions' === kind
        ? /^@function ([\w-]+)\((.*)\)\s*\{/.exec(line)
        : 'mixins' === kind
          ? /^@mixin ([\w-]+)(?:\((.*)\))?\s*\{/.exec(line)
          : ('variables' === kind || 'config' === kind)
            ? (/^\$([\w-]+):/.exec(line) ?? /^@function ([\w-]+)\((.*)\)\s*\{/.exec(line))
            : /^%([\w-]+)\s*\{/.exec(line)

    if (match && block.length) {
      entries.push({ name: match[1], signature: match[2], ...parseBlock(block) })
    }

    block = []
  }

  return entries.filter((entry) => !entry.name.startsWith('-') && !['used-variables'].includes(entry.name))
}

const cell = (text) =>
  String(text ?? '')
    .replace(/\|/g, '\\|')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')

const prose = (text) => text.replace(/</g, '&lt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;')


export default async ({ root, dataDir, banner }) => {
  const src = join(root, 'src')
  const pages = new Map()
  const overview = []
  let total = 0
  let order = 1

  for (const [kind, [file, title, summary]] of Object.entries(files)) {
    const entries = entriesOf(src, file, kind)
    const lines = [
      '---',
      `title: ${title}`,
      `description: ${JSON.stringify(summary.replace(/`/g, ''))}`,
      'sidebar:',
      `  order: ${order}`,
      ...(banner ? [banner.trimEnd()] : []),
      '---',
      '',
      summary,
      '',
      `${entries.length} documented in \`src/${file}\`.`,
      '',
    ]

    for (const entry of entries) {
      const heading =
        'functions' === kind || 'mixins' === kind || entry.signature !== undefined
          ? `${entry.name}(${entry.signature ?? ''})`
          : 'placeholders' === kind
            ? `%${entry.name}`
            : `$${entry.name}`

      lines.push(`## ${heading.replace(/[{}<]/g, '')}`, '')

      if (entry.description) {
        lines.push(prose(entry.description), '')
      }

      if (entry.params.length) {
        lines.push('| Parameter | Type | Description |', '| :--- | :--- | :--- |')
        entry.params.forEach((param) =>
          lines.push(`| \`${param.name}\` | \`${cell(param.type)}\` | ${cell(param.description)} |`)
        )
        lines.push('')
      }

      if (entry.returns) {
        lines.push(`**Returns** ${prose(entry.returns)}`, '')
      }

      if (entry.throws) {
        lines.push(`**Throws** ${prose(entry.throws)}`, '')
      }

      entry.examples.forEach((example) => lines.push('```scss', example, '```', ''))
      total += 1
    }

    pages.set(`reference/${kind}.md`, lines.join('\n'))
    overview.push(`- [${title}](../${kind}/)`)
    order += 1
  }

  pages.set(
    'reference/index.md',
    [
      '---',
      'title: Overview',
      'description: The reference of the Sass API, generated from the SassDoc comments of the source.',
      'sidebar:',
      '  order: 0',
      ...(banner ? [banner.trimEnd()] : []),
      '---',
      '',
      `${total} documented items, generated from the SassDoc comments of the source.`,
      '',
      ...overview,
      '',
    ].join('\n')
  )

  const examples = examplePages({ root, dataDir, banner })

  examples.forEach((text, name) => pages.set(name, text))

  // The menu of the examples is written in docs/astro.extend.mjs, to come after the guides.
  return { pages, note: `${total} items, ${examples.size} example pages`, skipMenu: ['examples'] }
}
