import test from 'node:test'
import assert from 'node:assert/strict'

const loadFrontmatter = () => import('../src/core/frontmatter.ts')

test('removes LF frontmatter and keeps the body', async () => {
  const { removeFrontmatter } = await loadFrontmatter()

  assert.equal(
    removeFrontmatter('---\ntitle: Hello\n---\n# Heading\n\nText\n'),
    '# Heading\n\nText\n',
  )
})

test('removes CRLF frontmatter and keeps the body', async () => {
  const { removeFrontmatter } = await loadFrontmatter()

  assert.equal(
    removeFrontmatter('---\r\ntitle: Hello\r\n---\r\n# Heading\r\n\r\nText\r\n'),
    '# Heading\r\n\r\nText\r\n',
  )
})

test('removes only the first frontmatter block', async () => {
  const { removeFrontmatter } = await loadFrontmatter()

  assert.equal(
    removeFrontmatter('---\r\na: 1\r\n---\r\nText\r\n\r\n---\r\n\r\nMore\r\n'),
    'Text\r\n\r\n---\r\n\r\nMore\r\n',
  )
})
