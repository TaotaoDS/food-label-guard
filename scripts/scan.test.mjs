import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanText, readResources } from '../plugin/resources.mjs';
test('三分类、重复出现、原文位置和空命中', async () => {
 const resources = await readResources();
 const text = '最佳 最佳\n零糖 传统工艺';
 const findings = scanText(text, resources.rules);
 const best = findings.filter(f => f.matched === '最佳');
 assert.equal(best.length, 2);
 assert.deepEqual(best.map(f => [f.line,f.column]), [[1,1],[1,4]]);
 assert.deepEqual(new Set(findings.map(f => f.category)), new Set(['absolute_ban','conditional','high_risk']));
 for (const f of findings) assert.equal(text.slice(f.start,f.end), f.matched);
 assert.deepEqual(scanText('配料：水。', resources.rules), []);
 assert.throws(() => scanText('',resources.rules), /非空文字稿/);
 assert.ok(resources.scanFlow.includes('五步'));
 assert.ok(resources.reportTemplate.endsWith('本报告为辅助自查参考，不构成法律意见；最终合规判断请咨询专业机构。\n'));
});
