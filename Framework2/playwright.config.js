const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  reporter: [['html']],

  use: {
    headless: false,
    //trace: 'on',
    launchOptions: {
      slowMo: 1000
    }
  }

});