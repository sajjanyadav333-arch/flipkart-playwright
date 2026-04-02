const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on'
  },

  reporter: [['html'], ['list']]

});