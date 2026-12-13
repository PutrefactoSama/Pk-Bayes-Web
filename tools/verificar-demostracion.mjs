// Verificación local de los datos públicos, sin dependencias ni acceso al motor.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const file = read("assets/js/demostracion.js");
const {example, population} = JSON.parse(file.split("window.PK_DEMO = ")[1].trim().replace(/;$/, ""));

function checkCurve(values, label) {
  assert.equal(values.length, 97, label);
  assert.equal(values[0], 0, label);
  assert.ok(values.every(x => Number.isFinite(x) && x >= 0), label);
  assert.ok(values[48] > 0 && values[96] > 0, label);
}

let count = 0;
for (const drug of ["vanco", "feni", "valpro"]) {
  const {profiles, amounts, curves} = population[drug];
  assert.equal(new Set(profiles).size, 3);
  assert.equal(new Set(amounts).size, 4);
  assert.equal(Object.keys(curves).length, 36);
  for (const profile of profiles) {
    for (const dose of amounts) {
      for (const interval of [8, 12, 24]) {
        const key = [profile, dose, interval].join("/");
        checkCurve(curves[key], drug + " " + key);
        count++;
      }
    }
  }
}
assert.equal(count, 108);
assert.equal(example.hour, 35.5);
assert.equal(example.sample, 15);
assert.deepEqual(example.prior.curve, population.vanco.curves["1/1000/12"]);
assert.equal(example.prior.curve[2 * example.hour].toFixed(2), "10.35");
for (const [stage, auc, cl] of [["prior", 528, 3.79], ["map", 670, 2.98]]) {
  const result = example[stage];
  checkCurve(result.curve, stage);
  assert.equal(result.auc, auc);
  assert.equal(result.cl, cl);
  assert.ok(Math.abs(2000 / result.auc - cl) < 0.01);
}
const csv = read("funcionalidades.html").match(/<pre[^>]+id="wb-code-text"[^>]*>([^<]+)<\/pre>/)[1];
const [header, ...rows] = csv.trim().split(/\r?\n/).map(row => row.split(","));
const column = name => rows.map(row => Number(row[header.indexOf(name)]));
assert.ok(rows.every(row => row.length === header.length));
assert.deepEqual(column("TIME"), [0, 12, 24, example.hour]);
assert.deepEqual(column("EVID"), [1, 1, 1, 0]);
assert.deepEqual(column("AMT"), [1000, 1000, 1000, 0]);
assert.deepEqual(column("STRATUM"), [6, 6, 6, 6]);
assert.equal(column("DV").at(-1), example.sample);
for (const page of ["index", "ejemplos", "farmacos", "funcionalidades", "presentacion"]) {
  assert.ok(read(page + ".html").includes("assets/js/demostracion.js"), page);
}
console.log(count + " escenarios verificados. El caso MAP y el CSV son coherentes.");
