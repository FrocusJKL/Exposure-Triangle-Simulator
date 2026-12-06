import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n.service';
import { ControlDeckComponent } from '@modules/exposure-triangle/features/control-deck/control-deck.component';
import { ExifPanelComponent } from '@modules/exposure-triangle/features/exif-panel/exif-panel.component';
import { ExposureMeterComponent } from '@modules/exposure-triangle/features/exposure-meter/exposure-meter.component';
import { HistogramPanelComponent } from '@modules/exposure-triangle/features/histogram-panel/histogram-panel.component';
import { PresetPickerComponent } from '@modules/exposure-triangle/features/preset-picker/preset-picker.component';
import { SceneViewportComponent } from '@modules/exposure-triangle/features/scene-viewport/scene-viewport.component';
import { TeachingHintComponent } from '@modules/exposure-triangle/features/teaching-hint/teaching-hint.component';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  selector: 'app-simulator-page',
  imports: [
    TranslatePipe,
    SceneViewportComponent,
    ExposureMeterComponent,
    ControlDeckComponent,
    TeachingHintComponent,
    PresetPickerComponent,
    HistogramPanelComponent,
    ExifPanelComponent,
  ],
  templateUrl: './simulator.page.html',
  styleUrl: './simulator.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimulatorPage {
  protected readonly i18n = inject(I18nService);
}
