import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PRESETS } from '@core/constants/presets';
import { TranslationKey } from '@core/i18n/translations';
import { Preset } from '@core/models/preset.model';
import { PresetId } from '@core/models/scene.model';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { formatAperture, formatShutter } from '@core/utils/format.utils';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

interface PresetView {
  readonly preset: Preset;
  readonly name: string;
  readonly description: string;
  readonly settings: string;
}

@Component({
  selector: 'app-preset-picker',
  imports: [TranslatePipe],
  templateUrl: './preset-picker.component.html',
  styleUrl: './preset-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PresetPickerComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly selectedId = this.store.presetId;
  protected readonly isCustom = computed(() => this.store.activePreset() === null);

  protected readonly presets = computed<readonly PresetView[]>(() =>
    PRESETS.map((preset) => ({
      preset,
      name: this.i18n.translate(preset.nameKey),
      description: this.i18n.translate(preset.descriptionKey),
      settings: `${formatAperture(preset.settings.aperture)} · ${formatShutter(
        preset.settings.shutter,
      )} · ISO ${preset.settings.iso}`,
    })),
  );

  protected readonly descriptionKey = computed<TranslationKey>(() =>
    this.isCustom() ? 'presets.customDescription' : this.store.preset().descriptionKey,
  );

  protected select(presetId: PresetId): void {
    this.store.applyPreset(presetId);
  }
}
