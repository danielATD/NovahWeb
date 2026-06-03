# NovahWeb — Micro-Agencia de Páginas Web

## Proyecto
- **Marca:** Novah
- **Dominio:** novahweb.com
- **Modelo:** Páginas web profesionales para negocios locales desde $150 USD
- **Stack:** HTML/CSS/JS, Framer, Vanilla CSS, diseño premium
- **Equipo:** 2 fundadores (técnico + comercial)

## Contexto del Negocio
- Micro-agencia que vende y entrega páginas web a negocios tradicionales (restaurantes, barberías, clínicas, coaches, inmobiliarias)
- Captación por Meta Ads → WhatsApp → propuesta → pago → entrega
- Competidor principal: LulabTech (lulabtech.com) - Panamá
- Documentos de estrategia en: novah_estrategia_parte1.md, parte2.md, parte3.md

## Principios de Diseño
- Mobile-first siempre
- Diseño premium: gradientes, microanimaciones, tipografía moderna (Inter, DM Sans, Plus Jakarta Sans)
- Anti-genérico: cada página debe sentirse custom, no template
- Espaciado generoso = percepción de lujo
- Hero cinematográfico con CTA claro
- WhatsApp como canal de conversión principal

## Convenciones de Código
- Vanilla CSS (no Tailwind salvo que se pida)
- HTML semántico con SEO integrado
- Variables CSS para design tokens
- Responsive con media queries estándar
- Imágenes optimizadas (WebP cuando sea posible)

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
- Generate HTML design from description → invoke /design-html
- Design consultation for brand/visual → invoke /design-consultation
- Landing page performance report → invoke /landing-report
