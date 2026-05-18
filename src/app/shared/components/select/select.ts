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

export interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  imports: [NgClass],
  templateUrl: './select.html',
})
export class SelectComponent {
  options = input<SelectOption[]>([]);
  placeholder = input<string>('Select...');
  value = input<string>('');
  error = input<boolean>(false);
  changed = output<string>();

  protected open = signal(false);
  protected dropdownTop = signal(0);
  protected dropdownLeft = signal(0);
  protected dropdownWidth = signal(0);

  protected selectedLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label ?? '',
  );

  constructor(private el: ElementRef) {}

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target as Node)) this.open.set(false);
  }

  protected toggle(): void {
    if (!this.open()) {
      const rect = (this.el.nativeElement as HTMLElement).getBoundingClientRect();
      this.dropdownTop.set(rect.bottom + 4);
      this.dropdownLeft.set(rect.left);
      this.dropdownWidth.set(rect.width);
    }
    this.open.update((v) => !v);
  }

  protected select(value: string): void {
    this.changed.emit(value);
    this.open.set(false);
  }
}
