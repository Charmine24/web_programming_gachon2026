// config-no-dotenv.js -> run: node --env-file=.env config-no-dotenv.js
// Node 20.6+ can load a .env file itself with the --env-file flag (no package needed)
console.log('PORT:', process.env.PORT || 3000);
console.log('DB_URL:', process.env.DB_URL || '(not set)');
