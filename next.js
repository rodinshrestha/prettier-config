module.exports = {
  ...require('./react.js'),
  importOrder: ['^react$', '^next', '^next/(.*)$', '<THIRD_PARTY_MODULES>', '^@/(.*)$', '^[./]'],
};
