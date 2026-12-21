import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Timeline « Un Vestiaire Qui Grandit Avec Eux ». */
@Component({
  selector: 'app-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="timeline">
      <svg class="thread" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 30 C 60 6, 120 54, 190 30 S 320 6, 390 30 S 520 54, 590 30 S 720 6, 790 30 S 940 54, 1000 30"
          stroke="var(--ocre)"
          stroke-width="2.4"
          fill="none"
          stroke-linecap="round"
        />
      </svg>
      @for (step of steps; track step.age; let i = $index) {
        <li class="step">
          <span class="dot" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle
                cx="20"
                cy="20"
                r="13"
                fill="var(--ocre-soft)"
                stroke="var(--mustard)"
                stroke-width="2"
              />
              <path
                d="M10 16c6-4 14-4 20 0M9 21c7-4 15-4 22 0M11 26c6-3 12-3 18 0"
                stroke="var(--mustard)"
                stroke-width="1.6"
                stroke-linecap="round"
              />
              <path
                d="M31 10c4-3 7-2 8 1"
                stroke="var(--mustard)"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </span>
          <h3 class="step-age">{{ step.age }}</h3>
          <p class="step-theme">{{ step.theme }}</p>
          <p class="step-detail">({{ step.detail }})</p>
        </li>
      }
    </ol>
  `,
  styles: `
    .timeline {
      list-style: none;
      margin: 0;
      padding: 1.4rem 0 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1rem;
      position: relative;
    }
    .thread {
      position: absolute;
      top: 1.55rem;
      left: 6%;
      width: 88%;
      height: 44px;
    }
    .step {
      text-align: center;
      position: relative;
    }
    .dot {
      display: inline-flex;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--offwhite);
      border: 2px solid var(--ocre);
      box-shadow: var(--shadow-soft);
      align-items: center;
      justify-content: center;
      position: relative;
      z-index: 1;
    }
    .dot svg {
      width: 78%;
    }
    .step-age {
      font-size: 1.06rem;
      margin: 0.9rem 0 0.15rem;
    }
    .step-theme {
      font-family: var(--font-quote);
      font-style: italic;
      font-size: 1.05rem;
      margin: 0;
      color: var(--mustard-dark);
    }
    .step-detail {
      font-size: 0.83rem;
      margin: 0.2rem 0 0;
      color: var(--brown);
      opacity: 0.85;
    }

    @media (max-width: 820px) {
      .timeline {
        grid-template-columns: 1fr;
        gap: 1.6rem;
        padding-left: 0.4rem;
      }
      .thread {
        display: none;
      }
      .step {
        display: grid;
        grid-template-columns: 56px 1fr;
        column-gap: 1rem;
        text-align: left;
        align-items: start;
        row-gap: 0.1rem;
      }
      .dot {
        grid-row: span 4;
      }
      .step-age {
        margin-top: 0.55rem;
      }
      .step::before {
        content: '';
        position: absolute;
        left: 27px;
        top: 60px;
        bottom: -1.7rem;
        width: 2px;
        background: var(--ocre-soft);
      }
      .step:last-child::before {
        display: none;
      }
    }
  `,
})
export class TimelineComponent {
  steps = [
    { age: '0 — 3 mois', theme: 'L’Accueil', detail: 'Fleurs et douceur' },
    { age: '4 — 6 mois', theme: 'L’Éveil', detail: 'Accessoires assortis' },
    { age: '7 — 10 mois', theme: 'Les Premiers Mouvements', detail: 'Rayures et broderies' },
    { age: '1 — 2 ans', theme: 'L’Exploration', detail: 'Robes légères ajourées' },
    { age: '3 — 5 ans', theme: 'L’Affirmation', detail: 'Coupes structurées et jupes amples' },
  ];
}
