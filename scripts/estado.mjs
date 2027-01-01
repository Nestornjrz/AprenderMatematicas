// Muestra en qué punto está el proyecto: tareas del backlog, PR abiertos y pendientes del usuario.
// Uso: node scripts/estado.mjs [ref]   (por defecto lee origin/main, nunca la copia local)
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ref = process.argv[2] ?? 'origin/main';

// Returns the command output, or null if it could not run or failed.
function run(command, ...args) {
  const { status, stdout } = spawnSync(command, args, {
    cwd: root,
    encoding: 'utf8',
    timeout: 60_000,
  });
  return status === 0 ? stdout.trimEnd() : null;
}

function parseBacklog(markdown) {
  const milestones = [];
  const userTodos = [];
  const defects = [];
  let section = null;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      const milestone = heading[1].match(/^Hito (\d+): (.+)$/);
      if (milestone) {
        section = { number: milestone[1], name: milestone[2], tasks: [] };
        milestones.push(section);
      } else {
        section = heading[1] === 'Pendientes del usuario' ? userTodos : null;
      }
      continue;
    }
    if (!section || !/^\s*[-*] \[/.test(line)) continue;

    const item = line.match(/^- \[([ x])\] \*\*(.+?)\*\*\s*(.*)$/);
    const title = item?.[2].replace(/\.$/, '');
    if (item && section === userTodos) {
      userTodos.push({ done: item[1] === 'x', title, detail: item[3] });
      continue;
    }
    const task = title?.match(/^(H\d+-\d+) · (.+)$/);
    if (!task || section === userTodos) {
      defects.push(line.trim());
      continue;
    }
    // Lesson tasks are titled with the topic id ("N1"); its name comes after the bold text.
    const topic = /^[A-Z]+\d+$/.test(task[2]) ? task[2] : null;
    section.tasks.push({
      id: task[1],
      topic,
      title: topic ? `${topic} · ${item[3]}` : task[2],
      done: item[1] === 'x',
    });
  }
  return { milestones, userTodos, defects };
}

// The task a PR belongs to: from its template line, its title "(H0-1)" or its branch.
function belongsTo(pr, task) {
  const declared =
    pr.body.match(/^Tarea del backlog:\s*(H\d+-\d+)/m) ?? pr.title.match(/\((H\d+-\d+)\)/);
  if (declared) return declared[1] === task.id;
  const branch = pr.headRefName.toLowerCase();
  if (task.topic && branch === `content/${task.topic.toLowerCase()}`) return true;
  return new RegExp(`/${task.id.toLowerCase()}(?!\\d)`).test(branch);
}

function describeChecks(checks) {
  if (!checks?.length) return 'sin pruebas automáticas';
  const results = checks.map((check) => check.conclusion || check.state || check.status);
  if (results.some((r) => /FAIL|ERROR|CANCELLED|TIMED_OUT|ACTION_REQUIRED/.test(r))) {
    return 'pruebas con fallos';
  }
  const passed = results.every((r) => /^(SUCCESS|NEUTRAL|SKIPPED)$/.test(r));
  return passed ? 'pruebas en verde' : 'pruebas en curso';
}

const notices = [];
if (run('git', 'fetch', '--quiet', 'origin') === null) {
  notices.push('[AVISO] No se pudo sincronizar con GitHub: los datos pueden estar atrasados.');
}

const backlog = run('git', 'show', `${ref}:docs/backlog.md`);
if (backlog === null) {
  console.error(`No se pudo leer docs/backlog.md en ${ref}.`);
  process.exit(1);
}
const { milestones, userTodos, defects } = parseBacklog(backlog);
const tasks = milestones.flatMap((milestone) => milestone.tasks);
if (tasks.length === 0) {
  console.error(`docs/backlog.md en ${ref} no tiene tareas con el formato esperado.`);
  process.exit(1);
}
for (const line of defects)
  notices.push(`[DEFECTO] Línea del backlog sin el formato esperado: ${line}`);

const prFields =
  'number,title,body,headRefName,isDraft,mergeable,reviewDecision,statusCheckRollup,url';
const prOutput = run('gh', 'pr', 'list', '--state', 'open', '--limit', '100', '--json', prFields);
const prs = prOutput === null ? [] : JSON.parse(prOutput);
if (prOutput === null) {
  notices.push('[AVISO] No se pudieron consultar los PR: no se sabe si hay alguno abierto.');
}

const subjects = (run('git', 'log', '--format=%s', ref) ?? '').split('\n');
for (const task of tasks) {
  task.prs = prs.filter((pr) => belongsTo(pr, task));
  const inHistory = subjects.some((subject) => subject.includes(`(${task.id})`));
  task.unmarked = inHistory && !task.done;
  if (task.unmarked) {
    notices.push(
      `[REVISAR] ${task.id} tiene un commit en ${ref}, pero sigue sin marcar en el backlog.`,
    );
  }
  if (task.done && !inHistory) {
    notices.push(`[REVISAR] ${task.id} está marcada como hecha, pero ningún commit la nombra.`);
  }
}

console.log(`Fuente: ${ref} @ ${run('git', 'log', '-1', '--format=%h (%cs)', ref)}`);

const next = tasks.find((task) => !task.done && !task.unmarked);
if (!next) {
  console.log('PRÓXIMA: ninguna, todas las tareas están hechas');
} else if (next.prs.length > 0) {
  const numbers = next.prs.map((pr) => `#${pr.number}`).join(', ');
  console.log(`PRÓXIMA: revisar y fusionar el PR ${numbers} (${next.id} · ${next.title})`);
} else if (prOutput === null) {
  console.log(`PRÓXIMA: ${next.id} · ${next.title} (no se sabe si ya tiene un PR abierto)`);
} else {
  console.log(`PRÓXIMA: empezar ${next.id} · ${next.title}`);
}

for (const { number, name, tasks: list } of milestones) {
  const done = list.filter((task) => task.done).length;
  console.log(`\nHito ${number} · ${name}: ${done} de ${list.length}`);
  for (const task of list) {
    let state = 'Pendiente';
    if (task.done) state = 'Hecha';
    else if (task.unmarked) state = 'En main, sin marcar';
    else if (task.prs.length > 0)
      state = `PR ${task.prs.map((pr) => `#${pr.number}`).join(', ')} abierto`;
    console.log(`  ${task.id} · ${task.title} [${state}]`);
  }
}

console.log('\nPR abiertos:');
if (prOutput === null) console.log('  No se sabe');
else if (prs.length === 0) console.log('  Ninguno');
for (const pr of prs) {
  const details = [describeChecks(pr.statusCheckRollup)];
  if (pr.isDraft) details.push('borrador');
  if (pr.mergeable === 'CONFLICTING') details.push('con conflictos');
  if (pr.reviewDecision === 'APPROVED') details.push('aprobado');
  if (pr.reviewDecision === 'CHANGES_REQUESTED') details.push('con cambios pedidos');
  if (!tasks.some((task) => task.prs.includes(pr))) details.push('sin tarea del backlog');
  console.log(`  #${pr.number} ${pr.title} (${details.join(', ')}) ${pr.url}`);
}

console.log('\nPendientes del usuario:');
const openTodos = userTodos.filter((todo) => !todo.done);
if (openTodos.length === 0) console.log('  Ninguno anotado');
for (const { title, detail } of openTodos) console.log(`  ${title}. ${detail}`);

const [branchLine, ...changes] = (run('git', 'status', '--short', '--branch') ?? '').split('\n');
console.log(
  `\nCopia local: ${branchLine.replace('## ', '')}, ${changes.length} archivos sin guardar en git`,
);

console.log('\nAvisos:');
console.log(notices.length > 0 ? notices.map((notice) => `  ${notice}`).join('\n') : '  Ninguno');
