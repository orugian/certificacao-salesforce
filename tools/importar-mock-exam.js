#!/usr/bin/env node
/*
 * Converte o banco "Platform Administrator Mock Exam" (JSON extraído do HTML original)
 * para o esquema do simulador e valida o resultado.
 *
 * Uso:
 *   node tools/importar-mock-exam.js                 # lê platform-administrator/banco/fonte/platform-admin-mock-exam.json
 *   node tools/importar-mock-exam.js caminho.html    # extrai `const SETS=` de um HTML e atualiza a fonte JSON
 *   node tools/importar-mock-exam.js --check         # valida sem gravar
 *
 * Gera:
 *   platform-administrator/banco/questoes.js   (window.BANCO, window.BANCO_META)
 *   platform-administrator/banco/simulados.js  (window.SIMULADOS)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const DIR = path.join(RAIZ, 'platform-administrator');
const FONTE = path.join(DIR, 'banco', 'fonte', 'platform-admin-mock-exam.json');
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const htmlArg = args.find(a => a.endsWith('.html'));

// Carrega a configuração do exame (mesmo arquivo que o navegador usa).
global.window = {};
require(path.join(DIR, 'exame.js'));
const EXAME = global.window.EXAME;
const DOMS = EXAME.dominios;

// Tópico (nº do domínio de origem) -> domínio oficial (ordem do Exam Guide).
const POR_NOME = Object.fromEntries(DOMS.map(d => [d.nomeEn.toLowerCase(), d]));

let SETS;
if (htmlArg) {
  const html = fs.readFileSync(htmlArg, 'utf8');
  const m = html.match(/const SETS=(\{.*\});\s*$/m);
  if (!m) { console.error('Não encontrei `const SETS=` no HTML.'); process.exit(1); }
  SETS = JSON.parse(m[1]);
  if (!CHECK) fs.writeFileSync(FONTE, JSON.stringify(SETS));
} else {
  SETS = JSON.parse(fs.readFileSync(FONTE, 'utf8'));
}

const erros = [], avisos = [];

// Justificativas por alternativa (PT-BR): banco/fonte/porque/S<n>.json -> { id: { porque: [...], revisar? } }
const DIR_PORQUE = path.join(DIR, 'banco', 'fonte', 'porque');
const PORQUE = {};
if (fs.existsSync(DIR_PORQUE)) {
  for (const f of fs.readdirSync(DIR_PORQUE).filter(f => f.endsWith('.json'))) {
    try { Object.assign(PORQUE, JSON.parse(fs.readFileSync(path.join(DIR_PORQUE, f), 'utf8'))); }
    catch (e) { erros.push(`porque/${f}: JSON inválido (${e.message})`); }
  }
}
const revisar = [];

// Correções editoriais sobre a fonte (banco/fonte/correcoes.json, chave "<simulado>#<id>").
const ARQ_CORR = path.join(DIR, 'banco', 'fonte', 'correcoes.json');
const CORR = fs.existsSync(ARQ_CORR) ? JSON.parse(fs.readFileSync(ARQ_CORR, 'utf8')) : {};
let corrigidas = 0;
const corrigidasLista = [];
for (const [chave, c] of Object.entries(CORR)) {
  if (chave.startsWith('_')) continue;
  const [s, n] = chave.split('#');
  const q = SETS[s] && SETS[s].questions.find(x => String(x.id) === n);
  if (!q) { erros.push(`correcoes.json: ${chave} não existe na fonte`); continue; }
  // Explicação reescrita sem objetivos herda os do item original (mantém domínio e tópico).
  if (c.explanation !== undefined && !/Detailed Objective/.test(c.explanation)) {
    const objs = (q.explanation.match(/\n*<b>Objective:<\/b>[^\n]*\n<b>Detailed Objective:<\/b>[^\n]*/) || [''])[0];
    c.explanation = c.explanation.trim() + '\n\n' + objs.trim();
  }
  for (const k of ['text', 'options', 'answer', 'explanation']) if (c[k] !== undefined) q[k] = c[k];
  const pid = `PA-S${s}-${n.padStart(2, '0')}`;
  // porque: lista completa, ou objeto { letra: texto } que substitui só essas alternativas.
  if (Array.isArray(c.porque)) PORQUE[pid] = { porque: c.porque };
  else if (c.porque) {
    const letras = Object.keys(q.options).sort();
    const base = (PORQUE[pid] && PORQUE[pid].porque || []).slice();
    for (const [l, t] of Object.entries(c.porque)) base[letras.indexOf(l)] = t;
    PORQUE[pid] = { porque: base };
  }
  if (PORQUE[pid]) delete PORQUE[pid].revisar; // a correção resolve a nota de revisão
  if (c.motivo) corrigidasLista.push({ id: pid, motivo: c.motivo });
  corrigidas++;
}
const limpar = s => String(s).replace(/<\/?[a-z][^>]*>/gi, '').replace(/\s+\n/g, '\n').trim();
const NUM_ESCRITO = { one: 1, two: 2, three: 3, four: 4 };
// Alternativas que referenciam outras pelo texto ou posição não podem ser embaralhadas.
const DEPENDE_ORDEM = /\b(all|none|both) of the (above|options|answers)\b|\b(options?|answers?|choices?) [A-E]\b|^\s*[A-E]\s*(and|&|,)\s*[A-E]\b/i;

const BANCO = [];
const SIMULADOS = [];
const vistos = new Map();

for (const setId of Object.keys(SETS).sort((a, b) => a - b)) {
  const set = SETS[setId];
  const ids = [];
  for (const q of set.questions) {
    const topico = set.topics[q.topic];
    const dom = topico && POR_NOME[topico.title.toLowerCase()];
    const ref = `S${setId}#${q.id}`;
    if (!dom) { erros.push(`${ref}: tópico ${q.topic} sem domínio correspondente`); continue; }

    // Enunciado: remove a instrução "Choose N answers." (o simulador mostra a contagem).
    let enunciado = limpar(q.text);
    const instr = enunciado.match(/\n?\s*\(?Choose (\d|one|two|three|four) answers?\.?\)?\s*$/i);
    if (instr) enunciado = enunciado.slice(0, instr.index).trim();

    const letras = Object.keys(q.options).sort();
    const gabarito = [].concat(q.answer);
    for (const g of gabarito) if (!q.options[g]) erros.push(`${ref}: gabarito ${g} não existe nas alternativas`);
    const multi = Array.isArray(q.answer);
    if (multi && gabarito.length < 2) erros.push(`${ref}: resposta múltipla com só uma correta`);
    if (instr) {
      const n = +instr[1] || NUM_ESCRITO[instr[1].toLowerCase()];
      if (n !== gabarito.length) erros.push(`${ref}: enunciado pede ${n}, gabarito tem ${gabarito.length}`);
    }
    if (letras.length < 3) erros.push(`${ref}: menos de 3 alternativas`);

    // Explicação: separa os objetivos (viram metadados) do texto explicativo.
    const exp = String(q.explanation || '');
    const objDet = (exp.match(/<b>Detailed Objective:<\/b>\s*([^\n<]+)/) || [])[1];
    const objDom = (exp.match(/<b>Objective:<\/b>\s*([^\n<]+)/) || [])[1];
    if (objDom && objDom.trim().toLowerCase() !== dom.nomeEn.toLowerCase()) erros.push(`${ref}: objetivo "${objDom}" diverge do tópico "${dom.nomeEn}"`);
    const task = objDet && dom.tasks.find(t => objDet.trim().toLowerCase().startsWith(t.en.toLowerCase().replace(/\.$/, '')));
    if (!task) erros.push(`${ref}: objetivo detalhado não mapeado: "${objDet}"`);
    const explicacao = exp
      .replace(/\n*<b>Objective:<\/b>[^\n]*/g, '')
      .replace(/\n*<b>Detailed Objective:<\/b>[^\n]*/g, '')
      .replace(/<(?!\/?b>)[^>]+>/g, '')
      .trim();
    if (explicacao.length < 40) avisos.push(`${ref}: explicação curta (${explicacao.length} caracteres)`);

    const alternativas = letras.map(l => ({ texto: limpar(q.options[l]), correta: gabarito.includes(l) }));
    const id = `PA-S${setId}-${String(q.id).padStart(2, '0')}`;
    const pq = PORQUE[id];
    if (!pq) avisos.push(`${id}: sem justificativas por alternativa`);
    else if (!Array.isArray(pq.porque) || pq.porque.length !== alternativas.length) erros.push(`${id}: ${pq.porque ? pq.porque.length : 0} justificativas para ${alternativas.length} alternativas`);
    else {
      pq.porque.forEach((t, i) => {
        if (typeof t !== 'string' || t.trim().length < 30) erros.push(`${id}: justificativa ${letras[i]} vazia ou curta demais`);
        else alternativas[i].porque = t.replace(/<[^>]+>/g, '').trim();
      });
      if (pq.revisar) revisar.push({ id, nota: String(pq.revisar).trim() });
    }
    const chave = enunciado.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (vistos.has(chave)) erros.push(`${ref}: enunciado duplicado de ${vistos.get(chave)}`);
    vistos.set(chave, id);

    const item = {
      id, dominio: dom.id, task: task ? task.codigo : '', tipo: multi ? 'multipla' : 'unica',
      enunciado, alternativas, explicacao, lang: 'en', fonte: `platform-admin-mock-exam S${setId}#${q.id}`,
    };
    if (multi) item.selecionar = gabarito.length;
    if (alternativas.some(a => DEPENDE_ORDEM.test(a.texto))) item.fixarOrdem = true;
    BANCO.push(item);
    ids.push(id);
  }

  // Cada simulado fixo precisa seguir as cotas oficiais por domínio.
  const cont = {};
  for (const id of ids) { const d = BANCO.find(q => q.id === id).dominio; cont[d] = (cont[d] || 0) + 1; }
  for (const d of DOMS) if ((cont[d.id] || 0) !== d.cota) avisos.push(`Simulado ${setId}: D${d.id} tem ${cont[d.id] || 0}, cota ${d.cota}`);
  if (ids.length !== EXAME.questoes) avisos.push(`Simulado ${setId}: ${ids.length} questões (esperado ${EXAME.questoes})`);
  SIMULADOS.push({ id: `S${setId}`, nome: `Simulado ${setId}`, questoes: ids });
}

const porDominio = {}, porTask = {};
for (const q of BANCO) { porDominio[q.dominio] = (porDominio[q.dominio] || 0) + 1; porTask[q.task] = (porTask[q.task] || 0) + 1; }
for (const d of DOMS) for (const t of d.tasks) if (!porTask[t.codigo]) avisos.push(`Tópico ${t.codigo} (${t.nome}) sem questões`);

const multiplas = BANCO.filter(q => q.tipo === 'multipla').length;
const comPorque = BANCO.filter(q => q.alternativas.every(a => a.porque)).length;
console.log(`Questões: ${BANCO.length} · múltipla resposta: ${multiplas} · ordem fixa: ${BANCO.filter(q => q.fixarOrdem).length} · com justificativa por alternativa: ${comPorque}`);
if (corrigidas) console.log(`Correções editoriais aplicadas: ${corrigidas} (banco/fonte/correcoes.json)`);
if (revisar.length) console.log(`Gabaritos sinalizados para revisão: ${revisar.length} (ver docs/02-revisao-gabarito.md)`);
console.log('Por domínio:', DOMS.map(d => `D${d.id} ${porDominio[d.id] || 0}`).join(' · '));
console.log(`Simulados: ${SIMULADOS.length}`);
avisos.forEach(a => console.log('AVISO  ' + a));
erros.forEach(e => console.log('ERRO   ' + e));
if (erros.length) { console.error(`\n${erros.length} erro(s). Nada foi gravado.`); process.exit(1); }
if (CHECK) { console.log('\nOK (--check: nada gravado).'); process.exit(0); }

const META = { gerado: new Date().toISOString(), total: BANCO.length, multiplas, porDominio, guia: EXAME.guia };
fs.writeFileSync(path.join(DIR, 'banco', 'questoes.js'),
  `/* Banco ${EXAME.nome} — gerado por tools/importar-mock-exam.js. NÃO EDITE À MÃO. */\n` +
  `window.BANCO_META = ${JSON.stringify(META)};\nwindow.BANCO = ${JSON.stringify(BANCO)};\n`);
fs.writeFileSync(path.join(DIR, 'banco', 'simulados.js'),
  `/* Simulados fixos — gerado por tools/importar-mock-exam.js. NÃO EDITE À MÃO. */\n` +
  `window.SIMULADOS = [\n${SIMULADOS.map(s => '  ' + JSON.stringify(s)).join(',\n')}\n];\n`);
const cel = t => t.replace(/\|/g, '/').replace(/\n/g, ' ');
const md = ['# Revisão de gabarito', '',
  'Gerado por `tools/importar-mock-exam.js`. Não edite à mão.', '',
  '## Pendentes', '',
  'Notas `revisar` em `banco/fonte/porque/*.json`: o gabarito original foi mantido e as justificativas o seguem. Confira na documentação oficial e, se confirmar o problema, registre a correção em `banco/fonte/correcoes.json`.', '',
  ...(revisar.length ? ['| Questão | Observação |', '| --- | --- |', ...revisar.map(r => `| ${r.id} | ${cel(r.nota)} |`)] : ['Nenhum item pendente.']), '',
  '## Corrigidas', '',
  'Correções aplicadas a partir de `banco/fonte/correcoes.json`. O arquivo original do banco não é alterado.', '',
  ...(corrigidasLista.length ? ['| Questão | O que foi corrigido |', '| --- | --- |', ...corrigidasLista.map(r => `| ${r.id} | ${cel(r.motivo)} |`)] : ['Nenhuma.']), ''];
fs.writeFileSync(path.join(DIR, 'docs', '02-revisao-gabarito.md'), md.join('\n'));
console.log('\nGravado: banco/questoes.js, banco/simulados.js e docs/02-revisao-gabarito.md');
