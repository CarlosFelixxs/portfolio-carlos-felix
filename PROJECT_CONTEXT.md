# Project Context: Carlos Felix Portfolio

Este arquivo existe para que qualquer nova conversa no Codex consiga continuar o trabalho sem depender do historico do chat original.

## Objetivo principal

Criar um novo portfolio profissional de Carlos Felix juntando dois repositorios existentes:

- `portfolio-tech`: contem os projetos tecnicos e estudos praticos.
- `Carlos-Felix`: contem a capa visual desejada para o portfolio.

A meta nao e apenas colar os dois projetos. A meta e transformar isso em um unico portfolio coerente, com visual premium, projetos reais, links corretos, narrativa profissional e pronto para ser publicado em um novo repositorio GitHub.

## Repositorios de origem

### portfolio-tech

Caminho local:

`C:\Users\Felix\Documents\Codex\2026-05-14\github-plugin-github-openai-curated-pode\portfolio-tech`

Origem GitHub:

`https://github.com/CarlosFelixxs/portfolio-tech`

Conteudo relevante:

- `meu-portfolio/index.html`
- `meu-portfolio/style.css`
- `meu-portfolio/script.js`
- `meu-portfolio/projetos/pulse-task`
- `meu-portfolio/projetos/clima-app`
- `meu-portfolio/projetos/kanban-app`
- `meu-portfolio/projetos/ai-studio`

Analise feita:

- E um portfolio tecnico valido como prova de estudo.
- Ainda tem cara simples/iniciante para divulgacao profissional forte.
- Pontos bons: projetos reais, DOM, localStorage, fetch/API, Drag and Drop, backend Node/Express, Ollama.
- Pontos fracos: textos muito didaticos, visual de landing de estudos, links incompletos, inconsistencias como card falando Gemini enquanto backend usa Ollama.

### Carlos-Felix

Caminho local:

`C:\Users\Felix\Documents\Codex\2026-05-14\github-plugin-github-openai-curated-pode\Carlos-Felix`

Origem GitHub:

`https://github.com/CarlosFelixxs/Carlos-Felix`

Conteudo relevante:

- `src/App.tsx`
- `src/index.css`
- `public/eu.png`
- `package.json`

Analise feita:

- Esse e o repo correto da capa que o usuario quer usar.
- E um app Vite + React + TypeScript + Tailwind.
- A capa tem visual mais forte: fundo escuro, imagem `eu.png`, nome "CARLOS.", grid minimalista, relogio de Sao Paulo, roles profissionais e estetica premium.
- A capa e uma boa primeira dobra, mas sozinha nao e portfolio completo.

## Repositorio clonado por engano

Tambem foi clonado:

`C:\Users\Felix\Documents\Codex\2026-05-14\github-plugin-github-openai-curated-pode\portifolio-ai`

Origem:

`https://github.com/CarlosFelixxs/portifolio-ai`

Esse repo nao deve ser usado daqui para frente. O usuario pediu para esquecer esse clone. Nao apagar sem pedido explicito, mas ignorar no trabalho.

## Novo projeto unificado

Novo diretorio criado:

`C:\Users\Felix\Documents\Codex\2026-05-14\github-plugin-github-openai-curated-pode\portfolio-carlos-felix`

Este e o projeto que deve ser trabalhado daqui para frente.

Estado atual:

- Criado como projeto separado para nao baguncar os repositorios originais.
- Git local inicializado com `git init`.
- Ainda nao ha commit inicial.
- Ainda nao foi criado repo GitHub remoto.
- Atualmente e uma primeira versao estatica, porque no ambiente Codex desta sessao nao havia `npm` disponivel para rodar Vite.

Arquivos principais atuais:

- `index.html`: home integrada inicial.
- `style.css`: identidade visual inicial inspirada na capa do `Carlos-Felix`.
- `script.js`: relogio de Sao Paulo e animacoes de entrada.
- `i18n.mjs`: dicionario PT/EN e normalizacao de idioma para o switch bilingue.
- `tests/i18n.test.mjs`: teste Node do dicionario de i18n.
- `assets/eu.png`: imagem principal migrada de `Carlos-Felix/public/eu.png`.
- `projetos/`: demos migradas do `portfolio-tech`.
- `.gitignore`
- `README.md`
- `PROJECT_CONTEXT.md`

## Preview local atual

O projeto foi servido em:

`http://localhost:3000`

Comando usado:

```powershell
python -m http.server 3000 --bind 127.0.0.1
```

Foi usado o Python embutido do Codex:

`C:\Users\Felix\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe`

Verificacoes feitas por HTTP:

- `http://127.0.0.1:3000` retornou `200`.
- `http://127.0.0.1:3000/style.css` retornou `200`.
- `http://127.0.0.1:3000/script.js` retornou `200`.
- `http://127.0.0.1:3000/assets/eu.png` retornou `200`.
- `http://127.0.0.1:3000/projetos/pulse-task/index.html` retornou `200`.
- `http://127.0.0.1:3000/projetos/kanban-app/index.html` retornou `200`.

Tentativa de Playwright:

- Falhou porque o Chromium do Playwright nao estava instalado no runtime.
- Nao considerar isso erro do projeto.

## Decisoes tomadas com o usuario

1. Criar um novo projeto separado para a fusao.
2. Nao alterar os repositorios originais como fonte.
3. Usar a capa do `Carlos-Felix` como direcao visual principal.
4. Usar os projetos do `portfolio-tech` como conteudo tecnico.
5. Nao fazer tudo de uma vez.
6. Trabalhar por etapas, validando no preview.
7. Usar skills/plugins adequados quando a fase pedir.
8. Antes de subir para GitHub, consolidar a experiencia local.
9. Depois que estiver pronto, criar um novo repo GitHub e fazer push.

## Skills e plugins

O usuario pediu explicitamente para usar skills/plugins quando fizer sentido.

Para trabalho visual/front-end, usar:

- `build-web-apps:frontend-app-builder`
- possivelmente `build-web-apps:frontend-testing-debugging`
- possivelmente `build-web-apps:react-best-practices` quando converter para React/Vite

Para GitHub, usar:

- plugin GitHub
- skill `github:github`
- quando for publicar, avaliar `github:yeet`

Foi mencionado `@superpowers`, mas essa ferramenta/plugin nao estava disponivel nesta sessao. Se aparecer em outra sessao, usar conforme capacidade real.

## Direcao tecnica recomendada

Fase atual e estatica apenas para preview rapido.

Direcao final recomendada:

- Transformar `portfolio-carlos-felix` em Vite + React + TypeScript.
- Usar a stack do `Carlos-Felix` como base:
  - React
  - Vite
  - TypeScript
  - Tailwind
- Componentizar:
  - `App`
  - `Navigation`
  - `Hero`
  - `LocationClock`
  - `RoleList`
  - `InfoSection`
  - `WorkSection`
  - `ProjectRow`
  - `ContactSection`
- Manter demos antigas inicialmente em `public/projetos/...` ou equivalente.
- Depois decidir se cada demo deve continuar como pagina estatica ou virar componente integrado.

## Direcao visual

O visual desejado deve seguir a capa do `Carlos-Felix`:

- Fundo preto.
- Alto contraste.
- Imagem principal `eu.png` como presenca visual forte.
- Nome "CARLOS." em escala grande.
- Tipografia compacta, uppercase para labels pequenas.
- Grid editorial.
- Poucos elementos.
- Evitar card colorido generico.
- Evitar excesso de texto didatico.
- O restante do portfolio deve parecer parte da mesma identidade da capa.

Evitar:

- Estilo de landing page generica.
- Cards muito arredondados e coloridos sem relacao com a capa.
- Textos com cara de anotacao de aula.
- Hero com badges/pills/eyebrows desnecessarios.
- Duplicar esteticas conflitantes entre capa e projetos.

## Conteudo atual da home integrada

A home foi refinada nesta retomada. O estado atual possui:

- Navegacao:
  - Home
  - Perfil
  - Projetos
  - GitHub
  - LinkedIn
  - Contato
  - switch PT/EN

- Hero:
  - imagem `assets/eu.png`
  - texto profissional bilingue sobre full stack, automacao e IA aplicada
  - relogio de Sao Paulo exibido como "Sao Paulo" com acento na home
  - roles:
    - Software Engineer
    - AI Solutions Architect
    - Full Stack Developer
  - nome grande: `Carlos.`

- Info:
  - posiciona Carlos em engenharia, clareza de produto e IA aplicada.
  - inclui linhas de competencias: Frontend, Produto e IA aplicada.

- Work:
  - Pulse Tasks, Clima Dashboard, Kanban Board e AI Prompt Studio.
  - cada projeto agora tem descricao, problema, decisao tecnica, demo e link de codigo para o repo `portfolio-tech`.

- Contact:
  - o placeholder `contato@exemplo.com` foi removido.
  - LinkedIn real conectado: `https://www.linkedin.com/in/carloshfelix`
  - WhatsApp real conectado via `https://wa.me/5511941352093`
  - GitHub segue na navegacao como canal publico de codigo.

## Pendencias importantes

### Conteudo e links

- Revisar textos finais em portugues e ingles.
- Decidir se ainda havera email publico alem de LinkedIn e WhatsApp.
- Revisar acentos nas demos antigas se elas forem integradas visualmente.

### Projetos

- A home ja possui a primeira narrativa profissional por projeto:
  - descricao
  - problema
  - decisao tecnica
  - demo
  - codigo
- Ainda falta aprofundar cada projeto em pagina/case completo com solucao, stack detalhada e aprendizados.
- Corrigir AI Studio:
  - README/backend usa Ollama.
  - Alguns textos antigos falavam Gemini.
- Ver se demos antigas devem ser visualmente redesenhadas para combinar com a home.
- O AI Studio completo depende de backend Node/Express e Ollama. A demo client sozinha pode nao funcionar plenamente.

### Tecnico

- Converter para Vite/React/TypeScript quando houver `npm` disponivel.
- Criar commit inicial local.
- Rodar verificacoes reais quando houver ambiente:
  - `npm install`
  - `npm run dev`
  - `npm run build`
  - lint/typecheck se configurado
- Validar em desktop/mobile no browser.
- Quando aprovado, criar repo GitHub novo e fazer push.

## Possivel nome do repo final

Sugestoes discutidas:

- `portfolio-carlos-felix`
- `carlos-felix-portfolio`

O projeto local ja usa:

`portfolio-carlos-felix`

## Observacoes de ambiente

Nesta sessao:

- `git clone` dentro do sandbox falhou com erro TLS/credenciais Windows.
- Rodar `git clone` fora do sandbox funcionou.
- `npm`, `npm.cmd` e `python` nao estavam no PATH padrao do shell.
- O preview atual respondeu `200` em `http://127.0.0.1:3000`.
- Foi usado o Browser/IAB para checar desktop e mobile. A home, a secao Work, o contato e o switch PT/EN renderizaram sem erros de console.
- Teste executado com sucesso: `C:\Users\Felix\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe --test tests\i18n.test.mjs`.
- O runtime embutido do Codex tinha Python e Node em:
  - Python: `C:\Users\Felix\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe`
  - Node: `C:\Users\Felix\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe`
- O Node embutido nao tinha `npm` disponivel.

## Proxima etapa recomendada

Antes de converter para React/Vite, validar com o usuario:

1. Confirmar se o tom dos textos PT/EN esta correto.
2. Decidir se as demos antigas devem manter visual proprio ou receber redesenho para combinar com a home.
3. Se aprovado, criar commit inicial local.
4. Quando houver `npm` disponivel, converter para Vite + React + TypeScript e rodar build/lint/typecheck.

## Regra de continuidade

Trabalhar sempre no diretorio:

`C:\Users\Felix\Documents\Codex\2026-05-14\github-plugin-github-openai-curated-pode\portfolio-carlos-felix`

Nao alterar os repositorios originais (`portfolio-tech`, `Carlos-Felix`, `portifolio-ai`) sem pedido explicito.
