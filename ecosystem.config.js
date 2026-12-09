const path = require('path');

require('dotenv').config({ quiet: true, override: true, path: path.resolve(__dirname, '.env') });

const hub_port = process.env.SPINALHUB_PORT;

module.exports = {
  apps: [
    {
      name: `spinal-organ-connector-schindler-traffic-${hub_port}`,
      script: 'index.js',
      cwd: '.',
    },
  ],
};
