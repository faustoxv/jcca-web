import {
  Component,
  computed,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
} from '@angular/core';
import { NgClass } from '@angular/common';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export interface DateRange {
  from: string;
  to: string;
}

@Component({
  selector: 'app-date-range-picker',
  imports: [NgClass],
  templateUrl: './date-range-picker.html',
})
export class DateRangePickerComponent {
  dateFrom = input<string>('');
  dateTo = input<string>('');
  placeholder = input<string>('Select Date Range');
  variant = input<'default' | 'compact'>('default');
  rangeChange = output<DateRange>();

  protected open = signal(false);
  protected viewMonth = signal(new Date().getMonth());
  protected viewYear = signal(new Date().getFullYear());
  protected hoverDate = signal<Date | null>(null);
  protected pendingFrom = signal<Date | null>(null);

  protected readonly DAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  constructor(private el: ElementRef) {}

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target as Node)) {
      this.open.set(false);
      this.pendingFrom.set(null);
    }
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected get label(): string {
    const f = this.dateFrom(),
      t = this.dateTo();
    if (!f) return this.placeholder();
    return t ? `${fmt(f)} – ${fmt(t)}` : fmt(f);
  }

  protected leftLabel = computed(() => `${MONTHS[this.viewMonth()]} ${this.viewYear()}`);
  protected rightLabel = computed(() => {
    const n = ahead(this.viewMonth(), this.viewYear());
    return `${MONTHS[n.m]} ${n.y}`;
  });
  protected leftWeeks = computed(() => weeks(this.viewYear(), this.viewMonth()));
  protected rightWeeks = computed(() => {
    const n = ahead(this.viewMonth(), this.viewYear());
    return weeks(n.y, n.m);
  });

  protected prev(): void {
    const p = behind(this.viewMonth(), this.viewYear());
    this.viewMonth.set(p.m);
    this.viewYear.set(p.y);
  }
  protected next(): void {
    const n = ahead(this.viewMonth(), this.viewYear());
    this.viewMonth.set(n.m);
    this.viewYear.set(n.y);
  }

  protected click(date: Date): void {
    const p = this.pendingFrom();
    if (!p) {
      this.pendingFrom.set(date);
      this.rangeChange.emit({ from: iso(date), to: '' });
    } else {
      const [s, e] = date < p ? [date, p] : [p, date];
      this.pendingFrom.set(null);
      this.hoverDate.set(null);
      this.rangeChange.emit({ from: iso(s), to: iso(e) });
      this.open.set(false);
    }
  }

  protected hover(date: Date): void {
    this.hoverDate.set(date);
  }
  protected leave(): void {
    this.hoverDate.set(null);
  }

  protected state(date: Date) {
    const p = this.pendingFrom();
    let s: Date | null, e: Date | null;

    if (p) {
      s = p;
      const h = this.hoverDate();
      e = h && !sameDay(h, p) ? (h > p ? h : null) : null;
      if (h && h < p) {
        s = h;
        e = p;
      }
    } else {
      s = this.dateFrom() ? parse(this.dateFrom()) : null;
      e = this.dateTo() ? parse(this.dateTo()) : null;
    }

    return {
      isStart: !!s && sameDay(date, s),
      isEnd: !!e && sameDay(date, e),
      inRange: !!s && !!e && date > s && date < e,
      isToday: sameDay(date, new Date()),
      hasRange: !!s && !!e,
    };
  }

  protected reset(): void {
    this.pendingFrom.set(null);
    this.rangeChange.emit({ from: '', to: '' });
    this.open.set(false);
  }
}

function weeks(y: number, m: number): (Date | null)[][] {
  const offset = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(y, m, d));
  while (cells.length % 7) cells.push(null);
  const rows: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  return rows;
}

function ahead(m: number, y: number) {
  return m === 11 ? { m: 0, y: y + 1 } : { m: m + 1, y };
}
function behind(m: number, y: number) {
  return m === 0 ? { m: 11, y: y - 1 } : { m: m - 1, y };
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function parse(s: string) {
  return new Date(s + 'T00:00:00');
}
function iso(d: Date) {
  return d.toISOString().split('T')[0];
}
function fmt(s: string) {
  return parse(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
