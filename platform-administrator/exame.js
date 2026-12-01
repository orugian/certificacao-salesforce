/* Configuração da certificação Salesforce Certified Platform Administrator.
 * Lida pelo motor (assets/app.js) e pelo importador (tools/importar-mock-exam.js).
 * Fonte: Exam Guide oficial (Summer '25) e docs/01-escopo-oficial.md. */
window.EXAME = {
  codigo: 'platform-administrator',
  sigla: 'ADM',
  nome: 'Platform Administrator',
  nomeCompleto: 'Salesforce Certified Platform Administrator',
  guia: "Exam Guide · Summer '25",
  questoes: 60,          // questões pontuadas (a prova real soma até 5 não pontuadas)
  naoPontuadas: 5,
  duracaoMin: 105,
  corte: 68,             // nota de aprovação (versão em inglês)
  metaTreino: 80,        // meta de treino do simulador, separada do corte oficial
  chaveStorage: 'sf-platform-admin.v1',
  idiomaQuestoes: 'en',
  exameGuideUrl: 'https://trailhead.salesforce.com/credentials/administrator',
  refHosts: ['help.salesforce.com', 'trailhead.salesforce.com', 'developer.salesforce.com', 'admin.salesforce.com'],

  dominios: [
    {
      id: 1, nome: 'Configuração e setup', nomeEn: 'Configuration and Setup', peso: 15, cota: 9,
      tasks: [
        { codigo: '1.1', nome: 'Configurações da empresa', en: 'Describe the information found in the company settings' },
        { codigo: '1.2', nome: 'Configuração declarativa da interface', en: 'Distinguish and understand the administration of declarative configuration of the user interface (UI)' },
        { codigo: '1.3', nome: 'Gestão de usuários', en: 'Given a scenario, demonstrate the proper setup and maintenance of users.' },
        { codigo: '1.4', nome: 'Controles de segurança da org', en: 'Explain the various organization security controls' },
        { codigo: '1.5', nome: 'Perfis e permission sets', en: 'Given a scenario, determine the appropriate use of a custom profile or permission set' },
        { codigo: '1.6', nome: 'Modelo de compartilhamento', en: 'Given a user request scenario, apply the appropriate security controls' },
      ],
      pontos: [
        'Company Settings: ano fiscal padrão vs. customizado, business hours, feriados, locale e moedas. Advanced Currency Management não pode ser desativado depois de ligado.',
        'Usuários nunca são excluídos: congele (Freeze) para bloquear o login na hora e depois desative (Deactivate) para liberar a licença. Username é único em todas as orgs; e-mail pode repetir.',
        'Login hours e login IP ranges ficam no perfil. Setup Audit Trail mostra 180 dias de mudanças de configuração, nunca de dados.',
        'Camadas de acesso: OWD é a base; role hierarchy abre na vertical; sharing rules, teams e manual sharing abrem exceções laterais. Nada disso substitui CRUD ou FLS.',
        'Um perfil por usuário (de preferência Minimum Access); acessos extras via permission sets e permission set groups. Muting permission set só existe dentro de um grupo.',
        'Sharing rules miram roles, roles and subordinates ou public groups, nunca perfis ou filas.',
      ],
    },
    {
      id: 2, nome: 'Object Manager e Lightning App Builder', nomeEn: 'Object Manager and Lightning App Builder', peso: 15, cota: 9,
      tasks: [
        { codigo: '2.1', nome: 'Arquitetura de objetos e relacionamentos', en: 'Describe the standard object architecture and relationship model' },
        { codigo: '2.2', nome: 'Campos e page layouts', en: 'Explain how to create, delete, and customize fields and page layouts' },
        { codigo: '2.3', nome: 'Record types e processos de negócio', en: 'Given a scenario, determine how to create and assign page layouts, record types and business processes' },
      ],
      pontos: [
        'Master-detail: pai obrigatório, filho herda dono e compartilhamento, exclusão em cascata, até 2 por objeto e habilita Roll-Up Summary. Lookup não tem nada disso por padrão.',
        'Junction object = objeto custom com dois master-detail para modelar muitos-para-muitos; o primeiro master define visual e compartilhamento.',
        'Roll-Up Summary (COUNT, SUM, MIN, MAX) só em master-detail. Em lookup, agregação exige Flow.',
        'Record type controla valores de picklist e page layout por perfil. Em Lead, Opportunity, Case e Solution ele se apoia num business process (Sales/Support/Lead Process).',
        'Compact layout governa o highlights panel e a visão no celular. Dynamic Forms coloca campos e seções no App Builder com visibilidade condicional.',
        'Atribuição de Lightning page: org default < app default < app + record type < app + record type + perfil (o mais específico vence).',
      ],
    },
    {
      id: 3, nome: 'Aplicações de vendas e marketing', nomeEn: 'Sales and Marketing Applications', peso: 10, cota: 6,
      tasks: [
        { codigo: '3.1', nome: 'Processo de vendas', en: 'Given a scenario, identify the capabilities and implications of the sales process' },
        { codigo: '3.2', nome: 'Ferramentas de oportunidade', en: 'Given a scenario, apply the appropriate sales productivity features using opportunity tools' },
        { codigo: '3.3', nome: 'Leads e campanhas', en: 'Describe the capabilities of lead automation tools and campaign management' },
      ],
      pontos: [
        'Conversão de lead cria conta, contato e, opcionalmente, oportunidade. Campos custom só passam adiante com Lead Field Mapping.',
        'Lead Assignment Rules roteiam para usuários ou filas; Web-to-Lead captura leads de formulários.',
        'Path guia o usuário pelos estágios com campos-chave e Guidance for Success. Stage é operacional; Forecast Category (Pipeline, Best Case, Commit, Closed) é financeira.',
        'Products e price books: o standard price book precisa ter o produto antes de qualquer price book custom.',
        'Campanhas: hierarquia de até 5 níveis, Campaign Members com status configuráveis e flag Responded.',
      ],
    },
    {
      id: 4, nome: 'Aplicações de serviço e suporte', nomeEn: 'Service and Support Applications', peso: 10, cota: 6,
      tasks: [
        { codigo: '4.1', nome: 'Gestão de casos', en: 'Describe the capabilities of case management' },
        { codigo: '4.2', nome: 'Automação de casos', en: 'Given a scenario, identify how to automate case management' },
      ],
      pontos: [
        'Canais: Web-to-Case e Email-to-Case. On-Demand Email-to-Case dispensa agente instalado no servidor de e-mail.',
        'Uma fila pode ser dona do caso ou lead; os membros assumem o registro ao aceitá-lo (Accept).',
        'Assignment rules disparam na criação; na edição, só se a caixa de atribuição for marcada.',
        'Só uma regra ativa por tipo (assignment, escalation, auto-response) por objeto; as entradas são avaliadas de cima para baixo e a primeira que casa vence.',
        'Escalation rules reatribuem ou notificam quando o caso fica sem resolução, respeitando ou não as business hours. Entitlements e milestones medem SLAs.',
      ],
    },
    {
      id: 5, nome: 'Produtividade e colaboração', nomeEn: 'Productivity and Collaboration', peso: 10, cota: 6,
      tasks: [
        { codigo: '5.1', nome: 'Gestão de atividades', en: 'Describe the capabilities of activity management' },
        { codigo: '5.2', nome: 'Chatter', en: 'Describe the features of Chatter' },
        { codigo: '5.3', nome: 'Salesforce Mobile App', en: 'Describe the capabilities of Salesforce Mobile App' },
        { codigo: '5.4', nome: 'AppExchange', en: 'Identify use cases for AppExchange applications' },
      ],
      pontos: [
        'Task tem data de vencimento sem horário; Event tem início e fim. Ambos aparecem na Activity Timeline.',
        'Grupos do Chatter: público, privado, unlisted e broadcast only. Public Group é ferramenta de compartilhamento, não de colaboração.',
        'Feed Tracking é habilitado por objeto, com até 20 campos rastreados.',
        'Mobile: navegação pelo App Manager, Lightning pages por form factor (desktop vs. phone), compact layouts e quick actions.',
        'Managed packages recebem atualização do fornecedor e travam seus componentes; unmanaged são modelos sem atualização. Instale e teste em sandbox antes da produção.',
      ],
    },
    {
      id: 6, nome: 'Gestão de dados e analytics', nomeEn: 'Data and Analytics Management', peso: 17, cota: 10,
      tasks: [
        { codigo: '6.1', nome: 'Validação e qualidade de dados', en: 'Describe the capabilities and implications of the data validation tools' },
        { codigo: '6.2', nome: 'Importação, exportação e backup', en: 'Describe the considerations when importing, updating, transferring, mass deleting' },
        { codigo: '6.3', nome: 'Relatórios e report types', en: 'Describe the options available when creating or customizing a report or report type' },
        { codigo: '6.4', nome: 'Compartilhamento em relatórios', en: 'Describe the impact of the sharing model on reports' },
        { codigo: '6.5', nome: 'Dashboards', en: 'Describe the options available when creating and modifying dashboards' },
      ],
      pontos: [
        'Data Import Wizard: navegador, até 50 mil registros, objetos suportados (contas, contatos, leads, soluções, person accounts, custom) e aplica regras de duplicidade.',
        'Data Loader: aplicativo desktop via API, até 5 milhões de registros, todos os objetos, export, hard delete e linha de comando.',
        'Validation rules retornam TRUE quando o dado é inválido e valem em todas as vias: interface, Flow, API e Data Loader.',
        'Matching rule define como comparar; duplicate rule define a ação (bloquear ou permitir com alerta/relatório).',
        'Formatos: tabular, summary, matrix e joined (até 5 blocos). Bucket fields agrupam sem criar campo. Cross filters filtram por existência de filhos.',
        'Report type "A com B" é inner join; "A com ou sem B" preserva os pais sem filhos. Dashboard dinâmico roda como o usuário logado (5 na Enterprise, 10 na Unlimited).',
      ],
    },
    {
      id: 7, nome: 'Automação', nomeEn: 'Automation', peso: 15, cota: 9,
      tasks: [
        { codigo: '7.1', nome: 'Escolha da ferramenta de automação', en: 'Given a scenario, identify the appropriate automation solution' },
        { codigo: '7.2', nome: 'Flow', en: 'Describe capabilities and use cases for Flow' },
        { codigo: '7.3', nome: 'Approval process', en: 'Describe capabilities and use cases for the approval process' },
      ],
      pontos: [
        'Flow é a ferramenta declarativa padrão. Workflow Rules e Process Builder seguem rodando onde existem, mas não se criam novas: como resposta para automação nova, são distratores.',
        'Tipos: screen, record-triggered, schedule-triggered e autolaunched (subflow, chamado por outra automação ou ação de agente).',
        'Before-save (fast field updates) só altera o próprio registro e é o mais leve. After-save atualiza registros relacionados, envia e-mails e chama ações.',
        'Approval process quando há bloqueio do registro, cadeia formal de aprovadores e trilha de auditoria. Process entry criteria decide se pode submeter; step criteria decide se a etapa roda.',
        'Ações do approval: initial submission (ex.: travar e mudar status), por etapa e finais (approval, rejection, recall).',
      ],
    },
    {
      id: 8, nome: 'Agentforce', nomeEn: 'Agentforce', peso: 8, cota: 5,
      tasks: [
        { codigo: '8.1', nome: 'Casos de uso, segurança e troubleshooting', en: 'Describe the capabilities and use cases of Agentforce' },
        { codigo: '8.2', nome: 'Agent Builder: prompts e instruções', en: 'Explain how to maintain, update, or install prompts and instructions in Agent Builder' },
      ],
      pontos: [
        'Hierarquia: agente → tópicos (escopo do trabalho) → ações (o que ele executa). Einstein Copilot é o nome anterior da mesma tecnologia.',
        'Instruções do tópico dizem quando ativá-lo e incluem escopo negativo para evitar invocação indevida.',
        'Ações: standard, Flow (autolaunched, sem código) e Apex.',
        'O agente respeita permissões e visibilidade do usuário em que roda. Falha silenciosa costuma ser FLS ou CRUD faltando nesse usuário.',
        'Menor privilégio: permission set dedicado com o CRUD/FLS necessário, nunca Modify All Data. Teste no Conversation Preview do Agent Builder antes de ativar.',
      ],
    },
  ],

  // Distinções que a banca mais explora (docs/01-escopo-oficial.md, seção 4).
  pegadinhas: [
    ['Usuário que sai da empresa', 'Não existe excluir usuário: congele primeiro, reatribua e depois desative.'],
    ['OWD Public Read/Write', 'Abre o registro, mas não contorna FLS nem as permissões de objeto do perfil.'],
    ['Roll-Up Summary', 'Só em master-detail. Em lookup, use Flow.'],
    ['Alvo de sharing rule', 'Roles, roles and subordinates ou public groups. Nunca filas ou perfis.'],
    ['Automação nova', 'Flow. Workflow Rule e Process Builder não são resposta para criar algo novo.'],
    ['Assignment rule de caso', 'Dispara na criação; na edição só se a caixa de atribuição for marcada.'],
    ['Validation rule', 'Vale para interface, Flow, API e Data Loader, salvo exceção escrita na fórmula.'],
    ['Import Wizard vs. Data Loader', 'Até 50 mil, objeto suportado e regra de duplicidade: Wizard. Acima disso, outros objetos, agendamento ou hard delete: Data Loader.'],
    ['Cada gerente vê só o seu time', 'Dashboard dinâmico, atento ao limite da edição (5 na Enterprise).'],
    ['Agente sem permissão', 'Permission set dedicado com o mínimo necessário, nunca Modify All Data.'],
  ],
};
