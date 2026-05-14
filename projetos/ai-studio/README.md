# AI Prompt Studio

## Resumo do projeto
Primeiro projeto fullstack do portfolio: frontend em JavaScript puro conectado a um backend Node.js seguro que chama um LLM local via Ollama.

## Objetivo de aprendizado
- aplicar separacao real entre frontend e backend
- proteger credenciais e evitar exposicao de segredos no navegador
- validar entrada de usuario e padronizar respostas de erro
- usar IA local sem custo recorrente para demonstracao de portfolio

## Stack
- Client: HTML5, CSS3, JavaScript (Vanilla)
- Server: Node.js, Express, dotenv, cors, helmet, express-rate-limit
- IA local: Ollama (`/api/generate`)

## Funcionalidades (MVP)
- painel com texto de entrada e saida
- acoes fixas B2B:
  - Resumir para Executivos
  - Deixar Tom Mais Amigavel
  - Extrair Balas/Topicos
- endpoint seguro `POST /api/transform`
- endpoint de observabilidade `GET /health`
- CORS restrito para `http://localhost:5500`
- limite de payload (`50kb`) e limite de taxa por janela

## Arquitetura e estado
Fluxo de dados:

`Client -> /api/transform (Backend) -> Ollama local -> Backend -> Client`

Contrato da rota principal:

```json
{
  "action": "summarize_exec",
  "text": "texto a ser transformado"
}
```

Resposta de sucesso:

```json
{
  "action": "summarize_exec",
  "actionLabel": "Resumo Executivo",
  "model": "qwen3:4b",
  "output": "resultado transformado"
}
```

## Como executar
1) Garanta que o Ollama esteja ativo na maquina host e com modelo baixado:

```bash
ollama pull qwen3:4b
ollama run qwen3:4b
```

2) Backend:

```bash
cd /home/felix/projects/opencode/meu-portfolio/projetos/ai-studio/server
npm install
cp .env.example .env
npm start
```

3) Frontend (em outro terminal):

```bash
cd /home/felix/projects/opencode
python3 -m http.server 5500
```

Abra no navegador:

`http://localhost:5500/meu-portfolio/projetos/ai-studio/client/`

## Estrutura de arquivos
- `client/index.html`: interface do estudio
- `client/style.css`: tema visual e feedback
- `client/script.js`: fetch para backend e UX de estados
- `server/server.js`: API segura e integracao Ollama
- `server/package.json`: dependencias e scripts Node
- `server/.env.example`: template de variaveis de ambiente
- `server/.gitignore`: protecao contra vazamento de segredos

## Checklist QA rapido
- [ ] `GET /health` retorna `ok: true`
- [ ] acao invalida retorna `{ "error": "acao nao autorizada" }`
- [ ] texto vazio retorna erro amigavel
- [ ] modelo ausente retorna erro com instrucao de `ollama pull`
- [ ] transformacao valida retorna `output`
- [ ] frontend mostra loading e feedback de erro/sucesso

## Troubleshooting rapido
- Nao conecta em `http://localhost:11434`: confirme se o Ollama esta rodando na maquina host.
- Erro de modelo nao encontrado: rode `ollama pull <modelo>` e ajuste `OLLAMA_MODEL` no `.env`.
- Se estiver no WSL e `localhost` nao funcionar, teste `OLLAMA_URL=http://host.docker.internal:11434`.
- Timeout: aumente `OLLAMA_TIMEOUT_MS` no `.env` para modelos maiores.

## Aprendizados tecnicos
- por que frontend nao deve conversar direto com servicos sensiveis
- validacao de contrato HTTP no backend
- hardening inicial com `helmet`, rate-limit e CORS restrito

## Proximos passos
- autenticar usuarios para liberar quota por conta
- armazenar historico de transformacoes
- publicar com deploy separado de client/server
