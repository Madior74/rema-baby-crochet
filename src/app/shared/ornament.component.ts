import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Petit séparateur « fil & cœur » de l'identité visuelle. */
@Component({
  selector: 'app-ornament',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="ornament" viewBox="0 0 480 44" fill="none" aria-hidden="true">
      <path
        d="M14 22c70 0 92-12 140 0 34 8 52 10 66 2"
        stroke="var(--ocre)"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <path
        d="M466 22c-70 0-92-12-140 0-34 8-52 10-66 2"
        stroke="var(--ocre)"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <path
        d="M240 30c-6-7-14-8.5-14-15 0-4.6 3.6-7.5 7.6-7.5 2.8 0 5.2 1.6 6.4 3.8 1.2-2.2 3.6-3.8 6.4-3.8 4 0 7.6 2.9 7.6 7.5 0 6.5-8 8-14 15z"
        fill="var(--ocre)"
      />
      <circle cx="196" cy="22" r="2.2" fill="var(--ocre)" />
      <circle cx="284" cy="22" r="2.2" fill="var(--ocre)" />
    </svg>
  `,
  styles: `
    .ornament {
      display: block;
      width: min(320px, 70%);
      margin: 10px auto 0;
    }
  `,
})
export class OrnamentComponent {}
