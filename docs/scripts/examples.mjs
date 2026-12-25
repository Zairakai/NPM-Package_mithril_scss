// The example pages, from docs/data/examples/*.md. A block ```scss demo or ```html demo is shown as code and also
// rendered: the SCSS is compiled from the source of the package, so what the page shows cannot drift from the code.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as sass from 'sass'

export default function examplePages({ root, dataDir, banner }) {
  const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const prefix = `${manifest.name}/`

  // The imports are written as a consumer writes them: they resolve to the files of this tree.
  const importer = {
    findFileUrl(url) {
      if (!url.startsWith(prefix)) {
        return null
      }

      const path = url.slice(prefix.length)

      return pathToFileURL(join(root, manifest.exports?.[`./${path}`] ?? path))
    },
  }

  const compile = (scss) =>
    sass.compileString(scss, { importers: [importer], style: 'compressed', charset: false }).css.replace(/^\uFEFF/, '')

  const render = (text) => {
    let css = ''

    return text.replace(/^```(scss|html) demo\n([\s\S]*?)^```$/gm, (_, lang, code) => {
      const shown = `\`\`\`${lang}\n${code}\`\`\``

      if ('scss' === lang) {
        css = compile(code)

        return shown
      }

      // A blank line would end the HTML block of the Markdown.
      const style = css ? `<style>${css}</style>\n` : ''
      const markup = code.replace(/\n\s*\n/g, '\n').trimEnd()
      css = ''

      return `${shown}\n\n${style}<div class="zk-demo not-content">\n${markup}\n</div>`
    })
  }

  const source = join(dataDir, 'examples')
  const pages = new Map()

  for (const file of readdirSync(source).filter((name) => name.endsWith('.md'))) {
    const text = render(readFileSync(join(source, file), 'utf8'))

    pages.set(`examples/${file}`, banner ? text.replace(/^---\n/, `---\n${banner.trimEnd()}\n`) : text)
  }

  return pages
}
