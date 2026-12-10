// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function ngayHopLe(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [nam, thang, ngay] = text.split('-').map(Number);
  const d = new Date(Date.UTC(nam, thang - 1, ngay));
  return d.getUTCFullYear() === nam &&
    d.getUTCMonth() === thang - 1 &&
    d.getUTCDate() === ngay;
}

function add(args) {
  const viTriHan = args.lastIndexOf('--han');
  let titleArgs = args;
  let due = null;

  if (viTriHan !== -1) {
    if (viTriHan === args.length - 1) {
      fail('Thiếu giá trị sau --han.');
    }
    if (viTriHan !== args.length - 2) {
      fail('--han phải nằm ở cuối lệnh.');
    }
    due = args[viTriHan + 1];
    titleArgs = args.slice(0, viTriHan);
  }

  const title = titleArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');

  if (due !== null) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      fail(`Ngày sai định dạng: "${due}". Dùng YYYY-MM-DD.`);
    }
    if (!ngayHopLe(due)) {
      fail(`Ngày không có thật: "${due}".`);
    }
  }

  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(due === null
    ? `Đã thêm #${task.id}: ${task.title}`
    : `Đã thêm #${task.id}: ${task.title} (hạn ${due})`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const han = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${han}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function homNay() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function due(args) {
  const ngay = args[0] || homNay();
  if (args.length > 1) {
    fail(`Ngày sai định dạng: "${args.join(' ')}". Dùng YYYY-MM-DD.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) {
    fail(`Ngày sai định dạng: "${ngay}". Dùng YYYY-MM-DD.`);
  }
  if (!ngayHopLe(ngay)) {
    fail(`Ngày không có thật: "${ngay}".`);
  }

  const data = load();
  const viecDenHan = data.tasks
    .filter(t => !t.done && t.due && t.due <= ngay)
    .sort((a, b) => a.due.localeCompare(b.due) || a.id - b.id);

  if (viecDenHan.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }

  for (const t of viecDenHan) {
    const quaHan = t.due < ngay ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${quaHan})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" [--han YYYY-MM-DD] | list | done <số> | due [YYYY-MM-DD]');
}
commands[command](args);
