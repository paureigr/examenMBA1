import { Question, QuestionType, Difficulty, TestCategory } from './types';

// Summary of the knowledge base for the AI System Instruction
export const KNOWLEDGE_BASE_SUMMARY = `
1. ANÁLISIS DE ESTADOS FINANCIEROS:
- Balance: Activo = Patrimonio Neto + Pasivo. Masas: ANC, AC, PN, PNC, PC.
- Fondo de Maniobra (FM) = PN + PNC - ANC = AC - PC. FM > 0 equilibrio.
- NOF (Necesidades Operativas de Fondos) = Activo Corriente Operativo - Pasivo Corriente Operativo.
- FM vs NOF: Ideal FM >= NOF. Si FM < NOF, desequilibrio (necesidad deuda CP).
- Ratios: Liquidez (AC/PC), Solvencia (Activo/Deuda), ROE (Bfo/PN), ROA (Bfo/Activo).

2. VALORACIÓN DE INVERSIONES:
- Valor del dinero en el tiempo: Inflación, Riesgo, Coste de oportunidad.
- Interés Simple: No reinversión. Cn = Co * (1 + n*i).
- Interés Compuesto: Reinversión. Cn = Co * (1 + i)^n.
- Payback (Plazo Recuperación): Tiempo para recuperar desembolso inicial. No considera valor dinero tiempo ni flujos posteriores.
- VAN (Valor Actual Neto): Suma flujos caja descontados a tasa k menos inversión inicial. VAN > 0 crea valor.
- TIR (Tasa Interna Retorno): Tasa r que hace VAN = 0. Si TIR > k, viable.

3. MERCADOS FINANCIEROS:
- Mercado Monetario: Corto plazo (<12-18 meses), alta liquidez, bajo riesgo. (Letras Tesoro, Pagarés, Depósitos).
- Mercado Deuda (Bonos): Renta fija LP. Precio bono inverso a tipos de interés.
- Mercado Renta Variable (Bolsa): Acciones. Mercado Primario (Emisión/OPV) vs Secundario (Negociación).
- Mercado Divisas (Forex): Spot (contado), Forward (plazo). Seguro de Cambio.
- Riesgos: Tipo de interés, Tipo de cambio, Liquidez, Contrapartida.

4. VALOR SOCIAL:
- SROI (Social Return on Investment): Valor social / Inversión.
- Blended Value: Valor Económico + Social + Medioambiental.
`;

export const STATIC_QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: QuestionType.MATH,
    topic: 'Análisis Financiero',
    text: 'Dada una empresa con Patrimonio Neto = 4.000, Pasivo No Corriente = 3.000 y Activo No Corriente = 5.000. Calcule el Fondo de Maniobra (FM).',
    options: [
      { id: 'a', text: '2.000' },
      { id: 'b', text: '-1.000' },
      { id: 'c', text: '7.000' },
      { id: 'd', text: '12.000' }
    ],
    correctOptionId: 'a',
    explanation: 'FM = (Patrimonio Neto + Pasivo No Corriente) - Activo No Corriente = (4.000 + 3.000) - 5.000 = 7.000 - 5.000 = 2.000. Indica equilibrio financiero a largo plazo.',
    difficulty: Difficulty.MEDIUM
  },
  {
    id: 'q2',
    type: QuestionType.THEORY,
    topic: 'Mercados Financieros',
    text: 'Si el Banco Central Europeo baja los tipos de interés, ¿qué ocurre teóricamente con el precio de los Bonos de Renta Fija ya emitidos en el mercado secundario?',
    options: [
      { id: 'a', text: 'El precio baja' },
      { id: 'b', text: 'El precio sube' },
      { id: 'c', text: 'No afecta al precio' },
      { id: 'd', text: 'El cupón aumenta automáticamente' }
    ],
    correctOptionId: 'b',
    explanation: 'Existe una relación inversa. Si los tipos de mercado bajan, los bonos antiguos con cupones más altos se vuelven más atractivos, por lo que su precio sube.',
    difficulty: Difficulty.MEDIUM
  },
  {
    id: 'q3',
    type: QuestionType.MATH,
    topic: 'Valoración Inversiones',
    text: 'Calcule el Capital Final (Cn) de una inversión de 10.000€ a 3 años al 5% de interés compuesto anual.',
    options: [
      { id: 'a', text: '11.500,00 €' },
      { id: 'b', text: '11.576,25 €' },
      { id: 'c', text: '15.000,00 €' },
      { id: 'd', text: '10.150,00 €' }
    ],
    correctOptionId: 'b',
    explanation: 'Interés Compuesto: Cn = Co * (1 + i)^n = 10.000 * (1 + 0.05)^3 = 10.000 * 1.157625 = 11.576,25 €.',
    difficulty: Difficulty.EASY
  },
  {
    id: 'q4',
    type: QuestionType.THEORY,
    topic: 'Análisis Financiero',
    text: '¿Qué indica un Fondo de Maniobra negativo (FM < 0)?',
    options: [
      { id: 'a', text: 'Que la empresa es muy solvente a largo plazo.' },
      { id: 'b', text: 'Que parte del Activo No Corriente se está financiando con deuda a Corto Plazo.' },
      { id: 'c', text: 'Que el Activo Corriente es mayor que el Pasivo Corriente.' },
      { id: 'd', text: 'Que la empresa tiene exceso de tesorería.' }
    ],
    correctOptionId: 'b',
    explanation: 'Un FM negativo implica que los recursos permanentes no son suficientes para cubrir el activo fijo, financiándose este con deuda a corto plazo, lo que puede generar problemas de liquidez.',
    difficulty: Difficulty.MEDIUM
  },
  {
    id: 'q5',
    type: QuestionType.THEORY,
    topic: 'Valoración Inversiones',
    text: '¿Cuál es la principal desventaja del método Payback (Plazo de Recuperación)?',
    options: [
      { id: 'a', text: 'Es muy difícil de calcular.' },
      { id: 'b', text: 'No considera los flujos de caja generados después de recuperar la inversión ni el valor del dinero en el tiempo.' },
      { id: 'c', text: 'Asume una tasa de reinversión igual a la TIR.' },
      { id: 'd', text: 'Solo sirve para inversiones a muy largo plazo.' }
    ],
    correctOptionId: 'b',
    explanation: 'El Payback es un método estático que ignora la rentabilidad total del proyecto y el momento en que se generan los flujos dentro del periodo de recuperación.',
    difficulty: Difficulty.EASY
  },
  {
    id: 'q6',
    type: QuestionType.MATH,
    topic: 'Valoración Inversiones',
    text: 'Proyecto de inversión: Desembolso inicial -100. Flujo Año 1: 50. Flujo Año 2: 60. Tasa de descuento (k) = 10%. Calcule el VAN.',
    options: [
      { id: 'a', text: '-4.55' },
      { id: 'b', text: '10.00' },
      { id: 'c', text: '-5.00' },
      { id: 'd', text: '-4.96' }
    ],
    correctOptionId: 'd',
    explanation: 'VAN = -100 + 50/(1.1) + 60/(1.1)^2 = -100 + 45.45 + 49.59 = -4.96.',
    difficulty: Difficulty.HARD
  },
  {
    id: 'q7',
    type: QuestionType.THEORY,
    topic: 'Mercado Divisas',
    text: 'Si una empresa europea importa mercancías en Dólares (USD) y quiere eliminar el riesgo de tipo de cambio, ¿qué debería contratar?',
    options: [
      { id: 'a', text: 'Vender USD a plazo (Seguro de cambio de venta).' },
      { id: 'b', text: 'Comprar USD a plazo (Seguro de cambio de compra).' },
      { id: 'c', text: 'Invertir en Letras del Tesoro.' },
      { id: 'd', text: 'Operar en el mercado Spot al vencimiento.' }
    ],
    correctOptionId: 'b',
    explanation: 'Al ser importador, tiene que PAGAR en USD en el futuro. Para fijar el coste en Euros hoy, debe contratar un seguro de cambio de COMPRA de dólares.',
    difficulty: Difficulty.MEDIUM
  },
  {
    id: 'q8',
    type: QuestionType.THEORY,
    topic: 'Valor Social',
    text: '¿Qué mide el SROI (Social Return on Investment)?',
    options: [
      { id: 'a', text: 'El beneficio contable dividido por el activo total.' },
      { id: 'b', text: 'El impacto ambiental medido en toneladas de CO2.' },
      { id: 'c', text: 'El valor monetario del impacto social en relación con la inversión realizada.' },
      { id: 'd', text: 'La cantidad de donaciones que recibe una ONG.' }
    ],
    correctOptionId: 'c',
    explanation: 'El SROI es un ratio que cuantifica, en términos monetarios, el valor social creado por cada unidad monetaria invertida.',
    difficulty: Difficulty.EASY
  },
  {
    id: 'q9',
    type: QuestionType.MATH,
    topic: 'Valoración Inversiones',
    text: 'Calcula el VAN de un proyecto: Desembolso -2.000. Flujo Año 1: 1.000. Flujo Año 2: 1.500. Coste de capital (k) = 5%.',
    options: [
      { id: 'a', text: '312.93' },
      { id: 'b', text: '500.00' },
      { id: 'c', text: '278.45' },
      { id: 'd', text: '15.25' }
    ],
    correctOptionId: 'a',
    explanation: 'VAN = -2000 + 1000/1.05 + 1500/(1.05)^2 = -2000 + 952.38 + 1360.54 = 312.93.',
    difficulty: Difficulty.HARD
  },
  {
    id: 'q10',
    type: QuestionType.MATH,
    topic: 'Análisis Financiero',
    text: 'Una empresa tiene un Ratio de Liquidez (AC/PC) de 1.5 y un Pasivo Corriente de 20.000€. ¿Cuál es su Activo Corriente?',
    options: [
      { id: 'a', text: '13.333€' },
      { id: 'b', text: '30.000€' },
      { id: 'c', text: '20.000€' },
      { id: 'd', text: '15.000€' }
    ],
    correctOptionId: 'b',
    explanation: 'Ratio = AC / PC => 1.5 = AC / 20.000 => AC = 1.5 * 20.000 = 30.000€.',
    difficulty: Difficulty.EASY
  }
];

export const TEST_MENU: TestCategory[] = [
  {
    id: 'topic_analysis',
    title: 'Análisis de Estados Financieros',
    icon: 'book',
    description: 'Balance, FM, NOF y Ratios.',
    filterTopic: 'Análisis Financiero'
  },
  {
    id: 'topic_valuation',
    title: 'Valoración de Inversiones',
    icon: 'calculator',
    description: 'VAN, TIR, Payback y Valor del dinero.',
    filterTopic: 'Valoración Inversiones'
  },
  {
    id: 'topic_markets',
    title: 'Mercados Financieros',
    icon: 'trending',
    description: 'Renta Fija, Variable y Divisas.',
    filterTopic: 'Mercados Financieros' // Note: This includes 'Mercado Divisas' in logic
  },
  {
    id: 'topic_social',
    title: 'Valor Social',
    icon: 'heart',
    description: 'SROI y Blended Value.',
    filterTopic: 'Valor Social'
  },
  {
    id: 'general_mix',
    title: 'Examen General MBA',
    icon: 'graduation',
    description: 'Mezcla aleatoria de todos los temas.',
    filterTopic: undefined
  },
  {
    id: 'ai_generated',
    title: 'Generar Test con IA',
    icon: 'brain',
    description: 'Crea un examen único y nuevo ahora mismo.',
    isAi: true
  }
];