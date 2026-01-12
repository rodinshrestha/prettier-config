module.exports = {
  ...require('./index.js'),
  plugins: ['@trivago/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss'],
  tabWidth: 4, // WordPress coding standards
  printWidth: 120,
  overrides: [
    {
      files: '*.php',
      options: {
        tabWidth: 4,
        printWidth: 120,
      },
    },
    {
      files: ['*.js', '*.jsx', '*.ts', '*.tsx'],
      options: {
        tabWidth: 2,
        importOrder: ['^@wordpress', '^@woocommerce', '<THIRD_PARTY_MODULES>', '^[./]'],
        importOrderSeparation: true,
        importOrderSortSpecifiers: true,
      },
    },
  ],
};
