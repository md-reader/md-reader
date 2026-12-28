// identify & filter frontmatter
export function removeFrontmatter(content: string): string {
  const frontmatterRegex = /^---[\s\S]+?---\r?\n/
  return content.replace(frontmatterRegex, '')
}
