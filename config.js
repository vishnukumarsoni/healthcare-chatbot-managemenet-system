const path = require('path');

// Load .env values when dotenv is installed and a .env file exists.
try {
  require('dotenv').config({ path: path.resolve(__dirname, '.env') });
} catch (err) {
  // dotenv is optional; environment variables may already be provided externally.
}

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const PORT = process.env.PORT || 3000;

if (!OPENAI_API_KEY) {
  console.error('Missing OPENAI_API_KEY environment variable. Please add it to .env or your environment.');
  process.exit(1);
}

module.exports = {
  OPENAI_API_KEY,
  PORT,
};
