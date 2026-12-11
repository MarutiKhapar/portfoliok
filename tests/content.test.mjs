import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');
const asModule = (source) => import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const assistant = await asModule(await read('app/components/home/assistant-data.js'));

test('specific project questions with Maruti in them reach the right evidence', () => {
  for (const [question, path] of [
    ['Tell me about Maruti’s OLRAA project', '/work/ecommerce'],
    ['What hotel projects has Maruti worked on?', '/work/hospitality'],
    ['Show me Maruti’s jewellery work', '/work/b2c/goldandretail'],
    ['What skills does Maruti have?', '/#services'],
    ['What roles are listed?', '/#experience'],
    ['How can I contact Maruti?', '/#contact'],
  ]) assert.ok(assistant.getResponse(question).includes(`href="${path}"`), question);
});

test('assistant acknowledges missing evidence and keeps reported results qualified', () => {
  assert.match(assistant.getResponse('What is his degree?'), /do not provide a verified answer/);
  assert.match(assistant.getResponse('What is his current role?'), /does not establish a current employer/);
  assert.match(assistant.getResponse('What revenue results are verified?'), /not independently audited/);
  assert.match(assistant.getResponse('zzzz unknown question'), /don’t have verified information/);
});

test('AI discovery guide uses the canonical page registry without unsupported metrics', async () => {
  const seoSource = await read('app/lib/seo.js');
  const seo = await asModule(seoSource);
  const routeSource = (await read('app/llms.txt/route.js')).replace(
    "import { pageDetails, siteUrl } from '../lib/seo';", seoSource
  );
  const route = await asModule(routeSource);
  const response = route.GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/plain/);
  const text = await response.text();
  for (const page of Object.values(seo.pageDetails)) {
    assert.ok(text.includes(seo.siteUrl + page.path));
    assert.ok(text.includes(page.description));
    assert.doesNotMatch(page.title + page.description + page.keywords.join(' '), /portfolio/i);
  }
  assert.match(text, /self-reported, not independently audited/);
  assert.doesNotMatch(text, /portfolio/i);
});
