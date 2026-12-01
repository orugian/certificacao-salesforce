# Escopo oficial: Salesforce Certified Platform Administrator

Base de conhecimento do simulador, consolidada a partir do levantamento feito para o projeto e do [Exam Guide oficial](https://trailhead.salesforce.com/credentials/administrator). Release de referência: **Summer '25**.

Os parâmetros numéricos ficam em [`../exame.js`](../exame.js). O motor e o importador leem esse arquivo, e este documento explica de onde eles vêm.

## 1. Formato da prova

| Item | Valor |
| --- | --- |
| Público | Administradores com pelo menos 6 meses de experiência em Sales, Service e Collaboration Clouds |
| Questões | 60 pontuadas + até 5 não pontuadas (até 65 no total), múltipla escolha ou múltipla seleção |
| Tempo | 105 minutos |
| Aprovação | 68% (inglês) · 65% (japonês) |
| Pré-requisitos | Nenhum |
| Aplicação | Supervisionada, em centro de testes ou remota |
| Consulta | Proibida |
| Custo | US$ 200 na inscrição e US$ 100 para refazer, mais impostos |
| Manutenção | Módulo anual de manutenção no Trailhead |

A Salesforce informa só aprovado/reprovado e o percentual por domínio. Não existe nota escalada, então o simulador mostra o percentual de acertos contra o corte de 68%.

## 2. Domínios e pesos

| # | Domínio | Peso | Questões por simulado (de 60) |
| --- | --- | --- | --- |
| 1 | Configuration and Setup | 15% | 9 |
| 2 | Object Manager and Lightning App Builder | 15% | 9 |
| 3 | Sales and Marketing Applications | 10% | 6 |
| 4 | Service and Support Applications | 10% | 6 |
| 5 | Productivity and Collaboration | 10% | 6 |
| 6 | Data and Analytics Management | 17% | 10 |
| 7 | Automation | 15% | 9 |
| 8 | Agentforce | 8% | 5 |

As cotas são o peso aplicado a 60 questões, arredondado para fechar em 60. Os 6 simulados importados já seguem exatamente essa distribuição.

## 3. Tópicos do guia (objetivos detalhados)

Cada questão do banco aponta para um destes objetivos (`task` no banco).

| Código | Objetivo (Exam Guide) |
| --- | --- |
| 1.1 | Describe the information found in the company settings |
| 1.2 | Distinguish and understand the administration of declarative configuration of the user interface (UI) |
| 1.3 | Given a scenario, demonstrate the proper setup and maintenance of users |
| 1.4 | Explain the various organization security controls |
| 1.5 | Given a scenario, determine the appropriate use of a custom profile or permission set using the various profile settings and permissions |
| 1.6 | Given a user request scenario, apply the appropriate security controls based on the features and capabilities of the Salesforce sharing model |
| 2.1 | Describe the standard object architecture and relationship model |
| 2.2 | Explain how to create, delete, and customize fields and page layouts on standard and custom objects, and know the implications of deleting fields |
| 2.3 | Given a scenario, determine how to create and assign page layouts, record types and business processes for custom and standard objects |
| 3.1 | Given a scenario, identify the capabilities and implications of the sales process |
| 3.2 | Given a scenario, apply the appropriate sales productivity features using opportunity tools |
| 3.3 | Describe the capabilities of lead automation tools and campaign management |
| 4.1 | Describe the capabilities of case management |
| 4.2 | Given a scenario, identify how to automate case management |
| 5.1 | Describe the capabilities of activity management |
| 5.2 | Describe the features of Chatter |
| 5.3 | Describe the capabilities of Salesforce Mobile App |
| 5.4 | Identify use cases for AppExchange applications |
| 6.1 | Describe the capabilities and implications of the data validation tools |
| 6.2 | Describe the considerations when importing, updating, transferring, mass deleting, exporting and backing up data |
| 6.3 | Describe the options available when creating or customizing a report or report type |
| 6.4 | Describe the impact of the sharing model on reports |
| 6.5 | Describe the options available when creating and modifying dashboards |
| 7.1 | Given a scenario, identify the appropriate automation solution based on the capabilities of the tool |
| 7.2 | Describe capabilities and use cases for Flow |
| 7.3 | Describe capabilities and use cases for the approval process |
| 8.1 | Describe the capabilities and use cases of Agentforce (use cases, when AI is appropriate, security, troubleshooting agent permissions) |
| 8.2 | Explain how to maintain, update, or install prompts and instructions in Agent Builder (light testing, conversation preview) |

## 4. Conteúdo por domínio

Os pontos-chave exibidos no simulador ficam em `exame.js` (`dominios[].pontos`). Resumo do que cada domínio cobra:

- **D1 · Configuration and Setup:** company settings (ano fiscal, business hours, locale, moedas e Advanced Currency Management, que é irreversível), políticas de senha e sessão, login hours e IP ranges no perfil, Setup Audit Trail (180 dias, só configuração), ciclo de vida do usuário (Freeze → Deactivate, nunca excluir), licenças (Salesforce, Salesforce Platform, Identity), modelo de compartilhamento em camadas (OWD → role hierarchy → sharing rules → teams/manual) e perfis vs. permission sets, permission set groups e muting.
- **D2 · Object Manager and Lightning App Builder:** lookup vs. master-detail vs. junction, roll-up summary, fórmulas cross-object, conversão de tipos de campo, record types, business processes, page layouts, compact layouts, Lightning pages, Dynamic Forms, ordem de atribuição de páginas e quick actions (object-specific vs. global).
- **D3 · Sales and Marketing Applications:** leads (conversão, field mapping, assignment rules, Web-to-Lead), oportunidades (stages, Path, forecast categories, products e price books), Enterprise Territory Management e campanhas (hierarquia, membros, status, ROI).
- **D4 · Service and Support Applications:** Web-to-Case, Email-to-Case e On-Demand, filas, assignment, auto-response e escalation rules, support processes, entitlements e milestones.
- **D5 · Productivity and Collaboration:** tasks e events, Chatter (tipos de grupo, usuários externos, feed tracking), Salesforce Mobile App e AppExchange (managed vs. unmanaged, sandbox antes de produção, security review).
- **D6 · Data and Analytics Management:** Data Import Wizard vs. Data Loader, soft e hard delete, matching e duplicate rules, validation rules, formatos de relatório, bucket fields, cross filters, custom report types ("com" vs. "com ou sem"), pastas e acesso, dashboards e dashboards dinâmicos.
- **D7 · Automation:** Flow como padrão (screen, record-triggered before/after-save, scheduled, autolaunched), legado (Workflow Rules e Process Builder: não se criam novos), ordem de execução, default automation user e approval processes (entry criteria, step criteria, ações, tipos de aprovador).
- **D8 · Agentforce:** agente → tópicos → ações, instruções (sistema, tópico com escopo negativo, ação), tipos de ação (standard, Flow, Apex), contexto de execução, menor privilégio e Conversation Preview.

## 5. Pegadinhas mais frequentes

Exibidas na tela inicial do simulador (`exame.js`, `pegadinhas`):

1. Usuários não são excluídos: congele e depois desative.
2. OWD Public Read/Write não contorna FLS nem CRUD.
3. Roll-Up Summary só em master-detail; em lookup, Flow.
4. Sharing rules miram roles, roles and subordinates ou public groups, nunca filas ou perfis.
5. Automação nova é Flow; Workflow Rule e Process Builder são distratores.
6. Assignment rule de caso dispara na criação, salvo a caixa marcada na edição.
7. Validation rules valem em interface, Flow, API e Data Loader.
8. Import Wizard até 50 mil e objetos suportados; Data Loader para o resto e hard delete.
9. Cada gerente vendo só o próprio time: dashboard dinâmico (limite 5 na Enterprise).
10. Agente sem permissão: permission set dedicado, nunca Modify All Data.

## 6. Diretrizes para novas questões

Para itens autorais adicionados ao banco:

- Cenário de negócio concreto (empresa, requisito de segurança, conformidade ou automação).
- Escolha única com 4 alternativas, ou múltipla com 5 alternativas e 2 a 3 corretas, informando quantas escolher.
- Distratores baseados em erros reais de candidatos: excluir usuário, propor Process Builder, roll-up em lookup, Modify All Data para agentes, OWD acima do FLS.
- Explicação com o motivo técnico da correta, por que cada distrator falha e o objetivo do guia (código da seção 3).

## 7. Pontos a conferir na documentação oficial

O levantamento original tinha alguns itens que pedem cuidado antes de virar questão:

- **Ordem de execução:** o levantamento listava "triggers Apex pós-commit" depois da gravação final. Na ordem oficial, before triggers rodam logo após os before-save flows e antes das validation rules customizadas, e after triggers rodam antes do commit. Para a prova de Admin, o essencial é: before-save flow antes das validation rules customizadas, e after-save flow depois do salvamento inicial.
- **Limites numéricos** (5 blocos em joined report, 20 campos em feed tracking, dashboards dinâmicos por edição) mudam entre releases. Confirme no Help da release vigente antes de cobrar o número exato.
