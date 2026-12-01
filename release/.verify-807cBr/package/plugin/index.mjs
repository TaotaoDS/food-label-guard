import { defineTool } from '@deepseek-ai/dsh-tools';
import { readResources, scanText } from './resources.mjs';

export const name = 'food-label-guard';
export const inject = ['tools'];

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'food_label_guard',
    description: '食标卫士：检查粘贴的食品包装或电商文字稿。返回内置五步扫描技能、三色报告模板、规则依据和候选命中；请按返回技能完成上下文复核并输出报告。仅本地读取，无网络请求。',
    parameters: {
      text: { type: 'string', required: true, description: '用户提供的完整文字稿，保留换行和原文。' },
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          scanFlow: { type: 'string', required: true },
          reportTemplate: { type: 'string', required: true },
          rules: { type: 'array', items: { type: 'object' }, required: true },
          findings: { type: 'array', items: { type: 'object' }, required: true },
        },
      },
      render: (_args, result) => [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    },
    isConcurrencySafe: () => true,
    async execute({ text }) {
      const resources = await readResources();
      return { ...resources, findings: scanText(text, resources.rules) };
    },
  }));
}
