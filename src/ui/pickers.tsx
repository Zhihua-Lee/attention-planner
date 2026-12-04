import { useMemo, useRef, useState, useLayoutEffect, type InputHTMLAttributes, type RefObject } from 'react';
import { addDays, dayOf, daysInMonth, isDay, isTime, isoWeekday, minutesOf, nowMinutes, timeOf } from '../model/dates';
import { eventsOn } from '../model/derive';
import { isUnder, liveTasks, planOf } from '../model/doc';
import type { Day, Doc, Frequency, Part, PlanEntry, Repeat, RepeatRule, Task, Step } from '../model/types';
import { duration, monthDay, relDay, weekdayName, weekdayShort, useT } from './text';

export type When = Pick<PlanEntry, 'part' | 'start' | 'minutes'>;

/** A whole date or time worth saving: a typed year of 0002 is not one. */
export const usable = (type: 'date' | 'time', v: string) =>
  type === 'date' ? isDay(v) && v >= '1970' && v < '2200' : isTime(v);

/**
 * A date or time field that saves only a whole value. Typed digit by digit, it saves on Enter or on leaving the field,
 * so a half-typed year is never saved and the field is never reset under the fingers; a pick from the calendar saves
 * at once. Emptying a clearable field saves "none"; anything unusable puts the saved value back.
 */
export function CommitInput({
  type,
  value,
  onCommit,
  clearable,
  inputRef,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> & {
  type: 'date' | 'time';
  value?: string;
  onCommit: (v: string | undefined) => void;
  clearable?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const own = useRef<HTMLInputElement>(null);
  const ref = inputRef ?? own;
  const typing = useRef(false);
  const saved = value ?? '';
  // Show a value saved elsewhere (or put back), but never while the field is being edited.
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && document.activeElement !== el) el.value = saved;
  }, [saved, ref]);
  const save = (el: HTMLInputElement) => {
    const v = el.value;
    if (v === saved) return;
    if (usable(type, v)) onCommit(v);
    else if (!v && clearable && !el.validity.badInput) onCommit(undefined);
    else el.value = saved;
  };
  return (
    <input
      {...rest}
      ref={ref}
      type={type}
      defaultValue={saved}
      onPointerDown={() => (typing.current = false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          typing.current = false;
          save(e.currentTarget);
        } else if (e.key !== 'Tab' && e.key !== 'Escape' && e.key !== 'Shift') typing.current = true;
      }}
      onChange={(e) => !typing.current && usable(type, e.target.value) && save(e.target)}
      onBlur={(e) => {
        typing.current = false;
        save(e.currentTarget);
      }}
    />
  );
}

/**
 * A month of days, tapped to pick one: today ringed, the chosen day filled, ‹ › for another month. Tapping the month's
 * name shows the twelve months of a year instead, with ‹ › for another year.
 */
export function MonthGrid({ today, value, onPick }: { today: Day; value?: Day; onPick: (d: Day) => void }) {
  const { t, lang } = useT();
  const [ym, setYm] = useState((value ?? today).slice(0, 7));
  const [months, setMonths] = useState(false);
  const y = +ym.slice(0, 4);
  const m = +ym.slice(5, 7);
  const first = `${ym}-01`;
  const lead = isoWeekday(first) - 1;
  const cells = Array.from({ length: Math.ceil((lead + daysInMonth(y, m)) / 7) * 7 }, (_, i) =>
    addDays(first, i - lead),
  );
  const shift = (k: number) => setYm(dayOf(new Date(y, m - 1 + k, 1)).slice(0, 7));
  const name = (d: Day) =>
    lang === 'zh'
      ? `${+d.slice(5, 7)}月${+d.slice(8, 10)}日 ${weekdayName(d, lang)}`
      : `${weekdayName(d, lang)} ${monthDay(d)}`;
  const monthName = (yy: number, mm: number) =>
    lang === 'zh'
      ? `${yy}年${mm}月`
      : new Date(yy, mm - 1, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
  if (months)
    return (
      <div className="cal">
        <div className="cal-head">
          <button className="cal-nav" aria-label={t('上一年', 'Previous year')} onClick={() => shift(-12)}>
            ‹
          </button>
          <button className="cal-title" aria-label={t('回到日期', 'Back to days')} onClick={() => setMonths(false)}>
            {lang === 'zh' ? `${y}年` : y}
          </button>
          <button className="cal-nav" aria-label={t('下一年', 'Next year')} onClick={() => shift(12)}>
            ›
          </button>
        </div>
        <div className="cal-months">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((mm) => {
            const key = `${y}-${String(mm).padStart(2, '0')}`;
            return (
              <button
                key={mm}
                className={`cal-day${key === today.slice(0, 7) ? ' today' : ''}${key === value?.slice(0, 7) ? ' sel' : ''}`}
                aria-label={monthName(y, mm)}
                onClick={() => {
                  setYm(key);
                  setMonths(false);
                }}
              >
                {lang === 'zh' ? `${mm}月` : new Date(y, mm - 1, 1).toLocaleDateString('en', { month: 'short' })}
              </button>
            );
          })}
        </div>
      </div>
    );
  return (
    <div className="cal">
      <div className="cal-head">
        <button className="cal-nav" aria-label={t('上个月', 'Previous month')} onClick={() => shift(-1)}>
          ‹
        </button>
        <button
          className="cal-title"
          aria-label={`${monthName(y, m)}，${t('换年月', 'change month or year')}`}
          onClick={() => setMonths(true)}
        >
          {monthName(y, m)} ▾
        </button>
        <button className="cal-nav" aria-label={t('下个月', 'Next month')} onClick={() => shift(1)}>
          ›
        </button>
      </div>
      <div className="cal-grid">
        {[1, 2, 3, 4, 5, 6, 7].map((w) => (
          <span key={w} className="cal-wd" aria-hidden>
            {weekdayShort(w, lang)}
          </span>
        ))}
        {cells.map((d) => (
          <button
            key={d}
            data-day={d}
            className={`cal-day${d.slice(0, 7) !== ym ? ' out' : ''}${d < today ? ' past' : ''}${d === today ? ' today' : ''}${d === value ? ' sel' : ''}`}
            aria-label={name(d)}
            aria-pressed={d === value}
            aria-current={d === today ? 'date' : undefined}
            onClick={() => onPick(d)}
          >
            {+d.slice(8, 10)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Today, tomorrow, the day after, next Monday, or any day of the month below. One tap picks. */
export function DayOptions({
  today,
  value,
  onPick,
  title,
}: {
  today: Day;
  value?: Day;
  onPick: (d: Day) => void;
  title: string;
}) {
  const { t, lang } = useT();
  const nextMonday = addDays(today, 8 - isoWeekday(today));
  const days = [today, addDays(today, 1), addDays(today, 2), nextMonday];
  return (
    <div className="menu day-options">
      <div className="menu-title">{title}</div>
      <div className="row4 pad">
        {days.map((d, i) => (
          <button key={d} className={`opt quick${d === value ? ' sel' : ''}`} onClick={() => onPick(d)}>
            <span>{i === 3 ? t('下周一', 'Next Mon') : relDay(d, today, lang)}</span>
            <span className="sub">{monthDay(d)}</span>
          </button>
        ))}
      </div>
      <MonthGrid today={today} value={value} onPick={onPick} />
    </div>
  );
}

/**
 * When on a given day: no set time, a part of the day, or a start time from a half-hour grid
 * (times that overlap an event or another reserved time are greyed), then how long.
 */
export function WhenPicker({
  doc,
  day,
  today,
  current,
  effortLeft,
  excludeEntry,
  onPick,
  onDelete,
  worked,
  onWorked,
}: {
  doc: Doc;
  day: Day;
  today: Day;
  current?: When;
  effortLeft?: number;
  excludeEntry?: string;
  onPick: (w: When) => void;
  onDelete?: () => void;
  /** Minutes already worked in this reserved time, when editing one. */
  worked?: number;
  onWorked?: (minutes: number | undefined) => void;
}) {
  const { t, lang } = useT();
  const [start, setStart] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const busy = useMemo(() => {
    const spans: { s: number; e: number; title: string }[] = eventsOn(doc, day).map((e) => ({
      s: minutesOf(e.start),
      e: minutesOf(e.end),
      title: e.title,
    }));
    for (const task of liveTasks(doc))
      for (const p of planOf(task))
        if (p.day === day && p.start && p.id !== excludeEntry)
          spans.push({ s: minutesOf(p.start), e: minutesOf(p.start) + (p.minutes ?? 60), title: task.title });
    return spans;
  }, [doc, day, excludeEntry]);
  const times: number[] = [];
  for (let m = 6 * 60; m <= 23 * 60; m += 30) times.push(m);
  const first = day === today ? Math.ceil((nowMinutes(new Date()) + 1) / 30) * 30 : 9 * 60;
  useLayoutEffect(() => {
    const g = grid.current;
    if (!g) return;
    const target = g.querySelector<HTMLElement>(
      `[data-t="${current?.start ? minutesOf(current.start) : Math.min(Math.max(first, 6 * 60), 23 * 60)}"]`,
    );
    if (target) g.scrollTop = target.offsetTop - g.offsetTop - 4;
  }, [current?.start, first, start]);

  if (start !== null) {
    const def = Math.min(120, Math.max(30, Math.round((effortLeft ?? 60) / 30) * 30));
    const chosen = current?.start === timeOf(start) ? (current.minutes ?? def) : def;
    return (
      <div className="tpick">
        <div className="cap">
          {relDay(day, today, lang)} {timeOf(start)} {t('开始 · 多久', 'start · how long')}
        </div>
        <div className="row4">
          {[30, 60, 90, 120, 180, 240].map((m) => (
            <button
              key={m}
              className={`opt${m === chosen ? ' sel' : ''}`}
              onClick={() => onPick({ start: timeOf(start), minutes: m })}
            >
              {duration(m, lang)}
            </button>
          ))}
        </div>
        <button className="link-btn" onClick={() => setStart(null)}>
          ‹ {t('换个时间', 'Another time')}
        </button>
      </div>
    );
  }
  const parts: [Part | '', string][] = [
    ['', t('不定', 'Any time')],
    ['am', t('上午', 'Morning')],
    ['pm', t('下午', 'Afternoon')],
    ['eve', t('晚上', 'Evening')],
  ];
  return (
    <div className="tpick">
      <div className="cap">
        {relDay(day, today, lang)} {weekdayName(day, lang)} · {t('什么时候', 'when')}
      </div>
      <div className="row4">
        {parts.map(([k, n]) => (
          <button
            key={k}
            className={`opt${current && !current.start && (current.part ?? '') === k ? ' sel' : ''}`}
            onClick={() => onPick(k ? { part: k } : {})}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="cap">
        <span>{t('具体时间', 'At a time')}</span>
        <span>{t('灰色 = 已有安排', 'grey = taken')}</span>
      </div>
      <div className="tgrid" ref={grid}>
        {times.map((m) => {
          const hit = busy.find((b) => b.s < m + 30 && m < b.e);
          return (
            <button
              key={m}
              data-t={m}
              className={`opt${hit ? ' busy' : ''}${current?.start === timeOf(m) ? ' sel' : ''}`}
              title={hit?.title}
              onClick={() => setStart(m)}
            >
              {timeOf(m)}
            </button>
          );
        })}
      </div>
      {onWorked && current?.start && (
        <label className="menu-row worked">
          <span>{t('这次已做', 'Worked')}</span>
          <input
            type="number"
            min={0}
            max={1440}
            step={5}
            defaultValue={worked}
            aria-label={t('这次已做（分钟）', 'Minutes worked')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                onWorked(Number((e.target as HTMLInputElement).value) || undefined);
              }
            }}
            onBlur={(e) =>
              Number(e.target.value || 0) !== (worked ?? 0) && onWorked(Number(e.target.value) || undefined)
            }
          />
          <span>{t('分钟', 'min')}</span>
        </label>
      )}
      {onDelete && (
        <button className="link-btn danger" onClick={onDelete}>
          {t('删除这次安排', 'Remove this arrangement')}
        </button>
      )}
    </div>
  );
}

/** Two short steps: which day, then when on that day. */
export function PlanPicker({
  doc,
  today,
  effortLeft,
  onPick,
}: {
  doc: Doc;
  today: Day;
  effortLeft?: number;
  onPick: (p: Pick<PlanEntry, 'day' | 'part' | 'start' | 'minutes'>) => void;
}) {
  const { t } = useT();
  const [day, setDay] = useState<Day | null>(null);
  if (!day) return <DayOptions today={today} title={t('哪天做', 'Which day')} onPick={setDay} />;
  return <WhenPicker doc={doc} day={day} today={today} effortLeft={effortLeft} onPick={(w) => onPick({ day, ...w })} />;
}

export function EffortPicker({ value, onPick }: { value?: number; onPick: (m: number | undefined) => void }) {
  const { t, lang } = useT();
  return (
    <div className="menu">
      <div className="menu-title">{t('用时', 'Effort')}</div>
      <div className="row4 pad">
        {[15, 30, 60, 90, 120, 180, 240, 360].map((m) => (
          <button key={m} className={`opt${value === m ? ' sel' : ''}`} onClick={() => onPick(m)}>
            {duration(m, lang)}
          </button>
        ))}
      </div>
      <label className="menu-item">
        <span>{t('其他（分钟）', 'Other (minutes)')}</span>
        <input
          type="number"
          min={1}
          max={6000}
          defaultValue={value}
          aria-label={t('用时（分钟）', 'Effort (minutes)')}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onPick(Number((e.target as HTMLInputElement).value) || undefined);
          }}
        />
      </label>
      {value !== undefined && (
        <button className="link-btn danger" onClick={() => onPick(undefined)}>
          {t('清除', 'Clear')}
        </button>
      )}
    </div>
  );
}

/** Choose an area, or create one by typing its name. */
export function AreaPicker({
  doc,
  value,
  onPick,
  onCreate,
}: {
  doc: Doc;
  value?: string;
  onPick: (id: string | undefined) => void;
  onCreate: (name: string) => void;
}) {
  const { t } = useT();
  const [name, setName] = useState('');
  const areas = Object.values(doc.areas)
    .filter((a) => !a.deleted)
    .sort((a, b) => a.order - b.order);
  return (
    <div className="menu">
      <div className="menu-title">{t('区域', 'Area')}</div>
      {areas.map((a) => (
        <button key={a.id} className={`menu-item${value === a.id ? ' on' : ''}`} onClick={() => onPick(a.id)}>
          {a.name}
        </button>
      ))}
      <div className="menu-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name.trim() && onCreate(name)}
          placeholder={t('新的区域', 'New area')}
          aria-label={t('新的区域', 'New area')}
        />
        <button className="opt" disabled={!name.trim()} onClick={() => onCreate(name)}>
          {t('添加', 'Add')}
        </button>
      </div>
      {value && (
        <button className="link-btn danger" onClick={() => onPick(undefined)}>
          {t('不放在区域里', 'No area')}
        </button>
      )}
    </div>
  );
}

/** Subtasks typed one after another under a task: Enter adds one and clears the box for the next. */
export function NewSubtask({ parentTitle, onAdd }: { parentTitle: string; onAdd: (text: string) => void }) {
  const { t } = useT();
  const [text, setText] = useState('');
  const add = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };
  return (
    <div className="menu">
      <div className="menu-title">
        {t('新建子任务', 'New subtask')} · {parentTitle}
      </div>
      <div className="menu-row">
        <input
          data-autofocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && add()}
          placeholder={t('比如“周五交初稿 2小时”', 'e.g. “draft due fri 2h”')}
          aria-label={t('子任务', 'Subtask')}
        />
        <button className="opt" disabled={!text.trim()} onClick={add}>
          {t('添加', 'Add')}
        </button>
      </div>
    </div>
  );
}

/** Point this task at another one. */
export function LinkPicker({
  doc,
  self,
  value,
  onPick,
}: {
  doc: Doc;
  self: string;
  value?: string;
  onPick: (id: string | undefined) => void;
}) {
  const { t } = useT();
  const [q, setQ] = useState('');
  const hits = liveTasks(doc)
    .filter(
      // Not itself or one of its own subtasks, which would make a loop.
      (x) => !x.done && !isUnder(doc, x.id, self) && x.title.toLowerCase().includes(q.trim().toLowerCase()),
    )
    .slice(0, 8);
  return (
    <div className="menu">
      <div className="menu-title">{t('上级任务', 'Parent task')}</div>
      <div className="menu-row">
        <input
          data-autofocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('搜索任务', 'Search tasks')}
          aria-label={t('搜索任务', 'Search tasks')}
        />
      </div>
      {hits.map((x) => (
        <button key={x.id} className={`menu-item${value === x.id ? ' on' : ''}`} onClick={() => onPick(x.id)}>
          {x.title}
        </button>
      ))}
      {value && (
        <button className="link-btn danger" onClick={() => onPick(undefined)}>
          {t('不放在任何任务下', 'No parent task')}
        </button>
      )}
    </div>
  );
}

const freqs: Frequency[] = ['daily', 'weekly', 'monthly', 'yearly'];

/**
 * The rule itself: frequency, every, from completion, weekdays or day of month, when to stop, and (under "More")
 * the start, the opening time and pause. Shared by a task's repeat and a step's own repeat.
 */
export function RuleForm({
  rule,
  today,
  set,
  allowCount,
  allowHourly,
  opensAt,
  paused,
}: {
  rule: RepeatRule;
  today: Day;
  set: (patch: Partial<RepeatRule>) => void;
  allowCount: boolean;
  allowHourly: boolean;
  opensAt: boolean;
  paused?: { value: boolean; onChange: (v: boolean) => void };
}) {
  const { t, lang } = useT();
  const ends = rule.until ? 'until' : rule.count && allowCount ? 'count' : 'never';
  const unit = {
    hourly: t('小时', 'hours'),
    daily: t('天', 'days'),
    weekly: t('周', 'weeks'),
    monthly: t('个月', 'months'),
    yearly: t('年', 'years'),
  }[rule.freq];
  return (
    <div className="form">
      <label>
        {t('频率', 'Frequency')}
        <select
          value={rule.freq}
          onChange={(e) => {
            const freq = e.target.value as Frequency;
            set({
              freq,
              ...(freq === 'weekly' && !rule.weekdays?.length ? { weekdays: [isoWeekday(rule.start)] } : {}),
            });
          }}
        >
          {(rule.fromDone && allowHourly ? (['hourly', ...freqs] as Frequency[]) : freqs).map((f) => (
            <option key={f} value={f}>
              {
                {
                  hourly: t('按小时', 'Hourly'),
                  daily: t('按天', 'Daily'),
                  weekly: t('按周', 'Weekly'),
                  monthly: t('按月', 'Monthly'),
                  yearly: t('按年', 'Yearly'),
                }[f]
              }
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('每隔', 'Every')}
        <span className="inline">
          <input
            type="number"
            min={1}
            max={999}
            value={rule.every}
            onChange={(e) => {
              const n = e.target.valueAsNumber;
              if (n >= 1 && n <= 999) set({ every: Math.round(n) });
            }}
          />
          {unit}
        </span>
      </label>
      <label className="check-row">
        <input
          type="checkbox"
          checked={rule.fromDone}
          onChange={(e) =>
            set({
              fromDone: e.target.checked,
              freq: !e.target.checked && rule.freq === 'hourly' ? 'daily' : rule.freq,
              // Counted from completion, weekdays and month days mean nothing: drop them rather than keep them hidden.
              ...(e.target.checked ? { weekdays: undefined, monthDay: undefined } : {}),
            })
          }
        />
        {t('从完成后计时', 'Count from completion')}
      </label>
      {!rule.fromDone && rule.freq === 'weekly' && (
        <div className="weekdays" role="group" aria-label={t('星期', 'Days')}>
          {[1, 2, 3, 4, 5, 6, 7].map((d) => {
            const on = (rule.weekdays ?? [isoWeekday(rule.start)]).includes(d);
            return (
              <button
                key={d}
                aria-pressed={on}
                onClick={() => {
                  const cur = rule.weekdays ?? [isoWeekday(rule.start)];
                  const next = on ? cur.filter((x) => x !== d) : [...cur, d].sort();
                  if (next.length) set({ weekdays: next });
                }}
              >
                {weekdayShort(d, lang)}
              </button>
            );
          })}
        </div>
      )}
      {!rule.fromDone && rule.freq === 'monthly' && (
        <label>
          {t('每月哪天', 'Day of month')}
          <select
            value={rule.monthDay ?? ''}
            onChange={(e) => set({ monthDay: e.target.value ? Number(e.target.value) : undefined })}
          >
            <option value="">{t('与开始同一天', 'Same as the start')}</option>
            <option value={-1}>{t('最后一天', 'Last day')}</option>
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        {t('何时停止', 'Ends')}
        <span className="inline">
          <select
            value={ends}
            onChange={(e) => {
              const m = e.target.value;
              set(
                m === 'until'
                  ? { until: rule.until ?? addDays(today, 30), count: undefined }
                  : m === 'count'
                    ? { until: undefined, count: rule.count ?? 10 }
                    : { until: undefined, count: undefined },
              );
            }}
          >
            <option value="never">{t('不设结束', 'Never')}</option>
            <option value="until">{t('到指定日期', 'On a date')}</option>
            {allowCount && <option value="count">{t('达到指定次数', 'After a number of times')}</option>}
          </select>
          {ends === 'until' && (
            <CommitInput
              type="date"
              aria-label={t('结束日期', 'End date')}
              value={rule.until}
              onCommit={(v) => v && set({ until: v })}
            />
          )}
          {ends === 'count' && (
            <input
              type="number"
              min={1}
              max={999}
              aria-label={t('总次数', 'Total times')}
              value={rule.count}
              onChange={(e) => {
                const n = e.target.valueAsNumber;
                if (n >= 1) set({ count: Math.round(n) });
              }}
            />
          )}
        </span>
      </label>
      <details className="more">
        <summary>{t('更多', 'More')}</summary>
        <label>
          {t('开始日期', 'Starts')}
          <CommitInput type="date" value={rule.start} onCommit={(v) => v && set({ start: v })} />
        </label>
        {opensAt && (
          <label>
            {t('刷新时刻', 'Opens at')}
            <CommitInput
              type="time"
              value={rule.time ?? '00:00'}
              onCommit={(v) => v && set({ time: v === '00:00' ? undefined : v })}
            />
          </label>
        )}
        {paused && (
          <label className="check-row">
            <input type="checkbox" checked={paused.value} onChange={(e) => paused.onChange(e.target.checked)} />
            {t('暂停', 'Paused')}
          </label>
        )}
      </details>
    </div>
  );
}

/** A task's repeat: none, reopen in place, or a new copy; then the rule. */
export function RepeatEditor({
  task,
  today,
  onChange,
}: {
  task: Task;
  today: Day;
  onChange: (r: Repeat | undefined) => void;
}) {
  const { t } = useT();
  const r = task.repeat;
  const fresh = (): RepeatRule =>
    r?.rule ?? { freq: 'daily', every: 1, fromDone: false, start: task.due ?? planOf(task)[0]?.day ?? today };
  return (
    <div className="repeat-editor">
      <div className="seg" role="radiogroup" aria-label={t('重复', 'Repeat')}>
        {(
          [
            ['none', t('不重复', 'None')],
            ['reopen', t('原地重开', 'Reopen')],
            ['copy', t('新建一份', 'New copy')],
          ] as const
        ).map(([k, n]) => (
          <button
            key={k}
            role="radio"
            aria-checked={(r?.mode ?? 'none') === k}
            onClick={() =>
              onChange(
                k === 'none'
                  ? undefined
                  : {
                      mode: k,
                      rule: k === 'copy' && fresh().freq === 'hourly' ? { ...fresh(), freq: 'daily' } : fresh(),
                    },
              )
            }
          >
            {n}
          </button>
        ))}
      </div>
      <p className="hint">
        {r?.mode === 'reopen'
          ? t(
              '同一个任务每轮重新打开，步骤清空，往期记入历史。',
              'The same task opens again each round; steps clear; past rounds are kept.',
            )
          : r?.mode === 'copy'
            ? t('完成后这一个归档，并新建下一次。', 'Completing it files this one and creates the next.')
            : ''}
      </p>
      {r && (
        <RuleForm
          rule={r.rule}
          today={today}
          set={(patch) => onChange({ ...r, rule: { ...r.rule, ...patch } })}
          allowCount={r.mode === 'copy'}
          allowHourly={r.mode === 'reopen'}
          opensAt={r.mode === 'reopen'}
          paused={
            r.mode === 'reopen'
              ? { value: !!r.paused, onChange: (v) => onChange({ ...r, paused: v || undefined }) }
              : undefined
          }
        />
      )}
      {r?.mode === 'copy' && task.due && (
        <div className="form">
          <label>
            {t('提前出现', 'Shows up')}
            <span className="inline">
              {t('截止前', '')}
              <input
                type="number"
                min={0}
                max={365}
                value={r.lead ?? ''}
                placeholder="0"
                aria-label={t('截止前几天出现', 'Days before its deadline')}
                onChange={(e) => {
                  const n = Math.round(Number(e.target.value));
                  onChange({ ...r, lead: n >= 1 && n <= 365 ? n : undefined });
                }}
              />
              {t('天', 'days before its deadline')}
            </span>
          </label>
        </div>
      )}
    </div>
  );
}

/**
 * A step's repeat. In a task that reopens, a step can follow the task's rounds; any step can repeat on its own rule
 * (it clears itself when its round comes) or not repeat at all.
 */
export function StepRepeatEditor({
  task,
  step,
  today,
  onChange,
}: {
  task: Task;
  step: Step;
  today: Day;
  onChange: (r: Step['repeat']) => void;
}) {
  const { t } = useT();
  const reopen = task.repeat?.mode === 'reopen';
  const own = typeof step.repeat === 'object' ? step.repeat : undefined;
  const mode = own ? 'own' : step.repeat === 'none' || !reopen ? 'none' : 'follow';
  const options = [
    ...(reopen ? ([['follow', t('跟随任务', 'Follow the task')]] as const) : []),
    ['none', t('不重复', 'Does not repeat')] as const,
    ['own', t('单独重复', 'Its own rule')] as const,
  ];
  return (
    <div className="repeat-editor step-repeat">
      <div className="menu-title">{step.text}</div>
      <div className="seg" role="radiogroup" aria-label={t('步骤重复', 'Step repeat')}>
        {options.map(([k, n]) => (
          <button
            key={k}
            role="radio"
            aria-checked={mode === k}
            onClick={() =>
              onChange(
                k === 'follow'
                  ? undefined
                  : k === 'none'
                    ? reopen
                      ? 'none'
                      : undefined
                    : (own ?? { freq: 'daily', every: 1, fromDone: false, start: today }),
              )
            }
          >
            {n}
          </button>
        ))}
      </div>
      {own && (
        <RuleForm
          rule={own}
          today={today}
          set={(patch) => onChange({ ...own, ...patch })}
          allowCount={false}
          allowHourly
          opensAt
        />
      )}
    </div>
  );
}

export const todayOf = (now: Date) => dayOf(now);
