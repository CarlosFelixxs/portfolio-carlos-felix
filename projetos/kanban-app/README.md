# Kanban Board

## Resumo do projeto
Quadro Kanban com estado distribuido em 3 colunas (`todo`, `doing`, `done`) para evoluir de uma lista simples para um fluxo multi-estado.

## Objetivo de aprendizado
- praticar Drag and Drop nativo no desktop
- aplicar fallback de usabilidade em mobile/touch
- manter consistencia entre estado em memoria e persistencia local
- fortalecer acessibilidade com teclado

## Stack
- HTML5
- CSS3
- JavaScript (Vanilla)

## Funcionalidades (MVP)
- criar card com validacao (sem entrada vazia)
- excluir card por acao de lixeira
- mover card entre colunas por Drag and Drop (desktop)
- mover card por botoes `left` e `right` (fallback mobile/touch)
- atalhos no teclado (`ArrowLeft`, `ArrowRight`, `Delete`)
- feedback de UX (info, sucesso, erro)
- persistencia continua no `localStorage`

## Arquitetura e estado
Modelo de dados persistido:

```json
[
  {
    "id": "uuid",
    "title": "Planejar entrega",
    "status": "todo",
    "createdAt": "2026-04-12T14:10:00.000Z"
  }
]
```

Fluxo principal:

`Estado -> saveTasks(localStorage) -> render -> DOM`

## Como executar
```bash
cd /home/felix/projects/opencode
python3 -m http.server 5500
```

Abrir no navegador:

`http://localhost:5500/meu-portfolio/projetos/kanban-app/`

## Estrutura de arquivos
- `index.html`: colunas, formulario e template de card
- `style.css`: tema, responsividade e estados visuais de drag/feedback
- `script.js`: estado, eventos DnD, fallback mobile e storage

## Checklist QA rapido
- [ ] criar card valido
- [ ] bloquear criacao com espacos
- [ ] arrastar card entre colunas
- [ ] soltar fora de coluna valida sem alterar estado
- [ ] recarregar pagina e confirmar persistencia
- [ ] validar fallback de setas em viewport mobile

## Aprendizados tecnicos
- ciclo completo de eventos DnD (`dragstart`, `dragover`, `drop`, `dragend`)
- uso de `event.preventDefault()` para habilitar drop
- rollback e feedback de erro em falhas de persistencia

## Proximos passos
- reordenacao de cards dentro da mesma coluna
- prioridade/tag por card
- testes automatizados de regressao
