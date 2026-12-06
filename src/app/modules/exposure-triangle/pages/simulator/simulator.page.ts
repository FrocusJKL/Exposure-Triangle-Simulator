import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n.service';
import { ControlDeckComponent } from '@features/simulator/control-deck/control-deck.component';
import { ExifPanelComponent } from '@features/simulator/exif-panel/exif-panel.component';
import { ExposureMeterComponent } from '@features/simulator/exposure-meter/exposure-meter.component';
import { HistogramPanelComponent } from '@features/simulator/histogram-panel/histogram-panel.component';
import { PresetPickerComponent } from '@features/simulator/preset-picker/preset-picker.component';
import { SceneViewportComponent } from '@features/simulator/scene-viewport/scene-viewport.component';
import { TeachingHintComponent } from '@features/simulator/teaching-hint/teaching-hint.component';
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
