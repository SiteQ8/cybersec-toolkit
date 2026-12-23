export type Link = { text: string; href: string; label: string };
export type Tool = { id: string; name: string; what: string; tasks: string[]; rules: string[]; links: Link[]; note: string };
export type Kind = { id: string; name: string; tools: Tool[] };

const text = (node: Element | null) => node?.textContent?.trim() ?? '';

/** Reads the tools from the page itself, so that a tool is added or corrected in one place, index.html. */
export function readKinds(page: Element): Kind[] {
  return [...page.querySelectorAll('.kind')].map((kind) => ({
    id: kind.id,
    name: text(kind.querySelector('h2')),
    tools: [...kind.querySelectorAll('details')].map((entry) => {
      const [tasks = [], rules = []] = [...entry.querySelectorAll('ul')].map((list) => [...list.children].map(text));
      return {
        id: entry.id,
        name: text(entry.querySelector('h3')),
        what: text(entry.querySelector('.what')),
        tasks,
        rules,
        links: [...entry.querySelectorAll('a')].map((a) => ({ text: text(a), href: a.href, label: a.getAttribute('aria-label') ?? text(a) })),
        note: text(entry.querySelector('.go span')),
      };
    }),
  }));
}
