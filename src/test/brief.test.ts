import { demoPlannerItems, demoReminderSettings, demoSetupAnswers } from '@/app/seed';
import { buildBrief, formatBrief } from '@/lib/profile/brief';
import { createLocalPlannerRepository } from '@/lib/planner/localRepository';

const day = demoPlannerItems[0].date;
const make = (titles = false) => buildBrief(day, demoSetupAnswers, demoReminderSettings, demoPlannerItems, titles);

it('omits sensitive details and titles unless requested', () => {
  const text = formatBrief(make());
  expect(make().entries).toHaveLength(2);
  for (const i of demoPlannerItems) expect(text).not.toContain(i.title);
  expect(text).not.toMatch(/1850|главных дела|demo-user/);
  expect(formatBrief(make(true))).toContain('Стоматолог');
  expect(formatBrief(make(true))).not.toMatch(/Продукты|1850|главных дела/);
});

it('skips closed records and different dates', () => {
  const brief = buildBrief(day, demoSetupAnswers, demoReminderSettings, [
    { ...demoPlannerItems[0], status: 'done' },
    { ...demoPlannerItems[0], status: 'cancelled' },
    { ...demoPlannerItems[1], date: '2027-01-02' },
  ]);
  expect(brief.entries).toEqual([]);
  expect(brief.instructions).toContain('Спроси');
});

it('keeps moved tasks and applies current tone', () => {
  const result = buildBrief(day, demoSetupAnswers, { tone: 'calm' }, [
    { ...demoPlannerItems[0], status: 'moved' },
  ]);
  expect(result.entries).toHaveLength(1);
  expect(result.instructions).toContain('спокойно');
});

it('resets only one planner', async () => {
  const repo = createLocalPlannerRepository();
  for (const id of ['one', 'two']) await repo.createItem(id, demoPlannerItems[0], 'bot');
  await repo.reset('one');
  expect((await repo.getState('one')).items).toHaveLength(0);
  expect((await repo.getState('two')).items).toHaveLength(1);
});
