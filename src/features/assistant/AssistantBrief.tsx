import { useState } from 'react';
import { useAppStore } from '@/app/store';
import { buildBrief, formatBrief } from '@/lib/profile/brief';
import { PrimaryButton } from '@/components/ui';

export function AssistantBrief() {
  const { profile, selectedDate, reminderSettings, plannerItems } = useAppStore();
  const [titles, setTitles] = useState(false);
  const [status, setStatus] = useState('');
  if (!profile) return null;
  const brief = buildBrief(selectedDate, profile, reminderSettings, plannerItems, titles);
  const text = formatBrief(brief);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Скопировано. Вставь текст в чат с ассистентом.');
    } catch {
      setStatus('Выдели и скопируй текст вручную.');
    }
  }
  return (
    <details key={selectedDate} className="rounded-3xl bg-[var(--tg-secondary-bg-color)] p-4">
      <summary className="cursor-pointer font-semibold">План дня с ИИ</summary>
      <div className="mt-3 space-y-3 text-sm">
        <p>Проверь запрос перед отправкой в чат. Приложение само ничего не отправляет.</p>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={titles} onChange={event => {
            setTitles(event.target.checked);
            setStatus('');
          }} />
          Включить названия задач и встреч
        </label>
        <textarea readOnly aria-label="Запрос для ассистента" value={text}
          className="w-full rounded-2xl bg-[var(--tg-bg-color)] p-3 leading-relaxed" rows={8} />
        <PrimaryButton onClick={copy}>Скопировать запрос</PrimaryButton>
        <div role="status">{status}</div>
      </div>
    </details>
  );
}
