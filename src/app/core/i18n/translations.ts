import { Locale } from '../models/preferences.model';

/**
 * Single source of truth for UI copy.
 *
 * `EN` is the canonical dictionary: its keys define `TranslationKey`, and `ES`
 * is typed against it, so a missing Spanish string is a compile-time error.
 */
export const EN = {
  'app.name': 'Photography Studio',
  'app.tagline': 'Interactive photography lab',

  'nav.label': 'Primary navigation',
  'nav.studio': 'Studio',
  'nav.exposure': 'Exposure Triangle',
  'nav.learn': 'Learning lab',
  'nav.guide': 'Guide',

  'actions.skipToContent': 'Skip to content',
  'actions.switchToDark': 'Switch to dark theme',
  'actions.switchToLight': 'Switch to light theme',
  'actions.language': 'Interface language',

  'footer.builtWith': 'Built with Angular 20, signals and lazy-loaded modules.',
  'footer.tagline': 'A growing studio for learning photography.',
  'footer.rights': 'All rights reserved.',

  'home.eyebrow': 'Photography Studio',
  'home.title': 'Learn photography by changing the frame.',
  'home.subtitle':
    'A growing studio of focused, interactive tools. Start with the exposure triangle, then explore depth, colour, lenses and sensors as each module opens.',
  'home.cta.exposure': 'Open Exposure Triangle',
  'home.cta.guide': 'Read the field guide',
  'home.fact.physics': 'Physics-based models',
  'home.fact.bilingual': 'English and Spanish',
  'home.fact.offline': 'Offline-ready PWA',
  'home.preview.balanced': 'Balanced',
  'home.modules.title': 'Modules',
  'home.modules.subtitle':
    'One shell, one design system and one shared photography core. Each tool owns its domain and loads only when you open it.',
  'home.modules.available': 'Available now',
  'home.modules.planned': 'On the roadmap',
  'home.module.launch': 'Launch module',
  'home.architecture.title': 'Built to grow without becoming a monolith.',
  'home.architecture.body':
    'Every module is a lazy-loaded route with its own pages and features. The studio shell, theme, i18n and shared UI stay in one place, so a new photographic tool inherits the product instead of rebuilding it.',
  'home.architecture.shell': 'Shared shell and design system',
  'home.architecture.domains': 'Isolated module domains',
  'home.architecture.routes': 'Lazy-loaded module routes',

  'module.status.available': 'Available',
  'module.status.planned': 'Planned',
  'module.category.exposure': 'Exposure',
  'module.category.optics': 'Optics',
  'module.category.color': 'Color',
  'module.category.analysis': 'Analysis',
  'module.category.sensor': 'Sensor',
  'module.category.practice': 'Practice',

  'module.exposure-triangle.name': 'Exposure Triangle',
  'module.exposure-triangle.summary':
    'Balance aperture, shutter speed and ISO and see how each stop changes light, depth and motion.',
  'module.depth-of-field.name': 'Depth of Field Calculator',
  'module.depth-of-field.summary':
    'Predict what stays sharp from focus distance, aperture and focal length.',
  'module.white-balance.name': 'White Balance Simulator',
  'module.white-balance.summary':
    'Shift the colour of light and learn how the camera neutralises a scene.',
  'module.histogram-explorer.name': 'Histogram Explorer',
  'module.histogram-explorer.summary':
    'Read tonal distribution, clipping and contrast like a photographer.',
  'module.focal-length.name': 'Focal Length Visualizer',
  'module.focal-length.summary':
    'Compare how 24 mm and 85 mm change framing, compression and working distance.',
  'module.lens-comparison.name': 'Lens Comparison',
  'module.lens-comparison.summary':
    'Put two lenses side by side: field of view, maximum aperture and rendering.',
  'module.sensor-size.name': 'Sensor Size Comparison',
  'module.sensor-size.summary':
    'See how full frame, APS-C and medium format change light, depth and perspective.',
  'module.color-temperature.name': 'Color Temperature Simulator',
  'module.color-temperature.summary': 'Explore kelvin, tint and mixed lighting before you shoot.',
  'module.perspective.name': 'Perspective Simulator',
  'module.perspective.summary':
    'Move the camera and watch foreground, background and compression respond.',
  'module.crop-factor.name': 'Crop Factor Calculator',
  'module.crop-factor.summary': 'Convert focal length and aperture between sensor formats.',
  'module.camera-settings.name': 'Camera Settings Playground',
  'module.camera-settings.summary': 'Practise full camera setups against real shooting scenarios.',

  'simulator.eyebrow': 'Exposure Triangle · Module 01',
  'simulator.title': 'See what every stop actually does.',
  'simulator.subtitle':
    'Adjust aperture, shutter speed and ISO, then watch light, depth and motion respond in real time.',
  'scene.label': 'Scene',
  'scene.badge': 'Simulated',
  'scene.alt.street':
    'Illustrated street scene with a pedestrian, cars and city lights that reacts to exposure, depth of field, motion and ISO noise.',
  'scene.alt.landscape':
    'Illustrated lakeside landscape with mountains, a tree, a pier and foreground flowers that reacts to exposure, depth of field and ISO noise.',
  'scene.alt.interior':
    'Illustrated interior with a seated person, a window and furniture that reacts to exposure, depth of field and ISO noise.',
  'scene.alt.stage':
    'Illustrated concert stage with a performer, spotlights and a crowd that reacts to exposure, motion and ISO noise.',
  'scene.zoom.group': 'Scene zoom',
  'scene.zoom.in': 'Zoom in',
  'scene.zoom.out': 'Zoom out',
  'scene.zoom.reset': 'Reset zoom',
  'scene.zoom.hint':
    'Buttons, Ctrl + scroll or trackpad pinch to zoom. Drag or use arrow keys to pan.',
  'meter.title': 'Exposure meter',
  'meter.subtitle': 'Scene light measured against your settings.',
  'meter.scene': 'Scene EV',
  'meter.settings': 'Your EV',
  'meter.error': 'Difference',
  'meter.beyond': 'Beyond the ±3 EV meter range',

  'control.eyebrow': 'Camera controls',
  'control.title': 'Exposure controls',
  'control.subtitle':
    'One full stop per step. Lock a parameter to hold it while the other two trade light for a look.',
  'control.reset': 'Reset',
  'control.lock': 'Lock',
  'control.unlock': 'Unlock',
  'control.locked': 'Locked',
  'control.stepDown': 'previous stop',
  'control.stepUp': 'next stop',
  'control.tradeoff.iso': 'Clean ↔ Grainy',
  'control.tradeoff.aperture': 'Shallow ↔ Deep',
  'control.tradeoff.shutter': 'Freeze ↔ Motion',
  'control.effect.noise': 'Noise',
  'control.effect.backgroundBlur': 'Background blur',
  'control.effect.motionBlur': 'Motion blur',

  'presets.title': 'Scene presets',
  'presets.custom': 'Custom',
  'presets.customDescription': 'Your settings no longer match the preset.',

  'histogram.title': 'Histogram',
  'histogram.subtitle': 'Tonal distribution of the simulated frame.',
  'histogram.shadows': 'Shadows',
  'histogram.highlights': 'Highlights',
  'histogram.clipped': 'clipped',

  'exif.title': 'EXIF',
  'exif.subtitle': 'Frame summary',
  'exif.focalLength': 'Focal length',
  'exif.aperture': 'Aperture',
  'exif.shutter': 'Shutter',
  'exif.iso': 'ISO',
  'exif.bias': 'Exposure bias',
  'exif.scene': 'Scene',

  'status.under': 'Underexposed',
  'status.correct': 'Correctly exposed',
  'status.over': 'Overexposed',

  'parameter.iso': 'ISO',
  'parameter.aperture': 'Aperture',
  'parameter.shutter': 'Shutter speed',

  'units.ev': 'EV',
  'units.stops': 'stops',
  'units.px': 'px',
  'units.mm': 'mm',

  'learn.eyebrow': 'Exposure Triangle · Learning lab',
  'learn.title': 'Practice with intent.',
  'learn.subtitle':
    'Guided briefs turn the triangle into decisions: what to freeze, what to blur and how much noise you can live with.',
  'learn.step1.title': 'Read the brief',
  'learn.step1.body':
    'Each challenge describes a subject, the available light and a creative goal.',
  'learn.step2.title': 'Set the triangle',
  'learn.step2.body':
    'Use aperture, shutter and ISO to satisfy the brief while keeping the exposure in range.',
  'learn.step3.title': 'Get feedback',
  'learn.step3.body': 'See a grade and a short explanation of every trade-off you made.',
  'learn.note':
    'The first four briefs are in calibration. They will appear here once the evaluator ships.',

  'guide.eyebrow': 'Exposure Triangle · Field guide',
  'guide.title': 'Three controls, one exposure.',
  'guide.subtitle':
    'The same amount of light can be captured in very different ways. These are the three dials that decide how.',
  'guide.iso.title': 'ISO',
  'guide.iso.body':
    'Amplifies the signal from the sensor. Higher values brighten the frame but add noise; lower values stay clean but demand more light.',
  'guide.iso.tip': 'Start at ISO 100 in good light and raise it only when you must.',
  'guide.aperture.title': 'Aperture',
  'guide.aperture.body':
    'The size of the lens opening. Wide apertures (f/1.4) blur the background; narrow ones (f/16) keep the whole scene sharp.',
  'guide.aperture.tip': 'Aperture controls depth of field, not just brightness.',
  'guide.shutter.title': 'Shutter speed',
  'guide.shutter.body':
    'How long the sensor is exposed. Fast speeds freeze motion; slow speeds blur it and make camera shake visible.',
  'guide.shutter.tip': 'For handheld shots, stay at 1/60 or faster unless you have stabilisation.',
  'guide.balance.title': 'The balance',
  'guide.balance.body':
    'Open the aperture one stop and you must halve the shutter time or halve the ISO to keep the same exposure. The meter tells you when the three are in balance.',

  'notFound.title': 'Frame not found.',
  'notFound.body': 'The page you are looking for is outside the frame.',
  'notFound.action': 'Back to the studio',

  'preset.interior.name': 'Interior',
  'preset.interior.description': 'Window light and warm lamps at ISO 800.',
  'preset.golden-hour.name': 'Golden Hour',
  'preset.golden-hour.description': 'Low, warm sun with a wide aperture.',
  'preset.night.name': 'Night',
  'preset.night.description': 'Neon streets, wide open, high ISO.',
  'preset.portrait.name': 'Portrait',
  'preset.portrait.description': 'Shallow depth of field and soft light.',
  'preset.landscape.name': 'Landscape',
  'preset.landscape.description': 'Deep focus, low ISO, tripod-ready.',
  'preset.sport.name': 'Sport',
  'preset.sport.description': 'Freeze fast action in daylight.',
  'preset.rain.name': 'Rain',
  'preset.rain.description': 'Flat overcast light and reflective streets.',
  'preset.concert.name': 'Concert',
  'preset.concert.description': 'Stage lights, movement and high ISO.',

  'hint.label': 'Live tip',
  'hints.welcome': 'Move any control to see how it reshapes the photograph.',
  'hints.balanced': 'Balanced exposure. Now decide which trade-off tells your story.',
  'hints.overexposed':
    'Too much light: highlights are clipping. Close the aperture, speed up the shutter or lower the ISO.',
  'hints.underexposed':
    'Not enough light: shadows are losing detail. Open the aperture, slow the shutter or raise the ISO.',
  'hints.isoHigh': 'High ISO brightens the frame but adds visible noise, especially in shadows.',
  'hints.isoLow':
    'Low ISO keeps the image clean, but it demands more light from aperture or shutter.',
  'hints.apertureWide': 'A wide aperture blurs the background and isolates the subject.',
  'hints.apertureNarrow': 'A narrow aperture keeps near and far sharp, but lets in less light.',
  'hints.shutterFast': 'A fast shutter freezes motion at the cost of light.',
  'hints.shutterSlow': 'A slow shutter blurs movement and invites camera shake.',
} as const;

export type TranslationKey = keyof typeof EN;

export const ES: Record<TranslationKey, string> = {
  'app.name': 'Estudio de fotografía',
  'app.tagline': 'Laboratorio fotográfico interactivo',

  'nav.label': 'Navegación principal',
  'nav.studio': 'Estudio',
  'nav.exposure': 'Triángulo de exposición',
  'nav.learn': 'Laboratorio',
  'nav.guide': 'Guía',

  'actions.skipToContent': 'Saltar al contenido',
  'actions.switchToDark': 'Cambiar al tema oscuro',
  'actions.switchToLight': 'Cambiar al tema claro',
  'actions.language': 'Idioma de la interfaz',

  'footer.builtWith': 'Construido con Angular 20, signals y módulos con carga diferida.',
  'footer.tagline': 'Un estudio en crecimiento para aprender fotografía.',
  'footer.rights': 'Todos los derechos reservados.',

  'home.eyebrow': 'Estudio de fotografía',
  'home.title': 'Aprende fotografía cambiando el encuadre.',
  'home.subtitle':
    'Un estudio en crecimiento con herramientas interactivas y enfocadas. Empieza por el triángulo de exposición y explora después la profundidad, el color, los objetivos y los sensores a medida que se abran los módulos.',
  'home.cta.exposure': 'Abrir el triángulo de exposición',
  'home.cta.guide': 'Leer la guía de campo',
  'home.fact.physics': 'Modelos basados en física',
  'home.fact.bilingual': 'Inglés y español',
  'home.fact.offline': 'PWA lista sin conexión',
  'home.preview.balanced': 'Equilibrada',
  'home.modules.title': 'Módulos',
  'home.modules.subtitle':
    'Un shell, un sistema de diseño y un núcleo fotográfico compartido. Cada herramienta domina su propio dominio y solo se carga cuando la abres.',
  'home.modules.available': 'Disponible ahora',
  'home.modules.planned': 'En la hoja de ruta',
  'home.module.launch': 'Abrir módulo',
  'home.architecture.title': 'Diseñado para crecer sin convertirse en un monolito.',
  'home.architecture.body':
    'Cada módulo es una ruta con carga diferida, con sus propias páginas y features. El shell del estudio, el tema, la i18n y la UI compartida viven en un solo lugar, así que una nueva herramienta hereda el producto en lugar de reconstruirlo.',
  'home.architecture.shell': 'Shell y sistema de diseño compartidos',
  'home.architecture.domains': 'Dominios de módulo aislados',
  'home.architecture.routes': 'Rutas de módulo con carga diferida',

  'module.status.available': 'Disponible',
  'module.status.planned': 'Planificado',
  'module.category.exposure': 'Exposición',
  'module.category.optics': 'Óptica',
  'module.category.color': 'Color',
  'module.category.analysis': 'Análisis',
  'module.category.sensor': 'Sensor',
  'module.category.practice': 'Práctica',

  'module.exposure-triangle.name': 'Triángulo de exposición',
  'module.exposure-triangle.summary':
    'Equilibra apertura, velocidad de obturación e ISO y descubre cómo cada paso cambia la luz, la profundidad y el movimiento.',
  'module.depth-of-field.name': 'Calculadora de profundidad de campo',
  'module.depth-of-field.summary':
    'Predice qué queda nítido a partir de la distancia de enfoque, la apertura y la distancia focal.',
  'module.white-balance.name': 'Simulador de balance de blancos',
  'module.white-balance.summary':
    'Desplaza el color de la luz y aprende cómo la cámara neutraliza una escena.',
  'module.histogram-explorer.name': 'Explorador de histogramas',
  'module.histogram-explorer.summary':
    'Lee la distribución tonal, el recorte y el contraste como un fotógrafo.',
  'module.focal-length.name': 'Visualizador de distancia focal',
  'module.focal-length.summary':
    'Compara cómo 24 mm y 85 mm cambian el encuadre, la compresión y la distancia de trabajo.',
  'module.lens-comparison.name': 'Comparador de objetivos',
  'module.lens-comparison.summary':
    'Enfrenta dos objetivos: campo de visión, apertura máxima y renderizado.',
  'module.sensor-size.name': 'Comparador de tamaños de sensor',
  'module.sensor-size.summary':
    'Observa cómo el formato completo, APS-C y el medio formato cambian la luz, la profundidad y la perspectiva.',
  'module.color-temperature.name': 'Simulador de temperatura de color',
  'module.color-temperature.summary':
    'Explora los kelvin, el matiz y las luces mixtas antes de disparar.',
  'module.perspective.name': 'Simulador de perspectiva',
  'module.perspective.summary':
    'Mueve la cámara y observa cómo responden el primer plano, el fondo y la compresión.',
  'module.crop-factor.name': 'Calculadora de factor de recorte',
  'module.crop-factor.summary':
    'Convierte la distancia focal y la apertura entre formatos de sensor.',
  'module.camera-settings.name': 'Laboratorio de ajustes de cámara',
  'module.camera-settings.summary':
    'Practica configuraciones completas de cámara con escenarios reales de disparo.',

  'simulator.eyebrow': 'Triángulo de exposición · Módulo 01',
  'simulator.title': 'Descubre qué hace cada paso de luz.',
  'simulator.subtitle':
    'Ajusta apertura, velocidad de obturación e ISO y observa cómo responden la luz, la profundidad y el movimiento en tiempo real.',
  'scene.label': 'Escena',
  'scene.badge': 'Simulado',
  'scene.alt.street':
    'Escena urbana ilustrada con un peatón, coches y luces de ciudad que reacciona a la exposición, la profundidad de campo, el movimiento y el ruido ISO.',
  'scene.alt.landscape':
    'Paisaje ilustrado junto al lago con montañas, un árbol, un embarcadero y flores en primer plano que reacciona a la exposición, la profundidad de campo y el ruido ISO.',
  'scene.alt.interior':
    'Interior ilustrado con una persona sentada, una ventana y mobiliario que reacciona a la exposición, la profundidad de campo y el ruido ISO.',
  'scene.alt.stage':
    'Escenario de concierto ilustrado con un artista, focos y público que reacciona a la exposición, el movimiento y el ruido ISO.',
  'scene.zoom.group': 'Zoom de la escena',
  'scene.zoom.in': 'Acercar',
  'scene.zoom.out': 'Alejar',
  'scene.zoom.reset': 'Restablecer zoom',
  'scene.zoom.hint':
    'Botones, Ctrl + rueda o pellizco en el trackpad para ampliar. Arrastra o usa las flechas para mover.',
  'meter.title': 'Exposímetro',
  'meter.subtitle': 'La luz de la escena medida contra tus ajustes.',
  'meter.scene': 'EV de escena',
  'meter.settings': 'Tu EV',
  'meter.error': 'Diferencia',
  'meter.beyond': 'Fuera del rango de ±3 EV del exposímetro',

  'control.eyebrow': 'Controles de cámara',
  'control.title': 'Controles de exposición',
  'control.subtitle':
    'Un paso completo por salto. Bloquea un parámetro para fijarlo mientras los otros dos cambian luz por un efecto.',
  'control.reset': 'Restablecer',
  'control.lock': 'Bloquear',
  'control.unlock': 'Desbloquear',
  'control.locked': 'Bloqueado',
  'control.stepDown': 'paso anterior',
  'control.stepUp': 'paso siguiente',
  'control.tradeoff.iso': 'Limpio ↔ Grano',
  'control.tradeoff.aperture': 'Desenfoque ↔ Nitidez',
  'control.tradeoff.shutter': 'Congelar ↔ Movimiento',
  'control.effect.noise': 'Ruido',
  'control.effect.backgroundBlur': 'Desenfoque del fondo',
  'control.effect.motionBlur': 'Desenfoque de movimiento',

  'presets.title': 'Escenarios',
  'presets.custom': 'Personalizado',
  'presets.customDescription': 'Tus ajustes ya no coinciden con el escenario.',

  'histogram.title': 'Histograma',
  'histogram.subtitle': 'Distribución tonal del fotograma simulado.',
  'histogram.shadows': 'Sombras',
  'histogram.highlights': 'Altas luces',
  'histogram.clipped': 'recortadas',

  'exif.title': 'EXIF',
  'exif.subtitle': 'Resumen del fotograma',
  'exif.focalLength': 'Distancia focal',
  'exif.aperture': 'Apertura',
  'exif.shutter': 'Velocidad',
  'exif.iso': 'ISO',
  'exif.bias': 'Compensación',
  'exif.scene': 'Escenario',

  'status.under': 'Subexpuesta',
  'status.correct': 'Correctamente expuesta',
  'status.over': 'Sobreexpuesta',

  'parameter.iso': 'ISO',
  'parameter.aperture': 'Apertura',
  'parameter.shutter': 'Velocidad',

  'units.ev': 'EV',
  'units.stops': 'pasos',
  'units.px': 'px',
  'units.mm': 'mm',

  'learn.eyebrow': 'Triángulo de exposición · Laboratorio',
  'learn.title': 'Practica con intención.',
  'learn.subtitle':
    'Los ejercicios guiados convierten el triángulo en decisiones: qué congelar, qué desenfocar y cuánto ruido puedes tolerar.',
  'learn.step1.title': 'Lee el encargo',
  'learn.step1.body': 'Cada reto describe un sujeto, la luz disponible y un objetivo creativo.',
  'learn.step2.title': 'Ajusta el triángulo',
  'learn.step2.body':
    'Usa apertura, velocidad e ISO para cumplir el encargo sin salir del rango de exposición.',
  'learn.step3.title': 'Recibe feedback',
  'learn.step3.body': 'Obtén una nota y una explicación breve de cada decisión que tomaste.',
  'learn.note':
    'Los cuatro primeros retos están en calibración. Aparecerán aquí cuando el evaluador esté listo.',

  'guide.eyebrow': 'Triángulo de exposición · Guía de campo',
  'guide.title': 'Tres controles, una exposición.',
  'guide.subtitle':
    'La misma cantidad de luz se puede capturar de formas muy distintas. Estos son los tres controles que deciden cómo.',
  'guide.iso.title': 'ISO',
  'guide.iso.body':
    'Amplifica la señal del sensor. Los valores altos aclaran la imagen pero añaden ruido; los bajos se mantienen limpios pero exigen más luz.',
  'guide.iso.tip': 'Empieza en ISO 100 con buena luz y súbelo solo cuando lo necesites.',
  'guide.aperture.title': 'Apertura',
  'guide.aperture.body':
    'El tamaño de la abertura del objetivo. Las aperturas grandes (f/1.4) desenfocan el fondo; las pequeñas (f/16) mantienen toda la escena nítida.',
  'guide.aperture.tip': 'La apertura controla la profundidad de campo, no solo el brillo.',
  'guide.shutter.title': 'Velocidad de obturación',
  'guide.shutter.body':
    'Cuánto tiempo está expuesto el sensor. Las velocidades rápidas congelan el movimiento; las lentas lo desenfocan y hacen visible el trepidado.',
  'guide.shutter.tip': 'A pulso, mantente en 1/60 o más rápido salvo que tengas estabilización.',
  'guide.balance.title': 'El equilibrio',
  'guide.balance.body':
    'Abre la apertura un paso y tendrás que reducir a la mitad el tiempo de obturación o el ISO para conservar la exposición. El exposímetro te dice cuándo los tres están en equilibrio.',

  'notFound.title': 'Fotograma no encontrado.',
  'notFound.body': 'La página que buscas queda fuera del encuadre.',
  'notFound.action': 'Volver al estudio',

  'preset.interior.name': 'Interior',
  'preset.interior.description': 'Luz de ventana y lámparas cálidas a ISO 800.',
  'preset.golden-hour.name': 'Hora dorada',
  'preset.golden-hour.description': 'Sol bajo y cálido con una apertura amplia.',
  'preset.night.name': 'Noche',
  'preset.night.description': 'Calles de neón, apertura máxima, ISO alto.',
  'preset.portrait.name': 'Retrato',
  'preset.portrait.description': 'Profundidad de campo mínima y luz suave.',
  'preset.landscape.name': 'Paisaje',
  'preset.landscape.description': 'Foco profundo, ISO bajo, listo para trípode.',
  'preset.sport.name': 'Deporte',
  'preset.sport.description': 'Congela acción rápida con luz de día.',
  'preset.rain.name': 'Lluvia',
  'preset.rain.description': 'Luz plana de nublado y calles reflectantes.',
  'preset.concert.name': 'Concierto',
  'preset.concert.description': 'Luces de escenario, movimiento e ISO alto.',

  'hint.label': 'Consejo en vivo',
  'hints.welcome': 'Mueve cualquier control para ver cómo cambia la fotografía.',
  'hints.balanced': 'Exposición equilibrada. Ahora decide qué renuncia cuenta tu historia.',
  'hints.overexposed':
    'Demasiada luz: las altas luces se están recortando. Cierra la apertura, acelera la velocidad o baja el ISO.',
  'hints.underexposed':
    'Falta luz: las sombras están perdiendo detalle. Abre la apertura, ralentiza la velocidad o sube el ISO.',
  'hints.isoHigh': 'Un ISO alto aclara la imagen pero añade ruido visible, sobre todo en sombras.',
  'hints.isoLow':
    'Un ISO bajo mantiene la imagen limpia, pero exige más luz de apertura o velocidad.',
  'hints.apertureWide': 'Una apertura amplia desenfoca el fondo y aísla al sujeto.',
  'hints.apertureNarrow':
    'Una apertura cerrada mantiene nítido lo cercano y lo lejano, pero deja entrar menos luz.',
  'hints.shutterFast': 'Una velocidad rápida congela el movimiento a cambio de luz.',
  'hints.shutterSlow': 'Una velocidad lenta desenfoca el movimiento e invita al trepidado.',
};

export const TRANSLATIONS: Record<Locale, Record<TranslationKey, string>> = {
  en: EN,
  es: ES,
};
