import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { STOPS_BY_PARAMETER } from '@core/constants/exposure-stops';
import { TranslationKey } from '@core/i18n/translations';
import { ExposureAnalysis, ExposureParameter, ExposureStop } from '@core/models/exposure.model';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { closestStopIndex } from '@core/utils/settings.utils';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { StopControlComponent } from '../stop-control/stop-control.component';

interface ControlDefinition {
  readonly labelKey: TranslationKey;
  readonly icon: IconName;
  readonly tradeoffKey: TranslationKey;
  readonly effectKey: TranslationKey;
}

interface ControlView extends ControlDefinition {
  readonly parameter: ExposureParameter;
  readonly label: string;
  readonly stops: readonly ExposureStop[];
  readonly index: number;
  readonly valueLabel: string;
  readonly tradeoff: string;
  readonly effectLabel: string;
  readonly effectValue: string;
  readonly effectPercent: number;
  readonly canDecrease: boolean;
  readonly canIncrease: boolean;
  readonly locked: boolean;
  readonly lockedLabel: string;
  readonly lockLabel: string;
  readonly stepDownLabel: string;
  readonly stepUpLabel: string;
}

const CONTROL_DEFINITIONS: Record<ExposureParameter, ControlDefinition> = {
  iso: {
    labelKey: 'parameter.iso',
    icon: 'gauge',
    tradeoffKey: 'control.tradeoff.iso',
    effectKey: 'control.effect.noise',
  },
  aperture: {
    labelKey: 'parameter.aperture',
    icon: 'aperture',
    tradeoffKey: 'control.tradeoff.aperture',
    effectKey: 'control.effect.backgroundBlur',
  },
  shutter: {
    labelKey: 'parameter.shutter',
    icon: 'clock',
    tradeoffKey: 'control.tradeoff.shutter',
    effectKey: 'control.effect.motionBlur',
  },
};

@Component({
  selector: 'app-control-deck',
  imports: [TranslatePipe, IconComponent, StopControlComponent],
  templateUrl: './control-deck.component.html',
  styleUrl: './control-deck.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlDeckComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly controls = computed<readonly ControlView[]>(() => {
    const settings = this.store.settings();
    const analysis = this.store.analysis();

    return (Object.keys(CONTROL_DEFINITIONS) as ExposureParameter[]).map((parameter) => {
      const definition = CONTROL_DEFINITIONS[parameter];
      const stops = STOPS_BY_PARAMETER[parameter];
      const index = closestStopIndex(stops, settings[parameter]);
      const label = this.i18n.translate(definition.labelKey);
      const locked = this.store.lockedParameter() === parameter;
      const lockTarget = parameter === 'iso' ? label : label.toLocaleLowerCase();

      return {
        ...definition,
        parameter,
        label,
        stops,
        index,
        valueLabel: stops[index].label,
        tradeoff: this.i18n.translate(definition.tradeoffKey),
        effectLabel: this.i18n.translate(definition.effectKey),
        effectValue: this.effectValue(parameter, analysis),
        effectPercent: this.effectPercent(parameter, analysis),
        canDecrease: index > 0,
        canIncrease: index < stops.length - 1,
        locked,
        lockedLabel: this.i18n.translate('control.locked'),
        lockLabel: `${this.i18n.translate(locked ? 'control.unlock' : 'control.lock')} ${lockTarget}`,
        stepDownLabel: `${label} — ${this.i18n.translate('control.stepDown')}`,
        stepUpLabel: `${label} — ${this.i18n.translate('control.stepUp')}`,
      };
    });
  });

  protected onValue(parameter: ExposureParameter, value: number): void {
    this.store.setParameter(parameter, value);
  }

  protected onStep(parameter: ExposureParameter, direction: -1 | 1): void {
    this.store.nudge(parameter, direction);
  }

  protected onToggleLock(parameter: ExposureParameter): void {
    this.store.toggleLock(parameter);
  }

  protected reset(): void {
    this.store.reset();
  }

  private effectValue(parameter: ExposureParameter, analysis: ExposureAnalysis): string {
    switch (parameter) {
      case 'iso':
        return `${Math.round(analysis.noise * 100)}%`;
      case 'aperture':
        return `${Math.round(analysis.backgroundBlurPx)} px`;
      case 'shutter':
        return `${Math.round(analysis.motionBlurPx)} px`;
    }
  }

  private effectPercent(parameter: ExposureParameter, analysis: ExposureAnalysis): number {
    switch (parameter) {
      case 'iso':
        return analysis.noise;
      case 'aperture':
        return analysis.backgroundBlurPx / 40;
      case 'shutter':
        return analysis.motionBlurPx / 48;
    }
  }
}
