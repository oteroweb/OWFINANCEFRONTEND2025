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

test('keeps the authenticated shell header within the mobile viewport', async () => {
  const stylesheet = await readFile(new URL('../src/components/liquid/LiteHeaderDesktop.vue', import.meta.url), 'utf8');
  const mobileRule = stylesheet.indexOf('@media (max-width: 599px)');
  const mobileInner = stylesheet.indexOf('&__inner {', mobileRule);
  const mobileRight = stylesheet.indexOf('&__right {', mobileInner);
  const mobileGap = stylesheet.indexOf('gap: 4px;', mobileRight);
  const leftShrink = stylesheet.indexOf('flex: 1 1 auto;', stylesheet.indexOf('&__left {'));
  const greetingOverflow = stylesheet.indexOf('text-overflow: ellipsis;', stylesheet.indexOf('&__greeting-name {'));

  assert.notEqual(mobileRule, -1, 'header mobile media query should exist');
  assert.notEqual(mobileInner, -1, 'header mobile inner rule should exist');
  assert.notEqual(mobileRight, -1, 'header mobile action group rule should exist');
  assert.notEqual(mobileGap, -1, 'header mobile action gap should be compact');
  assert.notEqual(leftShrink, -1, 'header greeting side should be allowed to shrink');
  assert.notEqual(greetingOverflow, -1, 'header greeting should ellipsize');
});

test('contains Pro mobile overflow fixes for jars, expense metrics, and transactions', async () => {
  const [jars, expense, transactions] = await Promise.all([
    readFile(new URL('../src/pages/user/jars/index.vue', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/user/expense-analysis/index.vue', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/user/transactions/index.vue', import.meta.url), 'utf8'),
  ]);

  assert.match(jars, /\.jars-page__overview-card\s*\{[\s\S]*?min-width:\s*0;[\s\S]*?max-width:\s*100%;/);
  assert.match(jars, /\.summary-table-wrap\s*\{[\s\S]*?min-width:\s*0;[\s\S]*?overflow-x:\s*auto;/);
  assert.match(jars, /\.summary-table\s*\{[\s\S]*?width:\s*max-content;[\s\S]*?min-width:\s*100%;/);
  assert.match(jars, /@media \(max-width: 1023px\)[\s\S]*?\.header-grid\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\);[\s\S]*?\}[\s\S]*?\.header-actions\s*\{[\s\S]*?display:\s*flex;[\s\S]*?flex-wrap:\s*wrap;[\s\S]*?max-width:\s*100%;/);
  assert.match(jars, /@media \(max-width: 1366px\) and \(min-width: 1024px\)[\s\S]*?\.header-grid\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\);/);
  assert.match(jars, /\.content-flex\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*7fr\)\s+minmax\(0,\s*3fr\);/);
  assert.match(expense, /\.expense-analysis-page--pro \.metric-grid\s*\{[\s\S]*?repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(expense, /@media \(max-width: 599px\)[\s\S]*?\.expense-analysis-page--pro \.metric-grid\s*\{[\s\S]*?repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(expense, /@media \(max-width: 1024px\)[\s\S]*?\.pro-nav-grid\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\);[\s\S]*?min-width:\s*0;/);
  assert.match(expense, /\.pro-nav-grid__rail\s*\{[\s\S]*?min-width:\s*0;/);
  assert.match(transactions, /\.pro-tx__body\s*\{[\s\S]*?min-width:\s*0;/);
  assert.match(transactions, /\.pro-tx-feed\s*\{[\s\S]*?width:\s*100%;[\s\S]*?min-width:\s*0;/);
});
