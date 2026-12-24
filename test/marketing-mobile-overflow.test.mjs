import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const stylesheetPath = new URL('../src/css/marketing.scss', import.meta.url);

test('hides the auth brand after its base display rule on mobile', async () => {
  const stylesheet = await readFile(stylesheetPath, 'utf8');
  const baseRule = stylesheet.indexOf('.auth-brand {');
  const baseDisplay = stylesheet.indexOf('display: flex;', baseRule);
  const mobileRule = stylesheet.indexOf('@media (max-width: 900px)', baseDisplay);
  const mobileBrand = stylesheet.indexOf('.auth-brand {', mobileRule);
  const mobileDisplay = stylesheet.indexOf('display: none;', mobileBrand);

  assert.notEqual(baseRule, -1, 'base .auth-brand rule should exist');
  assert.notEqual(baseDisplay, -1, 'base .auth-brand rule should display flex');
  assert.notEqual(mobileRule, -1, 'mobile media query should exist after the base rule');
  assert.notEqual(mobileBrand, -1, 'mobile .auth-brand rule should exist');
  assert.notEqual(mobileDisplay, -1, 'mobile .auth-brand rule should hide the brand');
  assert.ok(mobileDisplay > baseDisplay, 'mobile display:none must override display:flex');
});

test('prevents auth split min-content overflow on mobile', async () => {
  const stylesheet = await readFile(stylesheetPath, 'utf8');
  const mobileGrid = stylesheet.indexOf('grid-template-columns: minmax(0, 1fr);');
  const panelMinWidth = stylesheet.indexOf('.auth-form-panel {', mobileGrid);
  const minWidth = stylesheet.indexOf('min-width: 0;', panelMinWidth);
  const narrowMedia = stylesheet.indexOf('@media (max-width: 600px)', minWidth);
  const formWrap = stylesheet.indexOf('.auth-split .auth-form-wrap {', narrowMedia);
  const leftPadding = stylesheet.indexOf('padding-left: 20px;', formWrap);
  const rightPadding = stylesheet.indexOf('padding-right: 20px;', formWrap);
  const formTitle = stylesheet.indexOf('.auth-split .auth-form-title {', rightPadding);
  const titleSize = stylesheet.indexOf('font-size: 32px;', formTitle);
  const titleWrap = stylesheet.indexOf('overflow-wrap: anywhere;', titleSize);

  assert.notEqual(mobileGrid, -1, 'mobile auth split should allow the grid track to shrink');
  assert.notEqual(panelMinWidth, -1, 'mobile auth form panel rule should exist');
  assert.notEqual(minWidth, -1, 'mobile auth form panel should allow shrinking');
  assert.notEqual(narrowMedia, -1, 'narrow auth media query should exist');
  assert.notEqual(formWrap, -1, 'narrow auth form wrap rule should exist');
  assert.notEqual(leftPadding, -1, 'narrow auth form wrap should reduce left padding');
  assert.notEqual(rightPadding, -1, 'narrow auth form wrap should reduce right padding');
  assert.notEqual(formTitle, -1, 'narrow auth form title rule should exist');
  assert.notEqual(titleSize, -1, 'narrow auth form title should use a mobile font size');
  assert.notEqual(titleWrap, -1, 'narrow auth form title should wrap long words');
});
