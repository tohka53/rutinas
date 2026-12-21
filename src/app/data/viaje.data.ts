import { SEMANA_BASE, type DiaBase, type Sesion } from './sesiones.data';

/**
 * Bloque de viaje: semanas 16 a 18 (21 dic 2026 → 10 ene 2027).
 *
 * Sin box, sin pileta y sin bici de ruta: solo bici de spinning, banda y pesas.
 * Estas semanas reemplazan a `SEMANA_BASE` completas. Desde la semana 19 vuelve
 * la estructura normal sin tocar nada.
 *
 * Los totales de cada semana viven en `scripts/gen_plan.py` (tabla VIAJE) y
 * `scripts/probar-viaje.mjs` verifica que coincidan con los minutos de acá.
 */

const SPINNING_Z2 = (min: number, nota?: string): Sesion => ({
  disciplina: 'bici', titulo: `Spinning ${min}' en Z2`, min, zona: 'Z2',
  pasos: [`${min} min a FC 140–151, cadencia 85–95 rpm`, 'Sin intervalos'],
  nota,
});

const SPINNING_INTERVALOS: Sesion = {
  disciplina: 'bici', titulo: "Spinning 20' con intervalos", min: 20, zona: 'Z4',
  pasos: [
    '5 min suaves',
    '3 × 3 min a FC 160–169, con 2 min suaves entre series',
    '2 min suaves',
  ],
  nota: 'Pegado a las pesas. Es la única sesión fuerte de bici de la semana.',
};

const TROTE_MARTES: Sesion = {
  disciplina: 'corre', titulo: "Trote 25' en banda", min: 25, zona: 'Z2',
  pasos: [
    'Antes de las pesas, a FC 140–151',
    'Banda al 1 %, arrancando en 4.5–4.7 mph (7.3–7.5 km/h)',
    'Si pasa de 151, bajá la velocidad',
  ],
  nota: 'A nivel del mar el ritmo sale más rápido que en casa. No lo persigas: manda el pulsómetro.',
};

const S16: DiaBase[] = [
  {
    dow: 1, nombre: 'Lunes', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas — front squat + WOD', min: 40, zona: 'mixto',
        pasos: [
          'Front squat 4 × 6: la primera rep con 5 s de pausa abajo, las otras 5 rápidas. El peso de hace 2 semanas si sale a RPE 8; si no, 10 % menos',
          'Sin barra: 4 × 8 con 2 mancuernas de 50 lb en los hombros, misma pausa',
          'WOD por tiempo, 40 s de trabajo y 20 s de descanso, una sola pasada:',
          '60 abdominales',
          '60 swings rusos con mancuerna de 45–50 lb',
          '30 zancadas alternas hacia atrás con una de 35 lb',
          '3 intervalos de 40 s fuertes en la bici, FC 160–169',
          '20 press de hombro con mancuernas de 35–40 lb',
          'Cierre, 2 vueltas: círculos de cadera en cuadrupedia × 2/lado, abducción y aducción de pie × 10/lado',
        ],
      },
      SPINNING_Z2(20, 'Pegado a las pesas, en el mismo gym.'),
    ],
  },
  {
    dow: 2, nombre: 'Martes', tipoDia: 'fuerte',
    sesiones: [
      TROTE_MARTES,
      {
        disciplina: 'fuerza', titulo: 'Pesas — banca + WOD', min: 40, zona: 'mixto',
        pasos: [
          'Banca 5 × 3 a 170–175 lb. Con mancuernas: 5 × 6 con 2 × 60 lb',
          'Entre series: gorilla row 3 × 20 (10/lado) con 2 × 50 lb',
          'WOD, 3 rondas de 3 min de trabajo y 1 min de descanso, FC bajo 160:',
          '10 burpees sin salto',
          '15 swings rusos',
          'Bici hasta completar los 3 min',
        ],
        nota: 'Sin el single al 98–100 % que pedía el box: no hay quien te cuide la barra.',
      },
    ],
  },
  {
    dow: 3, nombre: 'Miércoles', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas — piernas + WOD', min: 40, zona: 'mixto',
        pasos: [
          'Power snatch con mancuerna 3 × 10 alternando, 45–50 lb',
          'Con rack y topes: back squat a 190 lb, 2 reps cada 30 s × 4, 3 bloques con 3 min de descanso',
          'Sin rack: búlgara 3 × 8/lado con 2 × 25–30 lb + peso muerto rumano 3 × 10',
          'WOD, 3 rondas con tope de 15 min:',
          '8 jalones al pecho o dominadas asistidas',
          '12 abdominales con mancuerna de 15 lb',
          '10 remos por lado con 50 lb',
          '15 abdominales',
          'Cierre: 50 puentes de glúteo + 50 pasos laterales',
        ],
        nota: 'Segundo y último día de piernas de la semana: el domingo es el trote de 60 min.',
      },
      SPINNING_INTERVALOS,
    ],
  },
  {
    dow: 4, nombre: 'Jueves', tipoDia: 'fuerte',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas — press + Death by Sleighbells', min: 35, zona: 'mixto',
        pasos: [
          'Press de hombro 8 × 2 rápido al 76 %. Con mancuernas: 5 × 5 con 40 lb',
          'WOD cada 2 min, hasta la ronda 6 (12 min):',
          '20 s fuertes en la bici',
          '3 devil press con 2 × 35 lb',
          '2 burpees, sumando 1 por ronda',
          'Cierre 8 min: marcha × 10 pasos, halo de rodillas × 16, swing a pie cruzado × 8/lado, arrastre en plancha × 16',
        ],
        nota: 'Nochebuena: esto y nada más. No va al fallo.',
      },
    ],
  },
  {
    dow: 5, nombre: 'Viernes', tipoDia: 'ligero', sesiones: [],
    descanso: 'Navidad. Caminata libre si querés.',
  },
  {
    dow: 6, nombre: 'Sábado', tipoDia: 'fuerte',
    sesiones: [SPINNING_Z2(40)],
  },
  {
    dow: 7, nombre: 'Domingo', tipoDia: 'grande',
    sesiones: [
      {
        disciplina: 'corre', titulo: "Trote 60' — la sesión de la semana", min: 60, zona: 'Z2',
        pasos: [
          '60 min a FC 140–151. En banda, arrancá en 4.5–4.7 mph',
          'Si pasa de 155 de forma sostenida, caminá 1 min y seguí',
          'Afuera: térmica, rompevientos, gorro y guantes. Con hielo, banda',
        ],
        nota: 'Es el puente al 10K del 1 de enero. Si no sale, el 10K se corre alternando 9 min de trote y 1 de caminata.',
      },
    ],
  },
];

const S17: DiaBase[] = [
  {
    dow: 1, nombre: 'Lunes', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas ligeras de cuerpo completo', min: 30, zona: 'mixto',
        pasos: [
          'Todo al 60 %, 2–3 series de 10: press con mancuernas, remo, jalón al pecho',
          'Goblet squat 2 × 10 solo de movimiento',
          '5 min de burpees suaves sin salto',
        ],
        nota: 'Semana de carrera: sin piernas pesadas y sin nada al fallo.',
      },
      SPINNING_Z2(20, 'Pegado a las pesas.'),
    ],
  },
  {
    dow: 2, nombre: 'Martes', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'corre', titulo: "Trote 30' + progresivos", min: 30, zona: 'Z2',
        pasos: [
          '30 min a FC 140–151',
          '4 progresivos de 20 s hasta ritmo de 10K, no sprint',
          'Con la ropa y las zapatillas de la carrera',
        ],
      },
    ],
  },
  {
    dow: 3, nombre: 'Miércoles', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'bici', titulo: "Spinning 30' con 3 toques", min: 30, zona: 'Z2-Z4',
        pasos: [
          '10 min suaves',
          '3 × 1 min a FC 160–169, con 2 min suaves entre series',
          'Suave hasta completar los 30 min',
          'Al bajarte: 10 min de core',
        ],
      },
    ],
  },
  {
    dow: 4, nombre: 'Jueves', tipoDia: 'fuerte', sesiones: [],
    descanso: 'Nochevieja. Caminata de 20 min si querés, ropa y número listos, y a dormir temprano.',
  },
  {
    dow: 5, nombre: 'Viernes', tipoDia: 'grande',
    sesiones: [
      {
        disciplina: 'corre', titulo: '10K Chilly Willy', min: 80, zona: 'Z2-Z4',
        pasos: [
          'Desayuno 2.5–3 h antes, lo de siempre',
          'Calentamiento: 5 min caminando + 5 min de trote muy suave',
          'Km 1–2: FC hasta 145',
          'Km 3–7: FC hasta 150',
          'Km 8–10: libre hasta 165, solo si los primeros 7 fueron cómodos',
          'Al terminar: ropa seca enseguida y comida con proteína',
        ],
        nota: 'Sin objetivo de tiempo. Si el trote de 60 min del domingo 27 no salió, alterná 9 min de trote y 1 de caminata desde el km 1.',
      },
    ],
  },
  {
    dow: 6, nombre: 'Sábado', tipoDia: 'ligero',
    sesiones: [
      {
        disciplina: 'bici', titulo: "Recuperación — spinning 20'", min: 20, zona: 'Z1',
        pasos: ['20 min muy suaves, FC bajo 140', 'O una caminata de 30–40 min'],
      },
    ],
  },
  {
    dow: 7, nombre: 'Domingo', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'corre', titulo: "Trote 30' muy suave", min: 30, zona: 'Z2',
        pasos: ['30 min con FC bajo 150', 'Solo si no hay dolor. Si algo molesta, spinning 30 min en Z2'],
      },
    ],
  },
];

const S18: DiaBase[] = [
  {
    dow: 1, nombre: 'Lunes', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas A — piernas pesadas', min: 40, zona: 'mixto',
        pasos: [
          'Back squat 5 × 5 a RPE 7 (goblet si no hay rack)',
          'Peso muerto rumano 3 × 8',
          'Press banca o con mancuernas 4 × 8',
          'Remo con mancuerna 3 × 10/lado',
          'Cierre: 5 burpees cada minuto por 8 min',
        ],
        nota: 'Si el 10K dejó molestia en gemelo o rodilla, hoy va la sesión del martes y las piernas pasan al miércoles.',
      },
      SPINNING_Z2(20, 'Pegado a las pesas.'),
    ],
  },
  {
    dow: 2, nombre: 'Martes', tipoDia: 'fuerte',
    sesiones: [
      TROTE_MARTES,
      {
        disciplina: 'fuerza', titulo: 'Pesas B — torso', min: 40, zona: 'mixto',
        pasos: [
          'Press militar 4 × 6',
          'Jalón al pecho o dominadas asistidas 4 × 8',
          'Press inclinado con mancuernas 3 × 10',
          'Face pull 3 × 15',
          'Cierre, 3 rondas: 8 burpees + 15 swings rusos + plancha 30 s',
        ],
      },
    ],
  },
  {
    dow: 3, nombre: 'Miércoles', tipoDia: 'medio',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas C — piernas moderadas', min: 40, zona: 'mixto',
        pasos: [
          'Sentadilla búlgara 3 × 8/lado',
          'Hip thrust 4 × 10',
          'Step-up a caja baja 3 × 10/lado',
          'Press inclinado + remo en polea 3 × 10',
          'Cierre, 8 min: 5 burpees + 10 sentadillas al aire + 15 abdominales',
        ],
      },
      SPINNING_INTERVALOS,
    ],
  },
  {
    dow: 4, nombre: 'Jueves', tipoDia: 'fuerte',
    sesiones: [
      {
        disciplina: 'fuerza', titulo: 'Pesas D — la grande', min: 45, zona: 'mixto',
        pasos: [
          'Press con mancuernas de pie 3 × 10',
          'Remo en polea 3 × 12',
          'Farmer carry 4 × 30 m',
          'Pallof press 3 × 10/lado',
          'Cierre, 12 min: minuto impar 6 burpees, minuto par plancha 30 s',
        ],
        nota: 'Hoy solo pesas.',
      },
    ],
  },
  { dow: 5, nombre: 'Viernes', tipoDia: 'ligero', sesiones: [], descanso: 'Nada programado.' },
  {
    dow: 6, nombre: 'Sábado', tipoDia: 'fuerte',
    sesiones: [SPINNING_Z2(40)],
  },
  {
    dow: 7, nombre: 'Domingo', tipoDia: 'fuerte',
    sesiones: [
      {
        disciplina: 'corre', titulo: "Trote 40' en Z2", min: 40, zona: 'Z2',
        pasos: ['40 min a FC 140–151', 'Si hoy viajás, hacelo ayer; si no hay día, se corta y no se compensa'],
        nota: 'Mañana lunes 11 vuelve la programación normal.',
      },
    ],
  },
];

export const SEMANAS_VIAJE: Record<number, DiaBase[]> = { 16: S16, 17: S17, 18: S18 };

export function esViaje(semana: number): boolean {
  return semana in SEMANAS_VIAJE;
}

/** Los siete días que valen para una semana: los del viaje o los de siempre. */
export function diasDe(semana: number): DiaBase[] {
  return SEMANAS_VIAJE[semana] ?? SEMANA_BASE;
}
