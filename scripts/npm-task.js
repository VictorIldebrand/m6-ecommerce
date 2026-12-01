import { spawnSync } from 'node:child_process';

const tasks = {
  up: [['up', '-d', '--build', 'db', 'backend', 'frontend']],
  down: [['down', '--remove-orphans']],
  logs: [['logs', '-f']],
  test: [
    ['up', '-d', '--build', 'db', 'backend', 'frontend'],
    ['run', '--rm', 'backend-tests', 'npm', 'run', 'test:all'],
    ['run', '--rm', 'frontend-tests', 'npm', 'test'],
    ['run', '--rm', 'e2e', 'npx', 'playwright', 'test']
  ],
  'test-end': [['down', '--remove-orphans']],
  migrate: [['exec', '-T', 'backend', 'npm', 'run', 'db:migrate']],
  seed: [['exec', '-T', 'backend', 'npm', 'run', 'db:seed']],
  'clean-data': [['down', '--volumes', '--remove-orphans']]
};

const task = process.argv[2];
if (!tasks[task]) {
  console.error(`Comando desconhecido: ${task ?? '(vazio)'}`);
  process.exit(2);
}

if (task === 'clean-data') {
  console.warn('ATENÇÃO: clean-data remove o volume PostgreSQL e apaga todos os dados locais.');
}

for (const args of tasks[task]) {
  const result = spawnSync('docker', ['compose', ...args], { stdio: 'inherit' });
  if (result.error) {
    console.error(`Falha ao executar Docker Compose: ${result.error.message}`);
    process.exit(result.status || 1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}
