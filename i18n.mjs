export const defaultLanguage = "pt";

export const supportedLanguages = ["pt", "en"];

export function normalizeLanguage(language) {
  return supportedLanguages.includes(language) ? language : defaultLanguage;
}

export const translations = {
  pt: {
    "meta.title": "Carlos Felix | Software Engineer",
    "meta.description":
      "Portfólio de Carlos Felix: software engineer, full stack developer e AI solutions architect.",
    "nav.home": "Home",
    "nav.profile": "Perfil",
    "nav.projects": "Projetos",
    "nav.github": "GitHub",
    "nav.linkedin": "LinkedIn",
    "nav.contact": "Contato",
    "hero.copy":
      "Desenvolvedor full stack em formação contínua, com foco em interfaces web, automação e soluções de IA aplicadas a produtos digitais claros, úteis e sustentáveis.",
    "hero.location": "São Paulo",
    "clock.prefix": "BR",
    "roles.software": "Software Engineer",
    "roles.ai": "AI Solutions Architect",
    "roles.fullstack": "Full Stack Developer",
    "info.kicker": "Info",
    "info.title":
      "Construo experiências digitais com engenharia, clareza e inteligência aplicada.",
    "info.body":
      "Este portfólio reúne projetos práticos que mostram evolução real: do domínio de JavaScript no navegador a aplicações com estado, consumo de APIs, persistência local, backend Node e integração com modelos locais de IA.",
    "capability.frontend.label": "Frontend",
    "capability.frontend.body":
      "Interfaces responsivas com HTML, CSS, JavaScript e atenção à hierarquia visual.",
    "capability.product.label": "Produto",
    "capability.product.body":
      "Fluxos organizados, estados claros, feedback de interação e persistência de dados.",
    "capability.ai.label": "IA aplicada",
    "capability.ai.body":
      "Experimentos full stack conectando prompts, APIs, validação e modelos locais.",
    "work.kicker": "Work",
    "work.title": "Projetos selecionados",
    "project.demo": "Demo",
    "project.code": "Código",
    "project.problem": "Problema",
    "project.decision": "Decisão",
    "project.pulse.description":
      "Gerenciador de tarefas em Vanilla JS com renderização dinâmica, filtros por status e persistência em localStorage.",
    "project.pulse.problem": "Organizar tarefas sem depender de backend.",
    "project.pulse.decision":
      "Estado simples, atualização imediata da UI e dados salvos no navegador.",
    "project.weather.description":
      "Dashboard meteorológico com busca por cidade, consumo de API pública, estados de loading/erro e histórico local.",
    "project.weather.problem":
      "Transformar uma consulta externa em experiência rápida e legível.",
    "project.weather.decision":
      "Separar estados de busca, resposta vazia e falha para orientar o usuário.",
    "project.kanban.description":
      "Quadro Kanban com Drag and Drop nativo, serialização de estado e fallback de movimento para uso em mobile/touch.",
    "project.kanban.problem":
      "Permitir reorganização visual sem perder contexto entre sessões.",
    "project.kanban.decision":
      "Persistir colunas e cartões, mantendo interação funcional em telas menores.",
    "project.ai.description":
      "Experimento full stack com frontend Vanilla, API Node/Express, validação defensiva e processamento de texto via Ollama local.",
    "project.ai.problem":
      "Explorar uma interface de prompt sem expor credenciais externas.",
    "project.ai.decision":
      "Usar backend local para validar entradas e isolar a chamada ao modelo.",
    "contact.kicker": "Contato",
    "contact.title":
      "Disponível para projetos, colaboração e novas oportunidades.",
    "contact.body":
      "Para falar comigo, use o LinkedIn ou WhatsApp. O GitHub fica aberto para consulta dos projetos e evolução técnica.",
    "contact.linkedin": "Abrir LinkedIn",
    "contact.whatsapp": "Chamar no WhatsApp",
    "contact.note": "Resposta mais rápida pelo WhatsApp",
  },
  en: {
    "meta.title": "Carlos Felix | Software Engineer",
    "meta.description":
      "Carlos Felix portfolio: software engineer, full stack developer, and AI solutions architect.",
    "nav.home": "Home",
    "nav.profile": "Profile",
    "nav.projects": "Projects",
    "nav.github": "GitHub",
    "nav.linkedin": "LinkedIn",
    "nav.contact": "Contact",
    "hero.copy":
      "Full stack developer in continuous growth, focused on web interfaces, automation, and AI solutions applied to clear, useful, and sustainable digital products.",
    "hero.location": "São Paulo",
    "clock.prefix": "BR",
    "roles.software": "Software Engineer",
    "roles.ai": "AI Solutions Architect",
    "roles.fullstack": "Full Stack Developer",
    "info.kicker": "Info",
    "info.title":
      "I build digital experiences with engineering, product clarity, and applied intelligence.",
    "info.body":
      "This portfolio brings together practical projects that show real progression: from browser JavaScript fundamentals to stateful applications, API consumption, local persistence, Node backends, and local AI model integration.",
    "capability.frontend.label": "Frontend",
    "capability.frontend.body":
      "Responsive interfaces with HTML, CSS, JavaScript, and careful visual hierarchy.",
    "capability.product.label": "Product",
    "capability.product.body":
      "Organized flows, clear states, interaction feedback, and data persistence.",
    "capability.ai.label": "Applied AI",
    "capability.ai.body":
      "Full stack experiments connecting prompts, APIs, validation, and local models.",
    "work.kicker": "Work",
    "work.title": "Selected projects",
    "project.demo": "Demo",
    "project.code": "Code",
    "project.problem": "Problem",
    "project.decision": "Decision",
    "project.pulse.description":
      "Vanilla JS task manager with dynamic rendering, status filters, and localStorage persistence.",
    "project.pulse.problem": "Organize tasks without relying on a backend.",
    "project.pulse.decision":
      "Keep state simple, update the UI immediately, and store data in the browser.",
    "project.weather.description":
      "Weather dashboard with city search, public API consumption, loading/error states, and local history.",
    "project.weather.problem":
      "Turn an external query into a fast and readable experience.",
    "project.weather.decision":
      "Separate loading, empty response, and failure states to guide the user.",
    "project.kanban.description":
      "Kanban board with native Drag and Drop, state serialization, and a movement fallback for mobile/touch use.",
    "project.kanban.problem":
      "Allow visual reordering without losing context between sessions.",
    "project.kanban.decision":
      "Persist columns and cards while keeping interaction usable on smaller screens.",
    "project.ai.description":
      "Full stack experiment with a Vanilla frontend, Node/Express API, defensive validation, and text processing through local Ollama.",
    "project.ai.problem":
      "Explore a prompt interface without exposing external credentials.",
    "project.ai.decision":
      "Use a local backend to validate inputs and isolate the model call.",
    "contact.kicker": "Contact",
    "contact.title":
      "Available for projects, collaboration, and new opportunities.",
    "contact.body":
      "To reach me, use LinkedIn or WhatsApp. GitHub remains open for project review and technical progress.",
    "contact.linkedin": "Open LinkedIn",
    "contact.whatsapp": "Message on WhatsApp",
    "contact.note": "Fastest response through WhatsApp",
  },
};
