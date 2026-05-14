# Pulse Tasks

## Resumo do projeto
Aplicacao de tarefas em JavaScript puro para consolidar fundamentos de front-end: estado em memoria, renderizacao de lista no DOM e persistencia local.

## Objetivo de aprendizado
- modelar estado de interface com lista de objetos
- manipular DOM com eventos de criacao, conclusao e remocao
- persistir dados no navegador com `localStorage`

## Stack
- HTML5
- CSS3
- JavaScript (Vanilla)

## Funcionalidades (MVP)
- adicionar tarefa
- concluir tarefa
- remover tarefa
- filtrar por status (`todas`, `ativas`, `concluidas`)
- limpar tarefas concluidas
- salvar e restaurar tarefas via `localStorage`

## Arquitetura e estado
Modelo de dados principal:

```json
[
  {
    "id": "uuid",
    "text": "Estudar DOM",
    "completed": false
  }
]
```

## Como executar
```bash
cd /home/felix/projects/opencode
python3 -m http.server 5500
```

Abrir no navegador:

`http://localhost:5500/meu-portfolio/projetos/pulse-task/`

## Estrutura de arquivos
- `index.html`: estrutura da interface
- `style.css`: layout, tema visual e responsividade
- `script.js`: estado, eventos, filtros e persistencia

## Checklist QA rapido
- [ ] criar tarefa
- [ ] concluir e desfazer conclusao
- [ ] remover tarefa
- [ ] trocar filtros e validar contagem
- [ ] recarregar pagina e confirmar persistencia

## Aprendizados tecnicos
- separacao de responsabilidades entre estado e render
- serializacao de dados com `JSON.stringify` e `JSON.parse`
- validacao de entrada para evitar dados invalidos

## Proximos passos
- editar tarefa inline
- ordenar por prioridade/data
- criar testes automatizados basicos
