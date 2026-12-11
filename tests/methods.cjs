const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');

const root = path.resolve(__dirname, '..');
const reference = fs.readFileSync(path.join(root, 'originals', '325019e91739b30d470b5f907eb0cf26.txt'));
const current = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');

test('original snapshot bytes', () => {
  assert.equal(createHash('sha256').update(reference).digest('hex'),
    'eb22e21dfdec8971006d9552898a0ccea59c6ec660a6d299b6682d669fb9f755');
});

// Return the hoisted functions before either script can create a map or contact Earth Engine.
function methods(source, original, locale) {
  const exported = 'return {metricasRows, analisarFormula, parseCSV};';
  const setup = exported;
  if (original) return vm.runInNewContext('(function(){' + setup + '\n' + source + '\n})()');
  const opening = 'function startApp(locale) {';
  assert.ok(source.includes(opening));
  const program = source.replace(opening, opening + '\n' + setup);
  return vm.runInNewContext(program.replace(/startApp\("en"\);\s*$/, 'startApp(' + JSON.stringify(locale) + ');'));
}

function evaluate(methods) {
  const scores = [[0, 0.2], [0, 0.7], [1, 0.5], [1, 0.9]];
  return [
    ...[0, 0.5, 1].map(threshold => methods.metricasRows(scores, threshold)),
    methods.analisarFormula('K/TH', ['K', 'TH']),
    methods.parseCSV('lon,lat,Class|-54,-20,1|-55,-21,0')
  ];
}

test('scientific outputs match the archived snapshot in both languages', () => {
  const expected = JSON.stringify(evaluate(methods(reference.toString('utf8'), true)));
  for (const locale of ['en', 'pt-BR']) {
    assert.equal(JSON.stringify(evaluate(methods(current, false, locale))), expected, locale);
  }
});

test('tagged export preserves the tile grid and embeds the Float32 sentinel', () => {
  const tasks = [];
  const bounds = [];
  const image = {testImage: true};
  const env = {
    ee: {Geometry: {Rectangle: (...args) => { bounds.push(args); return 'tile'; }}},
    ui: {Button: (label, click) => ({label, click})},
    Export: {image: {toDrive: config => tasks.push(config)}}
  };
  const opening = 'function startApp(locale) {';
  const hook = "var resultado = {setValue() {}}; return addNoDataExport;";
  const add = vm.runInNewContext(current.replace(opening, opening + hook), env);
  let button;
  add({add(widget) { button = widget; }}, image, {
    name: 'test_tile', crs: 'EPSG:32723', dimensions: [4, 3],
    crs_transform: [30, 0, 480180, 0, -30, 7970700]
  });
  assert.equal(tasks.length, 0);
  button.click();
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].image, image);
  assert.equal(tasks[0].formatOptions.noData, -9999);
  assert.equal(tasks[0].region, 'tile');
  assert.equal(tasks[0].crs, 'EPSG:32723');
  assert.equal(tasks[0].fileFormat, 'GeoTIFF');
  assert.deepEqual(Array.from(tasks[0].crsTransform), [30, 0, 480180, 0, -30, 7970700]);
  assert.deepEqual(Array.from(bounds[0][0]), [480180, 7970610, 480300, 7970700]);
  assert.deepEqual(bounds[0].slice(1), ['EPSG:32723', false]);
});
