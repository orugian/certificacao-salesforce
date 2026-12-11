# Simulados de certificação Salesforce

**▶ Abrir o simulado Platform Administrator:** https://orugian.github.io/certificacao-salesforce/platform-administrator.html

Todas as certificações: https://orugian.github.io/certificacao-salesforce/

Ou offline: baixe o repositório (Code → Download ZIP), extraia e dê dois cliques em `index.html`.

Simuladores estáticos para estudar certificações Salesforce. Abrem com dois cliques em `index.html`, sem instalar nada e sem servidor, e funcionam offline. O progresso fica no navegador, com exportação e importação em JSON.

A estrutura e o motor vêm do projeto [simulados-aws-cloud-practitioner](https://github.com/orugian/simulados-aws-cloud-practitioner), adaptados para ler a configuração de cada certificação.

## Certificações

| Certificação | Abrir | Status |
| --- | --- | --- |
| Salesforce Certified Agentforce Specialist (AI-201) | [`agentforce-specialist.html`](agentforce-specialist.html) | 10 simulados · 651 questões |
| Salesforce Certified Platform Administrator | [▶ Simulado online](https://orugian.github.io/certificacao-salesforce/platform-administrator.html) · [`platform-administrator.html`](platform-administrator.html) | 6 simulados · 360 questões |

## Agentforce Specialist (AI-201)

Cada simulado tem 60 questões pontuadas e cinco experimentais, em 105 minutos. O corte de 72% equivale a 44 acertos de 60. As questões são de escolha única, com enunciados em inglês. O gabarito comentado está em português nas provas autorais e em inglês nas provas importadas. [Guia oficial Spring ’26](https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1)

O simulador oferece quatro provas autorais (Simulados 1 a 4), duas importadas de `exam.html`, duas variantes autorais dessas provas importadas e duas autorais de nível avançado. As Variantes do HTML 1 e 2 repetem, item a item, o objetivo do guia e o tipo de pergunta dos Simulados do HTML 1 e 2, com cenários e fatos novos. Os Simulados 3 e 4 seguem o formato e a dificuldade da prova real e as cotas por domínio do guia Spring ’26. Cada prova fixa tem um conjunto próprio. A prova aleatória sorteia questões do banco com as cotas dos seis domínios. A interface oferece estudo por tópico, caderno de erros e atividades práticas. O guia de preparação descreve os padrões da fonte e as revisões do gabarito. [Guia de preparação do AI‑201](agentforce-specialist/docs/01-escopo-oficial.md)

## Platform Administrator

**Formato da prova (Summer '25):** 60 questões pontuadas, mais até 5 não pontuadas, em 105 minutos. Aprovação com 68%. Escolha única e múltipla seleção.

| Domínio | Peso | Por simulado | No banco |
| --- | --- | --- | --- |
| 1. Configuration and Setup | 15% | 9 | 54 |
| 2. Object Manager and Lightning App Builder | 15% | 9 | 54 |
| 3. Sales and Marketing Applications | 10% | 6 | 36 |
| 4. Service and Support Applications | 10% | 6 | 36 |
| 5. Productivity and Collaboration | 10% | 6 | 36 |
| 6. Data and Analytics Management | 17% | 10 | 60 |
| 7. Automation | 15% | 9 | 54 |
| 8. Agentforce | 8% | 5 | 30 |
| **Total** | | **60** | **360** |

- **Banco:** 360 questões em inglês, como na prova, sendo 217 de escolha única e 143 de múltipla seleção. Cada alternativa tem uma justificativa em português dizendo por que está certa ou errada. Cada questão também traz a explicação original e o objetivo do guia (28 tópicos). Origem: `platform-admin-mock-exam.html`, convertido por `tools/importar-mock-exam.js`.
- **Interface e guias:** em português.

### O que o simulador faz

- **Modo prova:** 6 simulados fixos que não repetem questões entre si, mais uma prova aleatória sorteada nas cotas oficiais. Tem 105 minutos de relógio, que continuam correndo com a página fechada, e não mostra correção nem domínio até o envio. Dá para marcar questões, revisar antes de enviar, e a prova é enviada sozinha quando o tempo acaba.
- **Resultado:** percentual contra o corte de 68% e meta de treino de 80%, desempenho por domínio e por tópico, e gabarito comentado com filtros.
- **Modo estudo:** filtros por domínio, tópico e origem (todas, nunca respondidas, erradas), com correção imediata.
- **Domínios do exame:** pesos, pontos-chave por domínio e as 10 pegadinhas mais frequentes, com atalho para estudar cada domínio.
- **Caderno de erros:** refaz as questões erradas até você acertá-las.
- **Riscar alternativas:** botão direito, ou Shift + letra, como anotação pessoal.
- **Atalhos:** A–E escolhe, ← → navega, M marca e Enter responde no estudo.

## Estrutura

```
index.html                         hub das certificações
agentforce-specialist.html         simulador AI-201
platform-administrator.html        simulador (fica na raiz para abrir por file:// em qualquer navegador)
assets/app.js                      motor (genérico, lê window.EXAME)
assets/app.css, assets/fonts.css   visual e fontes auto-hospedadas
agentforce-specialist/
  exame.js                         escopo, domínios, referências e práticas do AI-201
  banco/questoes.js                questões dos dois simulados autorais iniciais
  banco/anexo.js                   questões importadas do exam.html e banco complementar
  banco/avancados.js               questões autorais dos dois simulados avançados
  banco/novos.js                   questões autorais dos Simulados 3 e 4
  banco/variantes.js               variantes autorais dos dois simulados do HTML
  banco/simulados.js               composição dos simulados fixos
  docs/01-escopo-oficial.md        guia de preparação, padrões da fonte e revisão do gabarito
platform-administrator/
  exame.js                         formato, domínios, pesos, cotas, tópicos, pontos-chave e pegadinhas
  banco/fonte/*.json               banco original extraído do HTML (fonte editável)
  banco/fonte/porque/S1..S6.json   justificativas por alternativa (PT-BR) e notas de revisão
  banco/fonte/correcoes.json       correções editoriais sobre o banco original (enunciado, alternativas, gabarito)
  banco/questoes.js                banco convertido (gerado; window.BANCO)
  banco/simulados.js               6 simulados fixos (gerado; window.SIMULADOS)
  docs/01-escopo-oficial.md        escopo, tópicos do guia e diretrizes de redação
  docs/02-revisao-gabarito.md      correções aplicadas ao banco original e itens pendentes (gerado)
tools/importar-mock-exam.js        converte e valida o banco
tools/servir.js                    servidor local opcional para testes
```

## Manutenção

```bash
node tools/importar-mock-exam.js                      # valida e regenera banco/questoes.js e banco/simulados.js
node tools/importar-mock-exam.js --check              # só valida
node tools/importar-mock-exam.js ~/Downloads/platform-admin-mock-exam.html   # reimporta de um HTML novo
```

O importador confere:

- gabarito e alternativas;
- quantidade pedida no enunciado contra o gabarito;
- duplicatas;
- uma justificativa por alternativa;
- mapeamento de cada questão para um dos 8 domínios e 28 tópicos;
- cotas por domínio em cada simulado.

Ele só grava quando não há erros.

### Nova certificação

1. Crie a pasta, por exemplo `platform-app-builder/`, com um `exame.js` no mesmo formato.
2. Gere o `banco/questoes.js` e o `banco/simulados.js`.
3. Copie `platform-administrator.html` para a raiz com o novo nome, troque os caminhos dos scripts e adicione a certificação ao hub. As páginas ficam na raiz e só carregam arquivos de subpastas; navegadores como o Safari podem restringir caminhos com `../` quando o arquivo é aberto direto do disco.

O motor não precisa mudar.

> Simulador de estudo independente. Não é afiliado à Salesforce.
