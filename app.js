const fa = new Intl.NumberFormat('fa-IR');
const meals = [
  ['۰۷:۰۰', 'پروتئین پیش از تمرین', '۲۵۰ گرم ماست پرپروتئین با حدود ۲۵ گرم پروتئین طبق برچسب، یک موز و ۳۰ گرم جو دوسر. جایگزین: یک پیمانه وی با حدود ۲۵ گرم پروتئین و یک موز.'],
  ['۱۰:۰۰', 'وعدهٔ بعد از تمرین', '۱۷۰ گرم مرغ، ۲۵۰ گرم برنج، سالاد و یک قاشق غذاخوری روغن زیتون. برای تنوع، مرغ را با ۱۸۰ تا ۲۰۰ گرم ماهی یا گوشت کم‌چرب عوض کن.'],
  ['۱۳:۳۰', 'میان‌وعده', '۲۰۰ گرم ماست پرپروتئین، یک میوه و ۲۵ گرم گردو یا بادام.'],
  ['۱۶:۳۰', 'آخرین وعده', '۱۵۰ گرم گوشت کم‌چرب یا مرغ، ۱۲۰ گرم سنگک، سبزیجات و یک قاشق غذاخوری روغن زیتون. برای تنوع می‌توانی سهم گوشت را با ۲۰۰ گرم عدس پخته، دو تخم‌مرغ و ۱۵۰ گرم سفیده جایگزین کنی. غذا را تا ۱۷ تمام کن.']
];
const restMeals = [
  ['۰۷:۰۰', 'صبحانه', 'سه تخم‌مرغ، ۱۵۰ گرم سفیده، ۸۰ گرم سنگک و خیار و گوجه.'],
  ['۱۰:۰۰–۱۳:۰۰', 'ناهار', meals[1][2]],
  meals[2], meals[3]
];
function setPressed(attribute, value) {
  document.querySelectorAll(`[data-${attribute}]`).forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset[attribute] === value));
  });
}
function renderMeals(type) {
  setPressed('meal', type);
  document.querySelector('#window').textContent = 'هر دو نوع روز: غذا از ۰۷:۰۰ تا ۱۷:۰۰؛ فست از ۱۷:۰۰ تا ۰۷:۰۰ فردا.';
  document.querySelector('#meals').innerHTML = (type === 'train' ? meals : restMeals)
    .map(([time, title, body]) => `<article class="meal"><time>${time}</time><h3>${title}</h3><p>${body}</p></article>`).join('');
}
const moves = {
  leg: ['پرس پا', 'پا و باسن', '۳ × ۸–۱۲', 'کف پا کامل روی صفحه باشد. تا جایی پایین بیاور که لگن از تکیه‌گاه بلند نشود. زانوها هم‌جهت پنجه‌ها بمانند.', 'leg press'],
  squat: ['اسکوات جام', 'پا و باسن', '۳ × ۸–۱۲', 'دمبل را نزدیک سینه نگه دار. با کف پای ثابت بنشین و با فشار یکنواخت پاها بلند شو.', 'goblet squat'],
  hinge: ['ددلیفت رومانیایی دمبل', 'پا و باسن', '۳ × ۸–۱۲', 'زانو کمی خم و دمبل‌ها نزدیک پا باشند. باسن را عقب ببر و تا حس کشش پشت ران پایین برو.', 'dumbbell Romanian deadlift'],
  curl: ['پشت پا دستگاه نشسته', 'پا و باسن', '۲ × ۱۰–۱۵', 'محور دستگاه را با زانو هم‌راستا کن. پاشنه‌ها را زیر صندلی بکش و آهسته برگردان.', 'seated leg curl'],
  bridge: ['پل باسن', 'پا و باسن', '۳ × ۱۲–۱۵', 'به پشت دراز بکش، زانوها خم و پاها روی زمین. با فشار پاشنه لگن را بالا بیاور و کمر را گود نکن.', 'floor bridge'],
  press: ['پرس سینه دستگاه', 'سینه', '۳ × ۸–۱۲', 'صندلی را طوری تنظیم کن که دستگیره هم‌سطح میانهٔ سینه باشد. وزنه را کنترل‌شده جلو ببر و برگردان.', 'chest press machine'],
  incline: ['پرس بالاسینه دمبل', 'سینه', '۳ × ۸–۱۲', 'شیب نیمکت را ملایم بگیر. دمبل‌ها را با مچ صاف بالا ببر و در دامنهٔ بدون درد پایین بیاور.', 'two-arm incline dumbbell chest press'],
  push: ['شنا با دست روی نیمکت', 'سینه', '۳ × ۸–۱۵', 'دست‌ها روی نیمکت محکم و بدن در یک خط باشد. سینه را به لبه نزدیک کن و دوباره بالا بیا.', 'incline push-up'],
  row: ['قایقی دستگاه', 'پشت', '۳ × ۸–۱۲', 'تنه را ثابت نگه دار، آرنج‌ها را عقب بکش و دسته را بدون ضربه به حالت اول برگردان.', 'seated machine row close grip'],
  pull: ['لت‌پول‌داون', 'پشت', '۳ × ۸–۱۲', 'با تنهٔ تقریباً ثابت، آرنج‌ها را پایین بکش و میله را به بالای سینه نزدیک کن. آهسته به بالا برگردان.', 'lat pulldown'],
  plank: ['پلانک ساعد', 'مرکز بدن', '۲ × ۲۰–۴۰ ثانیه', 'آرنج زیر شانه باشد. بدن مستقیم، لگن ثابت و تنفس عادی بماند.', 'forearm plank'],
  side: ['پلانک پهلو', 'مرکز بدن', '۲ × ۱۵–۳۰ ثانیه هر سمت', 'آرنج را زیر شانه بگذار، لگن را از زمین بلند کن و اجازه نده تنه به جلو بچرخد.', 'side plank'],
  bug: ['ددباگ', 'مرکز بدن', '۲ × ۶–۱۰ هر سمت', 'در حالت خوابیده، دست و پای مخالف را آهسته باز کن و تماس کمر با زمین را حفظ کن.', 'dead bug']
};
const nasm = 'https://www.nasm.org/resource-center';
const ace = 'https://www.acefitness.org/resources/everyone/exercise-library';
const guides = {
  leg: nasm + '/exercise-library/leg-press',
  squat: nasm + '/blog/training/how-to-perform-goblet-squats',
  hinge: nasm + '/exercise-library/dumbbell-romanian-deadlift',
  curl: 'https://www.nasm.org/workout-exercise-guidance/how-to-seated-leg-curl',
  bridge: nasm + '/exercise-library/floor-bridge',
  press: nasm + '/exercise-library/chest-press-machine',
  incline: nasm + '/exercise-library/two-arm-incline-dumbbell-chest-press',
  push: nasm + '/exercise-library/incline-push-up',
  row: ace + '/168/seated-row/',
  pull: ace + '/158/seated-lat-pulldown/',
  plank: nasm + '/exercise-library/plank',
  side: nasm + '/exercise-library/side-plank',
  bug: 'https://www.nasm.org/workout-exercise-guidance/default?slug=dead-bug'
};
const sessions = {a:['leg','press','row','hinge','plank'],b:['squat','incline','pull','curl','bug'],c:['leg','push','row','bridge','side']};
let day = 'a';
const group = document.querySelector('#group');
function renderExercises() {
  setPressed('day', day);
  const items = sessions[day].filter(key => group.value === 'all' || moves[key][1] === group.value);
  document.querySelector('#exercises').innerHTML = items.map(key => {
    const [name, category, sets, instruction, english] = moves[key];
    const videoSearch = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('NASM ' + english + ' exercise demonstration');
    return `<details><summary>${name}<span>${category} · ${sets}</span></summary><p>${instruction}</p><a href="${guides[key]}" target="_blank" rel="noopener noreferrer">آموزش حرکت</a> · <a href="${videoSearch}" target="_blank" rel="noopener noreferrer">جست‌وجوی ویدیوی آموزش ${name} ↗</a></details>`;
  }).join('') || '<p>برای این گروه حرکتی در این جلسه ثبت نشده است.</p>';
}
document.querySelectorAll('[data-meal]').forEach(button => button.addEventListener('click', () => renderMeals(button.dataset.meal)));
document.querySelectorAll('[data-day]').forEach(button => button.addEventListener('click', () => {
  day = button.dataset.day;
  renderExercises();
}));
group.addEventListener('change', renderExercises);

const statusText = document.querySelector('#status');
const storageKey = 'rhythm-measurements-v1';
const logForm = document.querySelector('#log');
const dateField = logForm.elements.measuredOn;
const exportButton = document.querySelector('#export-records');
const resetButton = document.querySelector('#reset-records');
const resetDialog = document.querySelector('#reset-confirm');

function localDate(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function measurementDate(record) {
  return record.measuredOn || localDate(new Date(record.date));
}

dateField.value = localDate();
function readRecords() {
  const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
  return Array.isArray(parsed) ? parsed : [];
}
function showRecords(records) {
  const sorted = [...records].sort((first, second) => measurementDate(second).localeCompare(measurementDate(first)));
  const rows = sorted.map(record => {
    const row = document.createElement('p');
    row.className = 'record';
    const date = new Date(measurementDate(record) + 'T12:00:00').toLocaleDateString('fa-IR');
    const values = [date, `${fa.format(record.weight)} کیلوگرم`];
    if (record.waist) values.push(`دور کمر ${fa.format(record.waist)} سانتی‌متر`);
    if (record.chest) values.push(`دور سینه ${fa.format(record.chest)} سانتی‌متر`);
    row.textContent = values.join(' · ');
    return row;
  });
  document.querySelector('#records').replaceChildren(...rows);
  exportButton.disabled = resetButton.disabled = rows.length === 0;
}
logForm.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  try {
    const records = readRecords();
    records.unshift({
      date: new Date().toISOString(),
      measuredOn: fields.get('measuredOn'),
      weight: Number(fields.get('weight')),
      waist: Number(fields.get('waist')),
      chest: Number(fields.get('chest'))
    });
    localStorage.setItem(storageKey, JSON.stringify(records));
    showRecords(records);
    statusText.textContent = 'اندازه‌ها ثبت شدند.';
    event.currentTarget.reset();
    dateField.value = localDate();
  } catch {
    statusText.textContent = 'مرورگر نتوانست اندازه‌ها را ذخیره کند.';
  }
});
exportButton.addEventListener('click', () => window.print());
resetButton.addEventListener('click', () => {
  resetDialog.returnValue = '';
  resetDialog.showModal();
});
resetDialog.addEventListener('close', () => {
  if (resetDialog.returnValue !== 'reset') return;
  try {
    localStorage.removeItem(storageKey);
    showRecords([]);
    statusText.textContent = 'همهٔ سوابق پیگیری پاک شدند.';
  } catch {
    statusText.textContent = 'مرورگر نتوانست سوابق را پاک کند.';
  }
});

renderMeals('train');
renderExercises();
try {
  showRecords(readRecords());
} catch {
  statusText.textContent = 'اندازه‌های قبلی قابل خواندن نیستند.';
}
