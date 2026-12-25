import assert from 'node:assert/strict';
import { test } from 'node:test';
import { money, readMoney } from './aicost.ts';

const nb = (s: string) => s.replace(/ /g, ' ');

test('money follows the UI language', async () => {
  const { setLang } = await import('./i18n.ts');
  setLang('de');
  try {
    assert.equal(nb(money(12.5)), '12,50 $');
    assert.equal(nb(money(1234.56)), '1.235 $');
    assert.equal(nb(money(3)), '3 $');
  } finally {
    setLang('en');
  }
});

test('readMoney: a typed comma is the decimal point, or groups thousands', () => {
  assert.equal(readMoney('12,50'), 12.5);
  assert.equal(readMoney('12,5'), 12.5);
  assert.equal(readMoney('0,99'), 0.99);
  assert.equal(readMoney('12.50'), 12.5);
  assert.equal(readMoney('1,000'), 1000);
  assert.equal(readMoney('1,000.50'), 1000.5);
  assert.equal(readMoney('1,00,000'), 100_000);
  assert.ok(Number.isNaN(readMoney('1.250,50')), 'no guess: the Save button stays off');
});
