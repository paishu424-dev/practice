const fs = require('fs');
const yaml = require('js-yaml');
const path = require('path');
const Logger = require('../utilities/Logger');

const env = process.env.ENV || 'qa';
const configPath = path.resolve(process.cwd(), `config/${env}.yaml`);

let config = {};

try {
  const fileContents = fs.readFileSync(configPath, 'utf8');
  config = yaml.load(fileContents);
  Logger.success(`Loaded config for environment: ${env}`);
} catch (error) {
  Logger.error(`Failed to load config: ${error.message}`);
}

module.exports = config;
