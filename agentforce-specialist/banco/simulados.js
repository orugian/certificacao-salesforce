/* Cada conjunto fixo usa seus próprios itens, incluindo os experimentais da fonte. */
window.SIMULADOS = [
  { id: 'S1', nome: 'Simulado 1' },
  { id: 'S2', nome: 'Simulado 2' },
  { id: 'S3', nome: 'Simulado 3' },
  { id: 'S4', nome: 'Simulado 4' },
  { id: 'P1', nome: 'Simulado do HTML 1' },
  { id: 'P2', nome: 'Simulado do HTML 2' },
  { id: 'V1', nome: 'Variante do HTML 1' },
  { id: 'V2', nome: 'Variante do HTML 2' },
  { id: 'A1', nome: 'Simulado avançado 1', nivel: 'avancado' },
  { id: 'A2', nome: 'Simulado avançado 2', nivel: 'avancado' },
].map(simulado => ({
  ...simulado,
  questoes: window.BANCO.filter(q => q.simulado === simulado.id || q.id.startsWith('AI201-' + simulado.id + '-')).map(q => q.id),
}));
