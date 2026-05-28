# Software Design Document (SDD) - Landing Page High-Ticket

## 1. Visão Geral
Projeto: Landing Page Premium para **Studio Briefing Test** (Arquitetura e Interiores de Alto Padrão).
Objetivo: Captura de leads qualificados (High-Ticket) focados em projetos residenciais de luxo em São Paulo.

## 2. Identidade Visual e UI/UX
**Paleta de Cores:**
- **Primary (Fundo Escuro/Elegância):** Slate 900 (`#0F172A`)
- **Secondary (Contraste Suave):** Slate 800 (`#1E293B`)
- **Accent (Luxo/Sofisticação):** Champagne Gold (`#D4AF37`)
- **Textos:** Zinc 300 (`#D4D4D8`) para fundos escuros, Slate 900 para fundos claros.
- **Background Principal:** Gradiente suave de Slate 900 para Slate 950 para sensação de profundidade e luxo.

**Tipografia:**
- **Títulos (Display/Serif-like elegance):** Playfair Display (via Google Fonts ou similar, simulado via classe serif com ajustes finos).
- **Corpo do Texto (Sans-serif moderna):** Inter.

**Diretrizes de UX:**
- **Whitespace:** Altamente generoso (paddings de `py-24` ou `py-32`) para dar sensação de exclusividade.
- **Animações (Framer Motion):** Elementos surgem suavemente de baixo para cima (`fade-in-up`) ao entrar na viewport. 
- **Bordas:** Cantos retos (`rounded-none`) ou levíssimos (`rounded-sm`) para reforçar a ideia de arquitetura e precisão.

## 3. Arquitetura de Componentes
- `Navbar`: Fixa com blur suave (`backdrop-blur-md`), logo minimalista e botão de CTA principal ("Agendar Consultoria").
- `HeroSection`: Tipografia massiva e elegante, copy focada em exclusividade. Background usando gradiente CSS premium (sem imagens Unsplash).
- `Features/Services`: Grid assimétrico mostrando as especialidades (Projetos Residenciais, Interiores, Paisagismo). Uso de ícones Lucide React dourados.
- `Testimonials/Social Proof`: Depoimentos de clientes de alto padrão em cards minimalistas.
- `CTA Final`: Seção de alto impacto redirecionando para WhatsApp (conversão direta).

## 4. Copywriting (Tom de Voz)
- Exclusivo, autoritário, sofisticado.
- *Hero:* "A Essência do Luxo em Cada Detalhe. Arquitetura de elite em São Paulo."
- *Sub-hero:* "Transformamos espaços nobres em obras-primas atemporais. Atendimento sob medida para clientes exigentes."

## 5. Estrutura Técnica
- **Framework:** Vite + React 18 + TypeScript.
- **Estilização:** Tailwind CSS.
- **Componentes Base:** shadcn/ui.
- **Animações:** Framer Motion (`framer-motion`).
- **Roteamento:** React Router DOM.
- **Ícones:** Lucide React.
