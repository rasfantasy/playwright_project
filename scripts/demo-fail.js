// Кроссплатформенный запуск демо-теста, который падает намеренно.
// Выставляет DEMO_FAIL=1 (без него тест пропускается) и включает трейс,
// чтобы в отчёте были видео, скриншот и трейс падения.
// Использование: node scripts/demo-fail.js [доп. аргументы для `playwright test`]
const { spawnSync } = require('node:child_process');

const result = spawnSync(
  'npx',
  ['playwright', 'test', '--grep', '@demo', '--trace', 'on', ...process.argv.slice(2)],
  { stdio: 'inherit', shell: true, env: { ...process.env, DEMO_FAIL: '1' } },
);

process.exit(result.status ?? 1);
