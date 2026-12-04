// Treinos padrão.
// machineId = número da máquina no catálogo Cimerian (catalog.js); null = halteres / livre.
// muscles: p = grupos principais (conta 1 série), s = secundários (conta 0,5 série).
// alts = substitutos que podem ser trocados durante o treino.

export const DATA_VERSION = 2;

export const MUSCLES = [
  'Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps',
  'Quadríceps', 'Posteriores', 'Glúteos', 'Adutores', 'Panturrilha',
];

export const DEFAULT_WORKOUTS = [
  {
    id: 'A',
    name: 'Treino A',
    subtitle: 'Pernas',
    exercises: [
      { id: 'a1', name: 'Agachamento Hack', sets: 3, reps: '8–12', machineId: 27, muscles: { p: ['Quadríceps'], s: ['Glúteos'] } },
      { id: 'a2', name: 'Leg Press 45°', sets: 3, reps: '10–12', machineId: 19, muscles: { p: ['Quadríceps'], s: ['Glúteos', 'Adutores'] } },
      { id: 'a3', name: 'Cadeira extensora', sets: 3, reps: '10–15', machineId: 52, muscles: { p: ['Quadríceps'], s: [] } },
      { id: 'a4', name: 'Cadeira flexora', sets: 3, reps: '10–12', machineId: 53, muscles: { p: ['Posteriores'], s: [] } },
      { id: 'a5', name: 'Cadeira abdutora', sets: 3, reps: '12–15', machineId: 50, muscles: { p: ['Glúteos'], s: [] } },
      { id: 'a6', name: 'Cadeira adutora', sets: 3, reps: '12–15', machineId: 50, muscles: { p: ['Adutores'], s: [] } },
      { id: 'a7', name: 'Panturrilha máquina', sets: 3, reps: '12–15', machineId: 12, muscles: { p: ['Panturrilha'], s: [] } },
    ],
  },
  {
    id: 'B',
    name: 'Treino B',
    subtitle: 'Costas e bíceps',
    exercises: [
      { id: 'b1', name: 'Puxada alta pegada aberta', sets: 3, reps: '8–12', machineId: 87, muscles: { p: ['Costas'], s: ['Bíceps'] } },
      { id: 'b2', name: 'Remada baixa triângulo', sets: 3, reps: '8–12', machineId: 88, muscles: { p: ['Costas'], s: ['Bíceps'] } },
      {
        id: 'b3', name: 'Remada máquina articulada', sets: 3, reps: '10–12', machineId: 6, muscles: { p: ['Costas'], s: ['Bíceps', 'Ombros'] },
        alts: [
          { id: 'b3-101', name: 'Remada guiada', machineId: 101 },
          { id: 'b3-47', name: 'Remada pendular', machineId: 47 },
          { id: 'b3-108', name: 'Remada deitada (peito apoiado)', machineId: 108 },
          { id: 'b3-57', name: 'Remada máquina (polia)', machineId: 57 },
          { id: 'b3-33', name: 'Remada cavalo com apoio', machineId: 33 },
        ],
      },
      {
        id: 'b4', name: 'Face Pull na polia', sets: 3, reps: '12–15', machineId: 89, muscles: { p: ['Ombros'], s: ['Costas'] },
        alts: [
          { id: 'b4-55', name: 'Crucifixo inverso no voador', machineId: 55 },
          { id: 'b4-66', name: 'Crucifixo inverso no multi voador', machineId: 66 },
          { id: 'b4-62', name: 'Face Pull no crossover angular', machineId: 62 },
        ],
      },
      { id: 'b5', name: 'Rosca direta com halteres', sets: 3, reps: '10–12', machineId: null, muscles: { p: ['Bíceps'], s: [] } },
      { id: 'b6', name: 'Rosca martelo', sets: 3, reps: '10–12', machineId: null, muscles: { p: ['Bíceps'], s: [] } },
    ],
  },
  {
    id: 'C',
    name: 'Treino C',
    subtitle: 'Peito, ombro e tríceps',
    exercises: [
      { id: 'c8', name: 'Supino reto com barra', sets: 3, reps: '8–12', machineId: 21, muscles: { p: ['Peito'], s: ['Tríceps', 'Ombros'] } },
      { id: 'c2', name: 'Supino inclinado máquina', sets: 3, reps: '8–12', machineId: 2, muscles: { p: ['Peito'], s: ['Ombros', 'Tríceps'] } },
      { id: 'c3', name: 'Crucifixo máquina (Peck Deck)', sets: 2, reps: '10–15', machineId: 55, muscles: { p: ['Peito'], s: [] } },
      { id: 'c9', name: 'Desenvolvimento de ombros articulado', sets: 2, reps: '8–12', machineId: 5, muscles: { p: ['Ombros'], s: ['Tríceps'] } },
      { id: 'c4', name: 'Elevação lateral máquina', sets: 3, reps: '12–15', machineId: 26, muscles: { p: ['Ombros'], s: [] } },
      { id: 'c6', name: 'Tríceps corda na polia', sets: 3, reps: '10–12', machineId: 89, muscles: { p: ['Tríceps'], s: [] } },
      { id: 'c7', name: 'Tríceps francês na polia', sets: 2, reps: '10–12', machineId: 89, muscles: { p: ['Tríceps'], s: [] } },
    ],
  },
];

// ---------- Perfis por e-mail ----------
// Quem entra com um desses e-mails recebe estes treinos na primeira vez (cada conta tem os seus dados).
const ISA_WORKOUTS = [
  {
    id: 'A',
    name: 'Treino A',
    subtitle: 'Posterior e glúteo',
    exercises: [
      { id: 'ia1', name: 'Elevação pélvica', sets: 3, reps: '8–10', machineId: 14, muscles: { p: ['Glúteos'], s: ['Posteriores'] },
        alts: [{ id: 'ia1-44', name: 'Elevação pélvica no banco', machineId: 44 }] },
      { id: 'ia2', name: 'Stiff com halteres', sets: 3, reps: '8–10', machineId: null, muscles: { p: ['Posteriores'], s: ['Glúteos'] } },
      { id: 'ia3', name: 'Cadeira flexora', sets: 3, reps: '10–12', machineId: 53, muscles: { p: ['Posteriores'], s: [] },
        alts: [{ id: 'ia3-54', name: 'Mesa flexora', machineId: 54 }, { id: 'ia3-18', name: 'Flexora em pé articulada', machineId: 18 }] },
      { id: 'ia4', name: 'Extensão de quadril na polia', sets: 3, reps: '10–12', machineId: 89, muscles: { p: ['Glúteos'], s: ['Posteriores'] } },
      { id: 'ia5', name: 'Coice na polia', sets: 3, reps: '12–15', machineId: 89, muscles: { p: ['Glúteos'], s: [] },
        alts: [{ id: 'ia5-43', name: 'Glúteo coice (máquina)', machineId: 43 }, { id: 'ia5-112', name: 'Glúteo 4 apoios (máquina)', machineId: 112 }] },
      { id: 'ia6', name: 'Abdução de quadril', sets: 3, reps: '15–20', machineId: 50, muscles: { p: ['Glúteos'], s: [] } },
    ],
  },
  {
    id: 'B',
    name: 'Treino B',
    subtitle: 'Superior',
    exercises: [
      { id: 'ib1', name: 'Puxada alta neutra', sets: 3, reps: '8–12', machineId: 87, muscles: { p: ['Costas'], s: ['Bíceps'] } },
      { id: 'ib2', name: 'Remada baixa', sets: 3, reps: '8–12', machineId: 88, muscles: { p: ['Costas'], s: ['Bíceps'] } },
      { id: 'ib3', name: 'Desenvolvimento com halteres', sets: 3, reps: '8–10', machineId: null, muscles: { p: ['Ombros'], s: ['Tríceps'] },
        alts: [{ id: 'ib3-64', name: 'Desenvolvimento máquina', machineId: 64 }, { id: 'ib3-5', name: 'Desenvolvimento articulado', machineId: 5 }] },
      { id: 'ib4', name: 'Elevação lateral', sets: 3, reps: '12–15', machineId: null, muscles: { p: ['Ombros'], s: [] },
        alts: [{ id: 'ib4-26', name: 'Elevação lateral máquina', machineId: 26 }] },
      { id: 'ib5', name: 'Face pull', sets: 3, reps: '12–15', machineId: 89, muscles: { p: ['Ombros'], s: ['Costas'] },
        alts: [{ id: 'ib5-55', name: 'Crucifixo inverso no voador', machineId: 55 }] },
      { id: 'ib6', name: 'Rosca direta', sets: 3, reps: '10–12', machineId: null, muscles: { p: ['Bíceps'], s: [] },
        alts: [{ id: 'ib6-61', name: 'Rosca Scott máquina', machineId: 61 }] },
      { id: 'ib7', name: 'Tríceps pulley', sets: 3, reps: '10–12', machineId: 89, muscles: { p: ['Tríceps'], s: [] } },
    ],
  },
  {
    id: 'C',
    name: 'Treino C',
    subtitle: 'Quadríceps e glúteo',
    exercises: [
      { id: 'ic1', name: 'Agachamento goblet ou livre', sets: 3, reps: '8–10', machineId: null, muscles: { p: ['Quadríceps'], s: ['Glúteos'] },
        alts: [{ id: 'ic1-25', name: 'Agachamento livre na gaiola', machineId: 25 }, { id: 'ic1-20', name: 'Agachamento no Smith', machineId: 20 }] },
      { id: 'ic2', name: 'Búlgaro', sets: 3, reps: '8–10', machineId: null, muscles: { p: ['Quadríceps'], s: ['Glúteos'] },
        alts: [{ id: 'ic2-78', name: 'Avanço articulado', machineId: 78 }] },
      { id: 'ic3', name: 'Leg press (pés médios/baixos)', sets: 3, reps: '10–12', machineId: 19, muscles: { p: ['Quadríceps'], s: ['Glúteos'] },
        alts: [{ id: 'ic3-90', name: 'Leg press horizontal', machineId: 90 }] },
      { id: 'ic4', name: 'Cadeira extensora', sets: 3, reps: '10–12', machineId: 52, muscles: { p: ['Quadríceps'], s: [] } },
      { id: 'ic5', name: 'Abdução na cadeira', sets: 3, reps: '15–20', machineId: 50, muscles: { p: ['Glúteos'], s: [] } },
      { id: 'ic6', name: 'Panturrilha', sets: 3, reps: '12–15', machineId: 12, muscles: { p: ['Panturrilha'], s: [] },
        alts: [{ id: 'ic6-17', name: 'Panturrilha sentada', machineId: 17 }] },
    ],
  },
  {
    id: 'D',
    name: 'Treino D',
    subtitle: 'Ombros e braços (opcional)',
    optional: true,
    exercises: [
      { id: 'id1', name: 'Remada unilateral (opcional)', sets: 3, reps: '10–12', machineId: null, muscles: { p: ['Costas'], s: ['Bíceps'] } },
      { id: 'id2', name: 'Elevação lateral', sets: 3, reps: '12–15', machineId: null, muscles: { p: ['Ombros'], s: [] },
        alts: [{ id: 'id2-26', name: 'Elevação lateral máquina', machineId: 26 }] },
      { id: 'id3', name: 'Crucifixo inverso', sets: 3, reps: '12–15', machineId: 55, muscles: { p: ['Ombros'], s: ['Costas'] },
        alts: [{ id: 'id3-66', name: 'Crucifixo inverso no multi voador', machineId: 66 }] },
      { id: 'id4', name: 'Rosca martelo', sets: 3, reps: '10–12', machineId: null, muscles: { p: ['Bíceps'], s: [] } },
      { id: 'id5', name: 'Tríceps francês', sets: 3, reps: '10–12', machineId: 89, muscles: { p: ['Tríceps'], s: [] } },
    ],
  },
];

export const PROFILES = {
  'isalmasiero@gmail.com': { title: 'Academia da Isa', workouts: ISA_WORKOUTS },
};
const DEFAULT_PROFILE = { title: 'Academia do Gui', workouts: DEFAULT_WORKOUTS };

export function profileFor(email) {
  return PROFILES[String(email || '').trim().toLowerCase()] || DEFAULT_PROFILE;
}
