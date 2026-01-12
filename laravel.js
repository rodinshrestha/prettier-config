module.exports = {
  ...require('./index.js'),
  plugins: [
    '@trivago/prettier-plugin-sort-imports',
    '@shufo/prettier-plugin-blade',
    'prettier-plugin-tailwindcss',
  ],
  tabWidth: 4,
  printWidth: 120,
  overrides: [
    {
      files: '*.blade.php',
      options: {
        parser: 'blade',
        printWidth: 120,
        tabWidth: 4,
      },
    },
    {
      files: ['*.js', '*.jsx', '*.ts', '*.tsx', '*.vue'],
      options: {
        tabWidth: 2,
        importOrder: [
          '^vue$',
          '^@inertiajs',
          '^laravel',
          '<THIRD_PARTY_MODULES>',
          '^@/(.*)$',
          '^[./]',
        ],
        importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
        importOrderSeparation: true,
        importOrderSortSpecifiers: true,
      },
    },
  ],
};
