const { defineConfig, devices } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './e2e-tests',
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  use: {
    baseURL: 'http://127.0.0.1:8080'
  },
  webServer: {
    command: 'npm run start:e2e',
    url: 'http://127.0.0.1:8080',
    reuseExistingServer: !process.env.CI
  }
})
