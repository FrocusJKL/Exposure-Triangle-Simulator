import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { formatStops } from '@core/utils/ev.utils';
import { formatFocalLength } from '@core/utils/format.utils';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';

interface ExifRow {
  readonly key: string;
  readonly label: string;
  readonly value: string;
}

@Component({
  selector: 'app-exif-panel',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './exif-panel.component.html',
  styleUrl: './exif-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExifPanelComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly rows = computed<readonly ExifRow[]>(() => {
    const exif = this.store.exif();

    return [
      {
        key: 'focal',
        label: this.i18n.translate('exif.focalLength'),
        value: formatFocalLength(exif.focalLengthMm),
      },
      {
        key: 'aperture',
        label: this.i18n.translate('exif.aperture'),
        value: exif.apertureLabel,
      },
      {
        key: 'shutter',
        label: this.i18n.translate('exif.shutter'),
        value: exif.shutterLabel,
      },
      {
        key: 'iso',
        label: this.i18n.translate('exif.iso'),
        value: exif.iso.toString(),
      },
      {
        key: 'bias',
        label: this.i18n.translate('exif.bias'),
        value: `${formatStops(exif.exposureCompensation)} EV`,
      },
      {
        key: 'scene',
        label: this.i18n.translate('exif.scene'),
        value: this.i18n.translate(this.store.preset().nameKey),
      },
    ];
  });
}
