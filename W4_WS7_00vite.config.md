## Understanding `vite.config.ts`

**This file configures how Vitest runs the tests.** It does not contain the tests themselves.

| Setting                            | Purpose                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------- |
| `globals: true`                  | Makes`describe`, `it` and `expect` available without importing them           |
| `environment: 'node'`            | Runs tests in a Node.js environment                                                 |
| `clearMocks: true`               | Clears the call history of mocked functions between tests                           |
| `restoreMocks: true`             | Restores functions replaced by spies between tests                                  |
| `setupFiles: './tests/setup.ts'` | Loads the setup file, where we register database connection and disconnection hooks |

`defineConfig` helps define the configuration, and `export default` makes it available to Vitest.
