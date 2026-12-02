/* Cada conjunto fixo usa seus próprios itens do banco autoral. */
window.SIMULADOS = [
  { id: 'S1', nome: 'Simulado 1' },
  { id: 'S2', nome: 'Simulado 2' },
].map(simulado => ({
  ...simulado,
  questoes: window.BANCO.filter(q => q.id.startsWith('AI201-' + simulado.id + '-')).map(q => q.id),
}));
