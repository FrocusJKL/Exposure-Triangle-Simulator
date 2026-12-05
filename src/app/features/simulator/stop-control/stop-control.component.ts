import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ExposureParameter, ExposureStop } from '@core/models/exposure.model';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

/**
 * One camera control: a native stop slider plus explicit step buttons.
 *
 * The component is fully presentational. It receives translated copy and the
 * current stop index, and emits the canonical photographic value or a request
 * to move one stop. Physics and state live in `ExposureStore`.
 */
@Component({
  selector: 'app-stop-control',
  imports: [IconComponent],
  templateUrl: './stop-control.component.html',
  styleUrl: './stop-control.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StopControlComponent {
  readonly parameter = input.required<ExposureParameter>();
  readonly label = input.required<string>();
  readonly icon = input.required<IconName>();
  readonly stops = input.required<readonly ExposureStop[]>();
  readonly index = input.required<number>();
  readonly valueLabel = input.required<string>();
  readonly tradeoff = input.required<string>();
  readonly effectLabel = input.required<string>();
  readonly effectValue = input.required<string>();
  readonly effectPercent = input.required<number>();
  readonly canDecrease = input(false);
  readonly canIncrease = input(false);
  readonly locked = input(false);
  readonly lockedLabel = input.required<string>();
  readonly lockLabel = input.required<string>();
  readonly stepDownLabel = input.required<string>();
  readonly stepUpLabel = input.required<string>();

  readonly valueChange = output<number>();
  readonly step = output<-1 | 1>();
  readonly lockToggle = output<void>();

  protected readonly controlId = computed(() => `control-${this.parameter()}`);
  protected readonly minLabel = computed(() => this.stops()[0]?.label ?? '');
  protected readonly maxLabel = computed(() => this.stops()[this.stops().length - 1]?.label ?? '');
  protected readonly progress = computed(() => {
    const count = this.stops().length;
    return count > 1 ? (this.index() / (count - 1)) * 100 : 0;
  });
  protected readonly effectWidth = computed(
    () => `${Math.round(Math.min(1, Math.max(0, this.effectPercent())) * 100)}%`,
  );

  protected onInput(event: Event): void {
    if (this.locked()) {
      return;
    }

    const slider = event.target as HTMLInputElement;
    const stop = this.stops()[Number(slider.value)];
    if (stop) {
      this.valueChange.emit(stop.value);
    }
  }

  protected onStep(direction: -1 | 1): void {
    if (this.locked()) {
      return;
    }

    this.step.emit(direction);
  }

  protected onToggleLock(): void {
    this.lockToggle.emit();
  }
}
