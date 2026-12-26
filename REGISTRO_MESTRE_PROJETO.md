# REGISTRO MESTRE DO PROJETO — MÁRCIO ROGÉRIO CONSULTORIA IMOBILIÁRIA

**Domínio Oficial:** [https://marciorjcorretor.com.br](https://marciorjcorretor.com.br)  
**Corretor & Avaliador:** Márcio Rogério — CRECI-PR F 59.138  
**WhatsApp Oficial:** `+55 (41) 99108-0293`  
**Hospedagem:** Hostinger (Conta `u972226577`, Software WordPress ID `31563824`)  
**Data da Gravação deste Registro:** 20 de Novembro de 2026 — 19:10  
**Status do Projeto:** 100% Operacional, Validado ao Vivo e Sem Pendências  

---

## 1. RESUMO EXECUTIVO DO SISTEMA EM PRODUÇÃO

O ecossistema web de Márcio Rogério é composto por um WordPress de alta performance na Hostinger, operando com cabeçalho canônico unificado de 8 itens, gaveta móvel padronizada, zero ruído visual, zero áudio indesejado e arquitetura modular de alta velocidade baseada em MU-Plugins (`wp-content/mu-plugins/`):

1. **Página Início (`/`):** Hero moderno, Vitrine Dinâmica em Grade 3×3 (9 imóveis), seção de Soluções com links atualizados, parceiros oficiais homologados, Serra Gaúcha e canais de contato.
2. **Página Comprar (`/comprar/`):** Hero, benefícios, vitrines parceiras oficiais (Homer e QuintoAndar) com logos em alta definição e links diretos, Grade Dinâmica 3×3 conectada ao banco de dados e nova seção de contato focada em compra, venda e locação.
3. **Página Empreendimentos (`/empreendimentos/`):** Catálogo dinâmico com filtros em tempo real (27 UFs, Cidades, Bairros, Incorporadoras, Estágio da Obra e Faixa de Preço), cards compactos e selos construtivos.
4. **Páginas Individuais de Empreendimentos (`/empreendimento/[slug]/`):** Template `single-empreendimento.php` com galeria interativa, Lightbox, vídeo YouTube, Tour 360° e card de atendimento WhatsApp exclusivo para o empreendimento.
5. **Páginas Individuais de Imóveis Avulsos (`/imovel/[slug]/`):** Template `single-imovel.php` com galeria de alta resolução, ficha técnica completa, diferenciais e contato direto via WhatsApp.
6. **Página Vender/Alugar (`/vender/`):** Template `page-vender.php` simplificado com foco em conversão: 2 caminhos diretos (cadastro QuintoAndar ou consultoria personalizada com Márcio Rogério).
7. **Página Soluções (`/solucoes/`):** Template `page-solucoes.php` totalmente reformulado, com linguagem comercial clara em 2 frentes: Financiamento Imobiliário (Loft & Sprint) e Garantia Locatícia sem Fiador (Loft/ Fiança Aluguel), com total conformidade ética.
8. **Página Investir (`/investir/`):** Simulador inteligente multirregional de investimentos imobiliários cobrindo Paraná (Curitiba & Litoral), São Paulo, Santa Catarina e Serra Gaúcha, com métricas de rentabilidade e projeção patrimonial.
9. **Página Sobre (`/sobre/`):** Apresentação institucional de credibilidade, foto real oficial, histórico de atuação, princípios e atendimento.
10. **Página Serras Gaúchas (`/serras-gauchas/`):** Apresentação especializada do mercado de Gramado e Canela.

---

## 2. REGISTRO HISTÓRICO CONSOLIDADO DAS ATUALIZAÇÕES (20/11/2026)

### A. Unificação Arquitetural do Cabeçalho e Correção do Item "INVESTIR"
* **Diagnóstico da Causa Raiz:** O WordPress nativo (usado na Home e em Serras Gaúchas) exibia o Menu ID 3 com 8 itens. No entanto, as páginas customizadas (`/comprar/`, `/empreendimentos/`, `/vender/`, `/solucoes/`, `/investir/`, `/sobre/`, etc.) utilizavam blocos de `<header>` e gaveta mobile duplicados e estáticos, criados com apenas 7 itens antes da página de investimentos existir. Ao navegar para qualquer uma dessas páginas, o item **INVESTIR** desaparecia do HTML.
* **Componente Compartilhado (`header-nav.php`):**
  - Criado o arquivo mestre: `wp-content/mu-plugins/templates/header-nav.php`.
  - Centralizada a lista canônica rigorosa de **8 itens** em desktop e mobile:
    1. `INÍCIO` (`/`)
    2. `COMPRAR` (`/comprar/`)
    3. `EMPREENDIMENTOS` (`/empreendimentos/`)
    4. `SERRAS GAÚCHAS` (`/serras-gauchas/`)
    5. `VENDER/ALUGAR` (`/vender/`)
    6. `SOLUÇÕES` (`/solucoes/`)
    7. **`INVESTIR`** (`/investir/`)
    8. `SOBRE` (`/sobre/`)
* **Destaque Ativo Dinâmico:**
  - O item **INVESTIR** recebe o destaque dourado (`color: var(--color-gold-dark, #806648); font-weight: 700;` e `class="is-current"`) **exclusivamente** na rota `/investir/`. Nas demais páginas, mantém o estilo padrão idêntico aos outros itens.
* **Gaveta Mobile (`#mrDrawer`):**
  - Unificada para todos os templates, com backdrop desfocado, botão de fechamento acessível e CTA direto para WhatsApp.
* **Substituição nos 8 Templates do Projeto:**
  - `page-comprar.php`
  - `page-empreendimentos.php`
  - `page-investir.php`
  - `page-sobre.php`
  - `page-solucoes.php`
  - `page-vender.php`
  - `single-empreendimento.php`
  - `single-imovel.php`

---

### B. Reformulação da Seção de Contato na Página COMPRAR (`/comprar/`)
* **Seção de Fundo Azul-Escuro:**
  - Novo título: **"Quer encontrar ou anunciar um imóvel?"**
  - Novo texto de apoio: **"Conte comigo para buscar seu próximo imóvel ou para ajudar no cadastro e na divulgação do seu imóvel para venda ou locação."**
  - Novo botão dourado: **"Conversar pelo WhatsApp"**
  - Preservados o link direto para o WhatsApp oficial e o layout responsivo (lado a lado no desktop, empilhado com conforto no mobile).

---

### C. Reformulação Integral da Página de Soluções (`/solucoes/`)
* **Novo Template Especializado:** `wp-content/mu-plugins/templates/page-solucoes.php`, roteado via `mr-page-solucoes.php` (backup original do Elementor mantido intacto no banco de dados).
* **Conformidade Ética e Comercial:**
  - Removidos superlativos não comprovados ("melhores soluções", "aprovação garantida", "menores taxas do mercado").
  - Removidas menções a serviços jurídicos e consórcios sem oferta ativa.
  - Delimitado com precisão o papel do corretor como orientador e acompanhante qualificado.
* **Estrutura em Duas Frentes Claras:**
  - **Financiamento Imobiliário:** Parcerias com Loft e Sprint, simulação comparativa e acompanhamento personalizado até a liberação do crédito.
  - **Garantia Locatícia sem Fiador (Loft/ Fiança Aluguel):** Aluguel rápido e sem fiador para o inquilino; segurança e garantia de recebimento para o locador conforme condições contratuais.
  - Seções de transparência, esclarecimento de dúvidas e botões segmentados de WhatsApp.

---

### D. Criação da Página de Investimentos Imobiliários (`/investir/`)
* **Nova Rota:** `https://marciorjcorretor.com.br/investir/`.
* **Simulador Multirregional:** Cobre Curitiba e Litoral Paranaense, São Paulo (Capital e Interior), Santa Catarina (Balneário Camboriú e Itapema) e Serra Gaúcha (Gramado e Canela).
* **Métricas Financeiras Inteligentes:** Rentabilidade por locação tradicional vs. temporada, estimativa de ganho de capital, payback e projeção de patrimônio em 1, 3, 5 e 10 anos.
* **Roteador:** `wp-content/mu-plugins/mr-page-investir.php`.

---

### E. Atualização das Marcas e Vitrines Homologadas (Homer e QuintoAndar)
* **Substituição da Logomarca "Broker":**
  - Removida a marca Broker.
  - Inserida a logomarca oficial da **HOMER**, com fundo transparente recortado profissionalmente (`homer-logo-transparente.png`).
  - Link oficial da vitrine: `https://marciorogerio.homer.com.br`.
* **Atualização da Logomarca QuintoAndar:**
  - Atualizada com o arquivo vetorial de alta definição fornecido (`quintoandar-logo-oficial.png`).
  - Link oficial da vitrine: `http://quin.to/kz7hpvsf`.
* **Presença:** Aplicadas na página inicial (`/`) e na página de compras (`/comprar/`).

---

### F. Correção de Layout no Cabeçalho Desktop (Serra Gaúcha)
* **Linha Única sem Quebras:** Implementada trava CSS (`mr-header-desktop-single-line`) garantindo que "SERRAS GAÚCHAS" permaneça rigorosamente em linha única no desktop, com espaçamento equilibrado entre todos os 8 itens.
* **Redirecionamento de Botão:** O botão da seção de soluções na Home foi ajustado para direcionar corretamente à página de compras (`/comprar/`).

### G. Otimização Completa de Responsividade Mobile e Correção de Gaveta/Rodapés
* **Eliminação de Vazamento do Menu Lateral e Scroll Horizontal:** O drawer mobile (`#mrDrawer`) foi isolado fora do contêiner `<header>`, removendo o conflito com `backdrop-filter` que gerava largura excedente de 320px no viewport móvel. Adicionada regra global `html, body { overflow-x: hidden !important; max-width: 100vw !important; }` e transição CSS com `transform: translateX(100%)` e `visibility: hidden; pointer-events: none;` quando fechado, impedindo qualquer vazamento lateral ao arrastar a tela.
* **Correção do Espaço Vazio no Card Azul de `/comprar/`:** Ajustada a propriedade `.mrc-contact-text` no mobile para `flex: 0 0 auto !important; min-height: auto !important;`, eliminando o comportamento do Flexbox em coluna onde `flex-basis: 540px` forçava 540px de altura vertical vazia. O botão WhatsApp agora se ajusta em largura total centralizada no mobile.
* **Modernização da Vitrine de Imóveis no Mobile:** Os botões "Ver Empreendimentos" e "Ver Comprar / Alugar" agora empilham verticalmente em largura total (100%), eliminando o aperto e quebras desajeitadas. As abas de filtro ("Todos", "Empreendimentos", "Imóveis Vender/Alugar") foram transformadas em uma barra moderna de rolagem horizontal por pílulas arredondadas (estilo Airbnb/Booking), sem quebrar em múltiplas linhas.
* **Ocultação de Controles de Vídeo do YouTube no Mobile:** Em telas móveis (`<= 900px`), o iframe de vídeo de fundo do YouTube é ocultado via CSS, exibindo instantaneamente a imagem fotográfica de alta resolução em escala de cobertura, eliminando botões e barras de controle nativas do YouTube sobrepostas ao título.
* **Equalização dos Rodapés e Limpeza de Links Desnecessários:** No rodapé da Home, foram removidos os links sem destino ("A Perspectiva de Marcio" e "Carta Mensal do Consultor"), eliminada a tag `<li>` vazia residual e reduzidos os espaçamentos verticais de `64px` para `36px/24px`. Nas páginas Sobre, Comprar, Investir e individuais de imóveis, o espaçamento foi equalizado para leitura confortável em smartphones.
* **Padronização da Ordem do Menu Mobile:** A ordem dos links na gaveta móvel da página inicial foi sincronizada exatamente com o cabeçalho desktop (com o item "Investir" posicionado na 7ª posição, antes de "Sobre").

---

## 3. MATRIZ DE ROTAS E STATUS DAS PÁGINAS EM PRODUÇÃO

| Rota | Descrição | Itens no Menu | Item INVESTIR | Status HTTP | Template |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `/` | Página Inicial | 8 | Presente | 200 OK | WordPress / Elementor (Tema) |
| `/comprar/` | Compra de Imóveis & Vitrines | 8 | Presente | 200 OK | `templates/page-comprar.php` |
| `/empreendimentos/` | Catálogo & Filtros Dinâmicos | 8 | Presente | 200 OK | `templates/page-empreendimentos.php` |
| `/serras-gauchas/` | Hub Serra Gaúcha | 8 | Presente | 200 OK | WordPress / Elementor (Tema) |
| `/vender/` | Vender / Alugar Imóvel | 8 | Presente | 200 OK | `templates/page-vender.php` |
| `/solucoes/` | Financiamento & Garantia Locatícia | 8 | Presente | 200 OK | `templates/page-solucoes.php` |
| `/investir/` | Simulador de Investimentos | 8 | Presente (Ativo) | 200 OK | `templates/page-investir.php` |
| `/sobre/` | Perfil & Credenciais | 8 | Presente | 200 OK | `templates/page-sobre.php` |
| `/empreendimento/*` | Páginas de Empreendimentos | 8 | Presente | 200 OK | `templates/single-empreendimento.php` |
| `/imovel/*` | Páginas de Imóveis Avulsos | 8 | Presente | 200 OK | `templates/single-imovel.php` |

---

### I. Correção do Alinhamento e Box-Sizing da Gaveta Mobile na Página Soluções (/solucoes/)
* **Causa do Problema:** Ao contrário das outras páginas onde o Elementor ou resets locais aplicavam ox-sizing: border-box, na página customizada /solucoes/ o container .uichemy-header-1__drawer estava herdando o padrão content-box. Por ter width: 100% somado a padding: 28px 24px, sua largura totalizava 100% + 48px. Com posicionamento 
ight: 0, a gaveta expandia 48px para a esquerda fora da viewport do celular, cortando o início de todos os textos (ex: 'Nov' de 'Novas perspectivas', 'Iníc' de 'Início', 'Sol' de 'Soluções').
* **Solução Canônica Aplicada:**
  * **Box-Sizing Estrito e Universal:** Adicionado ox-sizing: border-box !important no cabeçalho e gaveta compartilhada (header-nav.php), no CSS global (mr-home-vitrine-3x3.php) e no reset do template (page-solucoes.php).
  * **Trava de Largura Máxima:** Fixado max-width: min(400px, 100vw) com overflow-x: hidden e left: auto !important, garantindo que a gaveta nunca ultrapasse a largura da tela em nenhum modelo de smartphone.
  * **Remoção de Scripts Redundantes:** Eliminados os scripts inline legados que tentavam reinicializar o menu nos templates individuais, centralizando 100% da lógica e eventos no header-nav.php.

---

### J. Responsividade Total do Simulador de Investimento (/investir/) para Celular e Desktop
* **Causa do Problema:**
  * O grid do simulador não possuía regras para dispositivos móveis (< 640px) e os campos de formulário (.inv-field-group) estavam forçando 2 e 3 colunas em telas de 360-390px com minmax(140px, 1fr).
  * As tabelas internas continham min-width: 460px, e a ausência de min-width: 0 nos containers do CSS Grid fazia o grid esticar a página para 500px+, causando transbordamento horizontal que cortava a lateral direita dos cards 1 (Mercado) e 2 (Imóvel & Pagamento).
* **Solução Canônica Aplicada:**
  * **Empilhamento de Campos no Celular:** Em telas < 640px, os campos de formulário passam automaticamente para 1 coluna (grid-template-columns: 1fr !important;), proporcionando 100% de largura para 'Perfil do Imóvel', 'Estratégia', 'Forma de Pagamento' e 'Moeda', sem aperto nem cortes de texto.
  * **Trava de Largura e Zero Transbordamento:** Adicionado min-width: 0 !important; max-width: 100% !important; no grid e em todos os cards, além de overflow-x: hidden no html e ody.
  * **Painel de Resultados (KPIs) 2x2:** No celular, os indicadores são dispostos em uma grade simétrica de 2 colunas (
epeat(2, minmax(0, 1fr))), com tipografia proporcional e sem quebras estranhas.
  * **Botões de Horizonte e Cenários Adaptativos:**
    * Horizonte (1 ano, 3 anos, 5 anos, 10 anos) ajustado para grade de 4 colunas em 100% da largura.
    * Cenários de Valorização ajustados para grade 2x2 perfeitamente simétrica.
  * **Tabelas com Rolagem Interna Suave:** Containers .inv-table-wrap com ox-sizing: border-box, bordas arredondadas e overflow-x: auto isolado, permitindo navegação táctil sem afetar a largura da página.
  * **Desktop 100% Preservado:** Em computadores (≥ 980px / 1280px), o layout mantém as 2 colunas amplas com os parâmetros à esquerda e resultados/gráficos em tempo real à direita.

---

### K. Vitrine da Home (5 Cards "EM BREVE") e Empreendimento Temple Batel — GT Building
* **Vitrine da Página Inicial (`mr-home-vitrine-3x3.php`) e `/comprar/` (`page-comprar.php`):**
  * Adicionado suporte nativo ao campo `_mri_em_breve` em `mr-imoveis-avulsos-cpt.php` (checkbox **"Modo EM BREVE"** no WP Admin).
  * Os 5 imóveis antigos (`714, 715, 716, 717, 718`) foram marcados com `_mri_em_breve = '1'`, exibindo apenas um cartão limpo com o aviso **EM BREVE**.
* **Empreendimento Temple Batel — GT Building (`/empreendimentos/temple-batel-gt-building/`):**
  * Cadastrado no CPT `empreendimento` usando o mesmo template visual de `sonatta-home-club-atr-incorporadora` (`single-empreendimento.php`), 100% editável no painel do WordPress.
  * Extraídas e publicadas 19 imagens reais do e-book em PDF para a Biblioteca de Mídia do WordPress (14 fotos de galeria + 3 plantas de 34/48/54 m² + 2 implantações Térreo/Ático), além de todo o conteúdo completo (Manifesto, Talentos, Localização Batel, Certificação GBC, Pay-Per-Use, Raio-X AR, Gestão Suyts e 15 diferenciais técnicos).
  * Posicionado na 4ª posição da Vitrine 3×3 da Home (`mr_home_vitrine_slots_v1`).

---

### L. Empreendimento Amáz — GT Building (`/empreendimentos/amaz-gt-building/`) e Atualização da Vitrine
* **Empreendimento Amáz — GT Building:**
  * Cadastrado no CPT `empreendimento` usando o template canônico `single-empreendimento.php` (modelo Sonatta Home Club), 100% editável pelo painel do WordPress.
  * Extraídas e publicadas **34 imagens** do e-book em PDF de 77 páginas para a Biblioteca de Mídia (23 renders de fachada, áreas comuns e apartamentos + 11 plantas/implantações), além de todo o conteúdo (Torres Manoa e Samaúma, 45 unidades de 177 a 414 m², Talentos, Localização Champagnat, Projeto REDD+ Manoa / 4.500 t CO₂, certificações Fitwel e GBC, conforto acústico Akkerman, automação, segurança Haganá e 15 diferenciais técnicos).
* **Vitrine 3×3 da Home (`mr_home_vitrine_slots_v1`):**
  * Posição 5 (ao lado do **Temple Batel**) preenchida com o **Amáz — GT Building**.
  * Demais 4 posições (6 a 9) mantidas com o aviso **EM BREVE**.

---

## 4. DIRETRIZES DE INFRAESTRUTURA E MANUTENÇÃO

1. **Cron Job Permanente na Hostinger:**
   - UID: `PpCe5tof5Y`
   - Comando: `/usr/bin/php /home/u972226577/domains/skyblue-pony-434387.hostingersite.com/public_html/cron/processar_emails.php`
   - Horário: `*/5 * * * *`
   - **REGRA CRÍTICA:** Nunca excluir, pausar ou alterar este cron job.
2. **Componente de Navegação Mestre:**
   - Qualquer futura alteração em links, nomes de menus ou estrutura do cabeçalho deve ser feita exclusivamente em:
     `wp-content/mu-plugins/templates/header-nav.php`.
   - Isso garante que todas as páginas customizadas do site sejam atualizadas simultaneamente e de forma consistente.
3. **Caches da Hospedagem:**
   - Após qualquer intervenção de código, purgar o LiteSpeed Cache via WordPress (`litespeed_purge_all`) e o cache de borda (CDN) da Hostinger via API (`DELETE /api/hosting/v1/accounts/u972226577/websites/marciorjcorretor.com.br/cache/clear`).

---

---

## M. Reestruturação Regional, Hero Configurável, Blog e Alinhamento de Menu/Rodapé (2026-11-28)

### 1. Hero Section da Home (`mr-home-hero-config.php`)
- **Correção do Overlay Azul (CSS):** Substituição da sobreposição fixa por variáveis CSS (`--mr-hero-overlay-rgb` e `--mr-hero-overlay-alpha: 0.52`), permitindo ajuste limpo de cor e opacidade no painel administrativo sem conflito com a tag `<img>` no editor visual, além de melhorar a nitidez da imagem de fundo mantendo contraste para o texto branco.
- **Texto Objetivo:** Substituição da expressão `"CINEMATOGRAFIA EXCLUSIVA"` por `"ANÁLISE DE MERCADO E APRESENTAÇÃO DETALHADA"`.
- **Painel no WP Admin (`Capa da Home (Hero)`):** Criado menu administrativo para alternar livremente entre 5 modos de exibição com seletor da Biblioteca de Mídia: **Foto única**, **Vídeo único**, **Carrossel de Fotos**, **Carrossel de Vídeos** e **Carrossel Misto (Fotos + Vídeos)**, além de controle de cor e opacidade do overlay azul.

### 2. Menu Superior e Rodapé Alinhados (`header-nav.php`, `mr-home-vitrine-3x3.php` e templates internos)
- **Menu de 9 itens em linha única no desktop (+ drawer mobile):** `Início`, `Comprar`, `Empreendimentos`, `Litoral do PR` (`/litoral-do-pr/`), `Vender/Avaliar` (`/vender/`), `Soluções`, `Investir`, `Blog` (`/blog/`), `Sobre` + botão CTA `Vamos Conversar`.
- **Remoção de Serras Gaúchas:** Item removido do menu e redirecionamento **301** configurado de `/serras-gauchas/` para `/litoral-do-pr/` (e `/conteudo/` para `/blog/`) via `mr-page-litoral-and-blog.php`.
- **Rodapés Padronizados:** Todos os templates (`mr-home-vitrine-3x3.php`, `page-litoral.php`, `page-blog.php`, `single-blog.php`, `page-solucoes.php`, `page-sobre.php`, `page-comprar.php`, `page-vender.php`, `page-empreendimentos.php`, `page-investir.php`) alinhados com os mesmos links de navegação e dados oficiais: **Marcio Rogério — Consultoria Imobiliária**, **CRECI PR | 59.138-F**, WhatsApp `+55 (41) 99108-0293` e e-mail `marciorogerio.corretor@gmail.com`.

### 3. Reestruturação da Home e Páginas Internas
- **Foco Regional (Curitiba e Litoral do PR):** Seção da Home (`dby5mmz`) convertida de Serras Gaúchas para **Litoral do Paraná**, direcionando para `/litoral-do-pr/`.
- **Parceiros Exclusivos em `/solucoes/`:** Cards/logos de parceiros removidos da Home (`bbuzood`) e consolidados exclusivamente na seção **Parceiros que facilitam seus planos** dentro de `page-solucoes.php` (**QuintoAndar**, **Loft**, **Sprint** e **Homer**).
- **Blog na Home e Página `/blog/`:** No lugar dos parceiros na Home (`bbuzood`), foi inserida a prévia dinâmica dos **3 artigos mais recentes** (`post_type = 'post'`) com botão *"Ver todos os artigos"* para `/blog/`. Criados os templates `page-blog.php` e `single-blog.php`, roteamento dedicado no `.htaccess` (contornando diretório legado `/blog/`) e 3 artigos-modelo publicados no WordPress.
- **Página `/sobre/` (`page-sobre.php`):** Texto institucional atualizado para tom direto, consultivo e transparente, focado em Curitiba e Litoral do Paraná, com `CRECI PR | 59.138-F`.

---

**Fim do Registro Mestre.** O projeto encontra-se estável, com alta velocidade de carregamento, responsividade completa e documentação consolidada.

---

## 3. REGISTRO DE LANÇAMENTO — ATLÂN (GT BUILDING) & VITRINE DA HOME (28/11/2026)

### A. Empreendimento Atlân — GT Building (`/empreendimentos/atlan-gt-building/`)
- **Incorporadora:** GT Building.
- **Localização:** Rua Alexandre Gutierrez, 739 e Rua Saint' Hilaire, 149 — Batel / Água Verde, Curitiba - PR (250m da Praça do Japão, 500m do Clube Curitibano e 800m do Pátio Batel).
- **Fase:** Lançamento / Em Obras.
- **Estrutura:** 60 unidades exclusivas distribuídas em 2 torres (Torre Manacá e Torre Tangará) em 8 pavimentos.
- **Tipologias e Metragens:**
  - Apartamentos Tipo: 105 m² a 126 m² privativos (2 a 3 suítes, 2 a 3 vagas).
  - Apartamentos Garden: 184 m² a 224 m² privativos (133 m² a 159 m² internos + terraço privativo de 51 m² a 65 m²).
  - Coberturas Duplex: 235 m² a 284 m² privativos (172 m² a 201 m² cobertos + terraço descoberto de 34 m² a 98 m²).
- **Sustentabilidade Pioneira & Conceito Climability®:**
  - Carbono Zero: 100% das emissões de carbono da construção compensadas (mais de 4.500 toneladas de CO₂ em parceria com a SPVS na Grande Reserva Mata Atlântica).
  - Certificações Internacionais: Selos Fitwel e GBC Condomínio.
- **Projetistas e Assinaturas de Prestígio:**
  - Projeto Arquitetônico: Ricardo Amaral Arquitetos Associados.
  - Projeto de Interiores: Arquitetare (Elaine Zanon & Claudia Machado).
  - Paisagismo: Cardim Arquitetura Paisagística.
  - Consultoria de Sustentabilidade: Forte Desenvolvimento Sustentável.
  - Garagens: Garage Plan.
  - Luminotécnico: Kompor.
  - Segurança: Haganá.
- **Área de Lazer e Diferenciais:** Piscina Coberta Aquecida, Piscinas Externas (adulto e infantil com solarium), Salão de Festas, Espaço Gourmet com Varanda, Academia/Fitness, Brinquedoteca, Miniquadra com arquibancada, Pet Place, Boulevard central arborizado, Horta colaborativa e Fire Place.
- **Imagens e Plantas Extraídas:** 24 arquivos de mídia em alta resolução otimizados e hospedados permanentemente no WordPress (`wp-content/uploads/2026/11/atlan/`).
- **Template Utilizado:** `single-empreendimento.php` padronizado de altíssimo padrão, 100% responsivo com carrossel interativo, lightbox em tela cheia, galeria de plantas e CTA personalizado para o WhatsApp do corretor Márcio Rogério.

### B. Atualização da Vitrine Dinâmica da Página Inicial (`Início`)
- **Fileira 1 (Posições 1, 2 e 3):**
  - Posição 1: Temple Batel — GT Building (`/empreendimentos/temple-batel-gt-building/`)
  - Posição 2: Amáz — GT Building (`/empreendimentos/amaz-gt-building/`)
  - Posição 3: **Atlân — GT Building** (`/empreendimentos/atlan-gt-building/`) *(substituindo o antigo aviso de Em Breve ao lado do Amáz)*
- **Fileiras 2 e 3 (Posições 4 a 9):**
  - Mantidas como **"EM BREVE"**, preservando o espaço para os futuros empreendimentos e imóveis que o corretor adicionar.
