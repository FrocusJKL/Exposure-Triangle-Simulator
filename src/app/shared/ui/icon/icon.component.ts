import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'aperture'
  | 'sun'
  | 'moon'
  | 'arrow-right'
  | 'camera'
  | 'focus'
  | 'clock'
  | 'sparkle'
  | 'gauge'
  | 'histogram'
  | 'layers'
  | 'reset'
  | 'lock'
  | 'check'
  | 'alert'
  | 'droplet'
  | 'thermometer'
  | 'frame'
  | 'crop'
  | 'sliders';

/**
 * Inline SVG icon set. Keeping icons as code avoids an icon font, a network
 * request and an extra dependency while staying crisp at any density.
 */
@Component({
  selector: 'app-icon',
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('aperture') {
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M14.31 8l5.74 9.94"></path>
          <path d="M9.69 8h11.48"></path>
          <path d="M7.38 12l5.74-9.94"></path>
          <path d="M9.69 16L3.95 6.06"></path>
          <path d="M14.31 16H2.83"></path>
          <path d="M16.62 12l-5.74 9.94"></path>
        }
        @case ('sun') {
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="M4.93 4.93l1.42 1.42"></path>
          <path d="M17.66 17.66l1.41 1.41"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
          <path d="M6.34 17.66l-1.41 1.41"></path>
          <path d="M19.07 4.93l-1.41 1.41"></path>
        }
        @case ('moon') {
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path>
        }
        @case ('arrow-right') {
          <path d="M5 12h14"></path>
          <path d="M13 6l6 6-6 6"></path>
        }
        @case ('camera') {
          <path d="M4 7h3l2-2h6l2 2h3v12H4z"></path>
          <circle cx="12" cy="13" r="3.5"></circle>
        }
        @case ('focus') {
          <path d="M4 8V6a2 2 0 0 1 2-2h2"></path>
          <path d="M16 4h2a2 2 0 0 1 2 2v2"></path>
          <path d="M20 16v2a2 2 0 0 1-2 2h-2"></path>
          <path d="M8 20H6a2 2 0 0 1-2-2v-2"></path>
          <circle cx="12" cy="12" r="3"></circle>
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v5l3 2"></path>
        }
        @case ('sparkle') {
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"></path>
        }
        @case ('gauge') {
          <path d="M4.5 16a8 8 0 1 1 15 0"></path>
          <path d="M12 16l4-5"></path>
          <circle cx="12" cy="16" r="1.2"></circle>
        }
        @case ('histogram') {
          <path d="M4 20V11"></path>
          <path d="M9 20V5"></path>
          <path d="M14 20v-6"></path>
          <path d="M19 20V8"></path>
        }
        @case ('layers') {
          <path d="m12 3 9 5-9 5-9-5 9-5Z"></path>
          <path d="m3 12 9 5 9-5"></path>
          <path d="m3 16 9 5 9-5"></path>
        }
        @case ('reset') {
          <path d="M3 12a9 9 0 1 0 3-6.7"></path>
          <path d="M3 4v5h5"></path>
        }
        @case ('lock') {
          <rect x="4.5" y="10" width="15" height="10" rx="2"></rect>
          <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
        }
        @case ('check') {
          <path d="M20 6 9 17l-5-5"></path>
        }
        @case ('alert') {
          <path d="M12 3 2.5 20h19L12 3Z"></path>
          <path d="M12 9v5"></path>
          <path d="M12 17.5h.01"></path>
        }
        @case ('droplet') {
          <path d="M12 3.5c3.2 3.4 5.5 6.2 5.5 9a5.5 5.5 0 1 1-11 0c0-2.8 2.3-5.6 5.5-9Z"></path>
          <path d="M9.5 13.2a2.7 2.7 0 0 0 2.7 2.7"></path>
        }
        @case ('thermometer') {
          <path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z"></path>
          <path d="M12 9v5.5"></path>
          <path d="M17 7h3"></path>
          <path d="M17 11h3"></path>
        }
        @case ('frame') {
          <path d="M8 3H5a2 2 0 0 0-2 2v3"></path>
          <path d="M16 3h3a2 2 0 0 1 2 2v3"></path>
          <path d="M21 16v3a2 2 0 0 1-2 2h-3"></path>
          <path d="M8 21H5a2 2 0 0 1-2-2v-3"></path>
          <path d="m7 17 10-10"></path>
        }
        @case ('crop') {
          <path d="M6 2v14a2 2 0 0 0 2 2h14"></path>
          <path d="M2 6h14a2 2 0 0 1 2 2v14"></path>
        }
        @case ('sliders') {
          <path d="M4 6h9"></path>
          <path d="M17 6h3"></path>
          <path d="M4 12h3"></path>
          <path d="M11 12h9"></path>
          <path d="M4 18h11"></path>
          <path d="M19 18h1"></path>
          <circle cx="15" cy="6" r="2"></circle>
          <circle cx="9" cy="12" r="2"></circle>
          <circle cx="17" cy="18" r="2"></circle>
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }

    svg {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(20);
}
