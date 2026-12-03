import { runTest } from '../common.case.test'
import { TrieRouter } from './router'

describe('TrieRouter', () => {
  runTest({
    skip: [
      {
        reason: 'TrieRouter suffix wildcard fix (63bbcf50) is not on this line',
        tests: [
          'Suffix wildcard > associates /assets* before /assets/app.js',
          'Suffix wildcard > associates /assets/app.js before /assets*',
        ],
      },
      {
        reason: 'TrieRouter suffix wildcard fix (63bbcf50) is not on this line',
        tests: ['Wildcard routes that end at the same segment'],
      },
    ],
    newRouter: () => new TrieRouter(),
  })
})
