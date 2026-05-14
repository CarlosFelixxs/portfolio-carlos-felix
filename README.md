# Carlos Felix Portfolio

Portfólio unificado em desenvolvimento.

Esta base combina:

- a capa visual do repositório `Carlos-Felix`
- os projetos técnicos do repositório `portfolio-tech`

## Preview local

```powershell
python -m http.server 3000
```

Depois acesse:

```text
http://localhost:3000
```

## Estrutura

- `index.html`: home integrada
- `style.css`: identidade visual inicial baseada na capa
- `script.js`: relógio de São Paulo e animações de entrada
- `assets/eu.png`: imagem principal da capa
- `projetos/`: demos migradas do portfólio técnico

## Estado atual

- home bilíngue PT/EN com switch client-side
- projetos com demo, link de código, problema e decisão técnica
- LinkedIn e WhatsApp conectados como canais reais de contato
- preview validado em desktop e mobile no Browser/IAB
- teste automatizado básico para o dicionário de i18n

## Próximas etapas

- transformar a base em Vite + React + TypeScript
- revisar textos finais em PT/EN
- alinhar design das demos com a capa
- publicar em um novo repositorio GitHub
