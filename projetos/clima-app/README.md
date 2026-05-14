# Clima Dashboard

## Resumo do projeto
Dashboard de clima em Vanilla JavaScript consumindo a Open-Meteo API, com fluxo assincrono e tratamento completo de estados de interface.

## Objetivo de aprendizado
- praticar `fetch` em APIs reais
- dominar `async/await` e tratamento de erro
- modelar estados de UI (`idle`, `loading`, `success`, `error`)
- persistir historico de buscas com `localStorage`

## Stack
- HTML5
- CSS3
- JavaScript (Vanilla)
- Open-Meteo API (geocoding + forecast)

## Funcionalidades (MVP)
- buscar clima por cidade
- resolver cidade em 2 etapas:
  1. geocoding (cidade -> latitude/longitude)
  2. clima atual (latitude/longitude -> dados meteorologicos)
- exibir feedback visual de carregamento, sucesso e erro
- salvar ultimas 5 cidades pesquisadas
- restaurar historico apos refresh

## Arquitetura e estado
Modelo de historico no navegador:

```json
["Sao Paulo", "Lisboa", "Recife"]
```

Fluxo principal:

`UI -> handleCitySearch -> fetchCoordinatesByCity -> fetchCurrentWeather -> renderWeather -> saveHistory`

## Como executar
```bash
cd /home/felix/projects/opencode
python3 -m http.server 5500
```

Abrir no navegador:

`http://localhost:5500/meu-portfolio/projetos/clima-app/`

## Estrutura de arquivos
- `index.html`: formulario de busca, card de resultado e historico
- `style.css`: tema visual e estados de UX
- `script.js`: integracao com API, estado e persistencia
- `QA-relatorio.md`: relatorio de validacao do projeto

## Checklist QA rapido
- [ ] buscar cidade valida (ex.: Sao Paulo)
- [ ] validar mensagem para cidade invalida
- [ ] validar loading durante requisicao
- [ ] recarregar pagina e confirmar historico
- [ ] clicar em item do historico para nova busca

## Aprendizados tecnicos
- validacao defensiva de contrato de API
- timeout de requisicao com `AbortController`
- feedback de erro amigavel para usuario

## Proximos passos
- previsao para proximos dias
- cache com expiracao por cidade
- testes e2e para fluxos de busca
