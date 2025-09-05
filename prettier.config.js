//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 80,
  tabWidth: 4,
  useTabs: false,
  plugins: ['prettier-plugin-tailwindcss'],
}

export default config
