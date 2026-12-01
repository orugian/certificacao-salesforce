# Revisão de gabarito

Gerado por `tools/importar-mock-exam.js`. Não edite à mão.

## Pendentes

Notas `revisar` em `banco/fonte/porque/*.json`: o gabarito original foi mantido e as justificativas o seguem. Confira na documentação oficial e, se confirmar o problema, registre a correção em `banco/fonte/correcoes.json`.

Nenhum item pendente.

## Corrigidas

Correções aplicadas a partir de `banco/fonte/correcoes.json`. O arquivo original do banco não é alterado.

| Questão | O que foi corrigido |
| --- | --- |
| PA-S1-06 | Lightning Sync é legado e não está disponível para novas implementações. A questão passou a cobrar a solução atual de sincronização com Outlook/Exchange: Einstein Activity Capture. |
| PA-S1-20 | Com 7 milhões de registros, a resposta dependia da versão da API: o Data Loader documenta até 5 milhões pela Bulk API, e acima disso a Salesforce indica parceiros. O volume passou a 3 milhões e o enunciado exige ferramenta gratuita da Salesforce, deixando o Data Loader inequívoco. |
| PA-S2-02 | First Name não é obrigatório no objeto User, e a alternativa correta omitia campos que são obrigatórios (time zone, locale, idioma e codificação de e-mail). A alternativa C passou a listar exatamente os campos obrigatórios. |
| PA-S2-33 | Lightning Sync é legado. A questão passou a cobrar o que o Einstein Activity Capture sincroniza com o Microsoft Exchange (eventos e contatos). |
| PA-S3-11 | Usuários externos de verdade recebem licenças e perfis de Experience Cloud, não um perfil interno clonado. O cenário passou a tratar de auditores internos temporários, mantendo o conceito cobrado (Minimum Access clonado com leitura). |
| PA-S4-44 | A afirmação de que a linha de comando do Data Loader só roda no Windows está desatualizada: versões recentes incluem o modo batch também para macOS. A alternativa D passou a afirmar o que é verdade em qualquer sistema (automação por linha de comando). |
| PA-S5-11 | Enhanced Lists e a permissão 'Mass Edits from Lists' são configurações do Salesforce Classic e não têm efeito no Lightning Experience, que a questão cita. A questão passou a cobrar as condições reais para editar vários registros de uma list view no Lightning. |
| PA-S5-20 | Duas das três respostas esperadas não atendiam ao requisito: o Path não fica no page layout, e uma nova página não ativada não esconde nada dos vendedores. Só a visibilidade do componente por filtro esconde o Path da equipe de vendas e o mantém para os outros departamentos. A questão passou a ter uma única resposta. |
| PA-S5-44 | Uma Dynamic Action só esconde o botão Delete na record page; a exclusão continuaria possível por list views, API e Data Loader, então ela não garante o requisito 'ninguém pode excluir'. O enunciado passou a pedir o que a Dynamic Action de fato faz: esconder o botão na página. |
| PA-S5-60 | Um dependent picklist só filtra os valores disponíveis de Close Reason; não obriga o preenchimento quando a oportunidade é fechada. A questão passou a ter uma única resposta: a validation rule. |
| PA-S6-03 | Uma sharing rule para um Manager Group atende ao gestor de um usuário específico, não do dono de cada registro, o que exigiria uma regra por funcionário. A alternativa C passou a descrever o compartilhamento de cada avaliação com o Managers group do funcionário, que atende ao requisito. |
| PA-S6-55 | Desde Spring '25 o Flow Builder também orquestra aprovações em várias etapas, o que tornava a alternativa D defensável. A alternativa D passou a ser Process Builder, que não pode mais ser usado para automação nova, deixando o Approval Process como única resposta. |
| PA-S2-07 | Na fonte, as alternativas, o gabarito e a explicação foram copiados da questão 2#17 (case team / manual sharing) e não respondiam ao enunciado sobre ocultar o app de RH. |
