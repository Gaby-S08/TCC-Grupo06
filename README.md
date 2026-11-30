<div align="center">

  <!-- Cabeçalho Institucional (Paleta: Verde Petróleo #0A2229 e Turquesa #2EC4B6) -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A2229,100:2EC4B6&height=210&section=header&text=Help!&fontSize=70&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Sistema%20Integrado%20de%20Gest%C3%A3o%20Patrimonial%2C%20Laborat%C3%B3rios%20e%20Manuten%C3%A7%C3%A3o%20T%C3%A9cnica&descAlignY=62&descSize=16" alt="Banner Institucional Help!" width="100%" />

  <br />

  <!-- Badges de Identificação Institucional e Tecnológica -->
  <p>
    <img src="https://img.shields.io/badge/Institui%C3%A7%C3%A3o-SENAI%20A.%20Jacob%20Lafer-0A2229?style=for-the-badge&logoColor=2EC4B6" alt="SENAI A. Jacob Lafer" />
    <img src="https://img.shields.io/badge/Arquitetura-Web%20%26%20PWA-2EC4B6?style=for-the-badge&logoColor=0A2229" alt="Web e PWA" />
    <img src="https://img.shields.io/badge/Stack-React%2019%20%7C%20TypeScript-0A2229?style=for-the-badge&logo=react&logoColor=2EC4B6" alt="React 19 e TypeScript" />
    <img src="https://img.shields.io/badge/Infraestrutura-Supabase%20%26%20PostgreSQL-2EC4B6?style=for-the-badge&logo=supabase&logoColor=0A2229" alt="Supabase e PostgreSQL" />
  </p>

  <br />

  <!-- Sumário Executivo de Navegação -->
  <p>
    <a href="#1-apresentacao-institucional-e-escopo-do-sistema"><strong>Apresentação Institucional</strong></a> &nbsp;•&nbsp;
    <a href="#2-especificacoes-funcionais-e-arquitetura-de-recursos"><strong>Especificações Funcionais</strong></a> &nbsp;•&nbsp;
    <a href="#3-infraestrutura-tecnologica-e-stack-de-desenvolvimento"><strong>Infraestrutura Tecnológica</strong></a> &nbsp;•&nbsp;
    <a href="#4-manual-operacional-e-diretrizes-de-utilizacao"><strong>Manual Operacional</strong></a> &nbsp;•&nbsp;
    <a href="#5-consideracoes-finais-e-creditos-da-equipe"><strong>Créditos da Equipe</strong></a>
  </p>

</div>

<br />

---

<br />

## 1. Apresentação Institucional e Escopo do Sistema

> *"Ativos em ordem. Laboratórios prontos. Manutenção acompanhada."*

O **Help!** é uma plataforma web responsiva, concebida sob o paradigma de **Progressive Web App (PWA)**, projetada para sistematizar e otimizar a governança patrimonial, a administração de ambientes educacionais e o fluxo de manutenção corretiva e preventiva em instituições de ensino. A solução consolida, em um único ecossistema digital, o inventário de equipamentos, a estruturação de laboratórios, o gerenciamento de solicitações técnicas e um canal oficial de interlocução entre o corpo docente e a equipe administrativa.

### 1.1. Contextualização do Problema e Proposta de Valor

Em ambientes acadêmicos e oficinas técnicas, o registro informal ou descentralizado de ocorrências de manutenção frequentemente acarreta a perda de rastreabilidade operacional — dificultando a identificação precisa do ativo comprometido, sua alocação física, o histórico de intervenções técnicas anteriores e a autoria da solicitação.

O **Help!** mitiga esse gargalo administrativo ao monitorar integralmente o ciclo de vida de cada atendimento, desde a abertura formal da ocorrência até a sua conclusão técnica, assegurando integridade documental, rastreabilidade imediata por meio de etiquetas **QR Code** e sincronização de dados em tempo real.

<br />

<div align="center">

| Parâmetro Institucional | Especificação Técnica e Organizacional |
| :--- | :--- |
| **Público-Alvo** | Docentes, técnicos de laboratório, coordenadores e equipe administrativa de instituições de ensino. |
| **Modelo de Distribuição** | Aplicação Web Responsiva com suporte nativo à instalação multiplataforma via **PWA** (*Progressive Web App*). |
| **Infraestrutura em Nuvem** | Arquitetura orientada a serviços com autenticação segura, banco de dados relacional e comunicação em tempo real. |
| **Vínculo Acadêmico** | Projeto tecnológico desenvolvido no âmbito institucional do **SENAI A. Jacob Lafer**. |

</div>

<br />

---

<br />

## 2. Especificações Funcionais e Arquitetura de Recursos

### 2.1. Módulos Operacionais da Plataforma

A arquitetura funcional do sistema foi segmentada em módulos interdependentes para atender às demandas operacionais e gerenciais da instituição:

| Módulo Funcional | Descrição Técnica e Finalidade Operacional |
| :--- | :--- |
| **Catálogo Patrimonial de Ativos** | Repositório centralizado para consulta e filtragem de equipamentos por nomenclatura, código de patrimônio ou ambiente físico associado. |
| **Governança de Laboratórios e Salas** | Estruturação hierárquica dos espaços físicos de ensino por departamento, identificação da sala e docente ou técnico responsável. |
| **Gestão de Chamados Técnicos** | Registro formal de ocorrências vinculado diretamente ao ativo e à sua unidade específica, contemplando prioridade, natureza do serviço, parecer descritivo e anexação de evidências fotográficas. |
| **Monitoramento e Histórico Contínuo** | Linha do tempo auditável de cada solicitação, permitindo o acompanhamento das etapas de atendimento e a troca de mensagens contextualizadas no próprio registro. |
| **Canal de Comunicação Institucional** | Sistema estruturado de mensagens diretas entre docentes e administração para alinhamentos operacionais, com suporte ao envio de arquivos e documentos. |
| **Central de Notificações Inteligentes** | Alertas automáticos na interface sobre a abertura de novas solicitações, respostas técnicas recebidas e atualizações de status operacional. |
| **Painel Gerencial e Indicadores (BI)** | Ambiente administrativo completo para governança de usuários, ativos, ambientes e ocorrências, apoiado por métricas de desempenho e gráficos analíticos. |
| **Emissão de Relatórios Executivos** | Recurso integrado para geração e exportação de relatórios visuais consolidados em formato **PNG** diretamente a partir do painel gerencial. |
| **Rastreabilidade via Etiquetas QR Code** | Geração, visualização e impressão de etiquetas QR Code exclusivas por equipamento. A leitura pública exibe apenas dados básicos de identificação, restringindo o histórico técnico a usuários autenticados. |
| **Conformidade Visual e Acessibilidade** | Suporte nativo à alternância dinâmica entre esquemas cromáticos claro (*Light Mode*) e escuro (*Dark Mode*), promovendo ergonomia visual. |

<br />

### 2.2. Taxonomia e Fluxo de Classificação de Ocorrências

Para padronizar a triagem técnica e estabelecer critérios objetivos de atendimento pela equipe de manutenção, os chamados são classificados sob três dimensões estruturais:

* **Estágios de Execução (Status):** `Em Andamento` &nbsp;|&nbsp; `Aguardando Peça` &nbsp;|&nbsp; `Concluído`
* **Níveis de Criticidade (Prioridade):** `Baixa` &nbsp;|&nbsp; `Média` &nbsp;|&nbsp; `Alta`
* **Tipologia de Intervenção (Serviço):** `Manutenção / Reparo` &nbsp;|&nbsp; `Troca de Peça` &nbsp;|&nbsp; `Calibração / Ajuste` &nbsp;|&nbsp; `Substituição Integral`

<br />

### 2.3. Matriz de Controle de Acesso e Perfis de Segurança

A governança de dados e a segregação de privilégios são aplicadas rigorosamente na camada de banco de dados por meio de políticas de segurança em nível de linha (*Row Level Security — RLS*):

| Perfil de Acesso | Escopo de Atribuições e Permissões do Sistema |
| :--- | :--- |
| **Docente / Usuário Padrão** | Consulta integral ao catálogo de ativos, abertura e monitoramento detalhado de suas próprias solicitações técnicas, interlocução direta com a administração e recebimento de notificações pertinentes à sua conta. |
| **Administração / Gestão Técnica** | Visão panorâmica de todas as ocorrências institucionais, atualização de status e pareceres técnicos, cadastro e manutenção de ativos, laboratórios e perfis docentes, além de acesso pleno aos indicadores gerenciais e exportação de relatórios. |

<br />

---

<br />

## 3. Infraestrutura Tecnológica e Stack de Desenvolvimento

O **Help!** foi desenvolvido sobre uma arquitetura moderna de engenharia de software web, priorizando tipagem estática rigorosa, alto desempenho de renderização, segurança de dados e escalabilidade:

| Camada Arquitetural | Tecnologias e Frameworks | Papel na Arquitetura da Solução |
| :--- | :--- | :--- |
| **Interface e Experiência (UI/UX)** | `React 19` · `TypeScript` · `Tailwind CSS 4` · `Radix UI` | Desenvolvimento de componentes acessíveis, responsivos e com integridade de tipos em tempo de compilação. |
| **Roteamento e Gerência de Estado** | `TanStack Start` · `TanStack Router` · `TanStack Query` | Orquestração de rotas *full-stack*, gerenciamento inteligente de cache e sincronização assíncrona de dados. |
| **Empacotamento e Servidor** | `Vite 8` · `Nitro` | Compilação otimizada de alta performance e execução eficiente de funções no lado do servidor. |
| **Visualização Analítica e Feedback** | `Lucide React` · `Recharts` · `Sonner` | Padronização iconográfica, renderização de gráficos estatísticos e emissão de notificações de sistema. |
| **Integridade e Validação de Dados** | `Zod` | Validação declarativa de esquemas, formulários e contratos de dados trafegados entre cliente e servidor. |
| **Backend, Banco e Armazenamento** | `Supabase Auth` · `PostgreSQL` · `Realtime` · `Storage` | Controle de identidade e autenticação, persistência relacional com políticas RLS, canais de atualização em tempo real e armazenamento seguro de anexos. |
| **Qualidade e Governança de Código** | `Vitest` · `Testing Library` · `ESLint` · `Prettier` · `Bun` | Execução de suítes de testes automatizados, padronização estática de código e gerenciamento ágil de dependências. |

<br />

---

<br />

## 4. Manual Operacional e Diretrizes de Utilização

### 4.1. Procedimento de Autenticação e Acesso

1. Acesse a URL institucional oficial da aplicação ou execute o atalho previamente instalado em seu dispositivo (**PWA**).
2. Insira suas credenciais institucionais (**endereço de e-mail** e **senha**) devidamente habilitadas pela administração, ou utilize a autenticação federada via **Google** (quando habilitada pela instituição).
3. Em caso de perda de credenciais, utilize o fluxo de recuperação de senha disponível na interface de acesso ou solicite suporte ao setor administrativo.

### 4.2. Protocolo de Abertura de Chamados Técnicos

1. No menu principal, acesse o **Catálogo de Ativos** e localize o equipamento desejado por meio dos filtros de pesquisa por nome, código patrimonial ou laboratório.
2. Acione o comando **Abrir chamado** no cartão ou na tela de especificações do equipamento.
3. Selecione a unidade específica do equipamento (quando aplicável), defina a **tipologia de intervenção** e o **nível de criticidade**.
4. Elabore uma descrição técnica clara da anomalia observada e, sempre que possível, anexe uma **evidência fotográfica** para subsidiar o diagnóstico da equipe técnica.
5. Submeta o registro e acompanhe as atualizações de status e pareceres diretamente pelo portal.

### 4.3. Interlocução Direta entre Docentes e Administração

* **Corpo Docente:** Acesse o módulo **Mensagens** para iniciar ou dar seguimento a uma tratativa direta com a equipe administrativa, com possibilidade de anexar documentos complementares.
* **Administração:** Utilize a caixa de entrada do painel administrativo para gerenciar as mensagens enviadas pelos professores, registrar respostas oficiais e anexar arquivos de retorno.

### 4.4. Inspeção Patrimonial Rápida via QR Code

* Utilize a câmera de qualquer dispositivo móvel para realizar a leitura da etiqueta **QR Code** fixada no equipamento.
* A interface pública apresentará imediatamente os dados básicos de identificação patrimonial (**nomenclatura, descrição técnica e quantitativo**). Para consultar o histórico completo de manutenções ou registrar uma nova ocorrência, basta autenticar-se no sistema.

### 4.5. Governança Administrativa e Extração de Relatórios

* Usuários investidos no perfil de **Administração** dispõem de privilégios para cadastrar novos ativos patrimoniais, estruturar laboratórios, gerenciar contas de docentes, atualizar o fluxo técnico dos chamados e exportar indicadores gerenciais em formato **PNG**.

<br />

> **Diretriz Técnica sobre Instalação (PWA) e Conectividade:**
> O **Help!** suporta instalação direta em estações de trabalho e dispositivos móveis por meio da funcionalidade *"Instalar aplicativo"* ou *"Adicionar à tela inicial"* do navegador. Por operar com sincronização contínua de banco de dados e notificações em tempo real, a plataforma exige conexão ativa com a internet para sua plena operação.

<br />

---

<br />

## 5. Considerações Finais e Créditos da Equipe

O desenvolvimento do **Help!** representa o resultado do comprometimento técnico, da colaboração interdisciplinar e da dedicação acadêmica de nossa equipe, com o propósito de entregar uma solução tecnológica robusta, segura e aderente às demandas operacionais do **SENAI A. Jacob Lafer**.

Manifestamos nossos sinceros agradecimentos aos docentes, orientadores e colaboradores institucionais que contribuíram com diretrizes técnicas, validações funcionais e suporte contínuo ao longo de todas as etapas de concepção, engenharia e documentação deste projeto.

<br />

<div align="center">

### Corpo Técnico e Autoria do Projeto

| Integrante da Equipe | Responsabilidade e Atuação Técnica |
| :--- | :--- |
| **Gabrielle Roseghini** | Engenharia e Desenvolvimento do Site |
| **Carlos Daniel** | Engenharia e Desenvolvimento do Site |
| **Alana Corso** | Arquitetura Documental e Especificação |
| **Mayle Ramos** | Arquitetura Documental e Especificação |

</div>

<br />

<!-- Rodapé Institucional (Paleta: Verde Petróleo #0A2229 e Turquesa #2EC4B6) -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2EC4B6,100:0A2229&height=120&section=footer" alt="Rodapé Institucional Help!" width="100%" />
