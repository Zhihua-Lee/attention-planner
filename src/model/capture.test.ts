import { describe, expect, it } from 'vitest';
import { addSubtask } from './capture';
import { addArea, addTask, areaOf, emptyDoc, removeTask, type Ctx } from './doc';

const ctx: Ctx = { now: new Date(2026, 8, 29, 10, 0), device: 'test' }; // Tuesday

describe('a subtask typed under a task', () => {
  it('goes under the task, with the words read as in the add box', () => {
    const [withArea, area] = addArea(emptyDoc(ctx), ctx, '科研');
    const [doc, parent] = addTask(withArea, ctx, { title: '写论文', areaId: area });
    const [next, id] = addSubtask(doc, ctx, parent, '周五交初稿 2小时 !')!;
    expect(next.tasks[id]).toMatchObject({
      title: '交初稿',
      linkTo: parent,
      due: '2026-10-02',
      effort: 120,
      star: true,
    });
    expect(areaOf(next, next.tasks[id])).toBe(area);
  });
  it('adds nothing for an empty line or a deleted task', () => {
    const [doc, parent] = addTask(emptyDoc(ctx), ctx, { title: '写论文' });
    expect(addSubtask(doc, ctx, parent, '   ')).toBeNull();
    expect(addSubtask(removeTask(doc, ctx, parent), ctx, parent, '查资料')).toBeNull();
  });
});
