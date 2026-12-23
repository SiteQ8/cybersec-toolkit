import { useState } from 'react';
import { keeps, read, useKept } from './kept';
import type { Kind, Tool } from './tools';

type Notes = Record<string, string>;
type View = 'all' | 'saved' | 'noted';

/** The first version kept its notes in a list of their own. They open in the note about the lab. */
function earlierNotes(): Notes {
  const list = read<{ id: number; body: string }[]>('cst-notes');
  const lab = Array.isArray(list) ? list.filter((n) => n.id !== 1).map((n) => n.body).join('\n\n') : '';
  return lab ? { lab } : {};
}

type EntryProps = {
  tool: Tool;
  open: boolean;
  saved: boolean;
  tried: boolean[];
  note: string;
  onSave: () => void;
  onTry: (task: number) => void;
  onNote: (words: string) => void;
};

function Entry({ tool, open, saved, tried, note, onSave, onTry, onNote }: EntryProps) {
  const ticks = tried.filter(Boolean).length;
  const state = [saved && 'saved', ticks > 0 && `${ticks} of ${tried.length} tried`, note.trim() && 'with a note'].filter(Boolean).join(', ');
  return (
    <details id={tool.id} open={open}>
      <summary>
        <span className="sign" aria-hidden="true" />
        <h3>{tool.name}</h3>
        <span className="what">{tool.what}</span>
        <span className="state">{state}</span>
      </summary>
      <div className="open">
        <div>
          <h4>What to try first</h4>
          <ul>
            {tool.tasks.map((task, i) => (
              <li key={task}>
                <label><input type="checkbox" checked={tried[i]} onChange={() => onTry(i)} />{task}</label>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>How to start safely</h4>
          <ul>{tool.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
        </div>
        <label className="note">
          <span>Your note, kept as you type</span>
          <textarea value={note} onChange={(e) => onNote(e.target.value)} />
        </label>
        <p className="go">
          <button type="button" className="save" aria-pressed={saved} onClick={onSave}>{saved ? 'Remove from saved' : 'Save this tool'}</button>
          {tool.links.map((link) => <a key={link.href} href={link.href} aria-label={link.label}>{link.text}</a>)}
          {tool.note && <span>{tool.note}</span>}
        </p>
      </div>
    </details>
  );
}

export function App({ kinds }: { kinds: Kind[] }) {
  const [saved, setSaved] = useKept<string[]>('cst-saved-tools', []);
  const [tried, setTried] = useKept<string[]>('cst-tried', []);
  const [notes, setNotes] = useKept<Notes>('cst-tool-notes', earlierNotes());
  const [view, setView] = useState<View>('all');
  const [find, setFind] = useState('');

  const tools = kinds.flatMap((kind) => kind.tools);
  const tasks = tools.reduce((n, tool) => n + tool.tasks.length, 0);
  const noted = tools.filter((tool) => notes[tool.id]?.trim()).length;
  const kept = tools.filter((tool) => saved.includes(tool.id)).length;

  const flip = (list: string[], item: string) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const write = (id: string, words: string) => setNotes((all) => ({ ...all, [id]: words }));
  // a note that is emptied stays in its place until another list is chosen
  const show = (next: View) => {
    setNotes((all) => Object.fromEntries(Object.entries(all).filter(([, words]) => words.trim())));
    setView(next);
  };

  const words = find.trim().toLowerCase();
  const inView = (tool: Tool) => view === 'all' || (view === 'saved' ? saved.includes(tool.id) : tool.id in notes);
  const found = kinds
    .map((kind) => ({
      ...kind,
      tools: kind.tools.filter((tool) => inView(tool) && [kind.name, tool.name, tool.what, ...tool.tasks].join(' ').toLowerCase().includes(words)),
    }))
    .filter((kind) => kind.tools.length > 0);

  const nothing = words
    ? 'No tool matches your search. Try one shorter word.'
    : view === 'saved'
      ? 'Nothing saved yet. Open a tool and press the button under it.'
      : 'No notes yet. Every tool has room for one when it is open.';

  const views: [View, string][] = [['all', `All ${tools.length}`], ['saved', `Saved ${kept}`], ['noted', `With a note ${noted}`]];

  return (
    <div className="cst">
      <header className="top">
        <div className="wrap bar">
          <a className="name" href="./"><img src="about/mark.svg" width="40" height="40" alt="" /><span>CyberSec Toolkit</span></a>
          <nav className="links" aria-label="About the toolkit">
            <a className="bar-link" href="https://github.3li.info/cybersec-toolkit/">How it works</a>
            <a className="bar-link" href="https://github.com/SiteQ8/cybersec-toolkit">GitHub</a>
          </nav>
        </div>
        <div className="wrap hero">
          <div>
            <h1>Your workspace</h1>
            <p>
              Save the tools you want to learn, tick what you have tried and write a note under each one.{' '}
              {keeps ? 'Everything stays in this browser.' : 'This browser keeps nothing for this address, so what you write is lost when you close the page.'}
            </p>
          </div>
          <ul className="parts sums">
            <li><span><b>{tried.length}</b> of {tasks} tried</span></li>
            <li><span><b>{kept}</b> saved</span></li>
            <li><span><b>{noted}</b> {noted === 1 ? 'note' : 'notes'}</span></li>
          </ul>
        </div>
      </header>
      <main className="wrap">
        <label className="lab">
          <span>Your lab</span>
          <small>Write down what you own or have permission to test before you start.</small>
          <textarea value={notes.lab ?? ''} onChange={(e) => write('lab', e.target.value)} />
        </label>
        <div className="find">
          <input type="search" aria-label="Search the tools" placeholder="Search by name or by purpose" value={find} onChange={(e) => setFind(e.target.value)} />
          <fieldset>
            <legend>Show</legend>
            {views.map(([id, name]) => (
              <label key={id}><input type="radio" name="view" checked={view === id} onChange={() => show(id)} />{name}</label>
            ))}
          </fieldset>
        </div>
        <div className="list" id="tools">
          {found.map((kind) => (
            <section className="kind" id={kind.id} key={kind.id}>
              <h2>{kind.name}</h2>
              {kind.tools.map((tool) => (
                <Entry
                  key={tool.id}
                  tool={tool}
                  open={tool === tools[0]}
                  saved={saved.includes(tool.id)}
                  tried={tool.tasks.map((_, i) => tried.includes(`${tool.id} ${i}`))}
                  note={notes[tool.id] ?? ''}
                  onSave={() => setSaved((all) => flip(all, tool.id))}
                  onTry={(i) => setTried((all) => flip(all, `${tool.id} ${i}`))}
                  onNote={(text) => write(tool.id, text)}
                />
              ))}
            </section>
          ))}
          <p className="nothing" role="status">{found.length ? '' : nothing}</p>
        </div>
      </main>
      <footer className="foot">
        <div className="wrap">
          <p>Use the tools only on systems you own or have written permission to test. The names of the tools belong to their authors.</p>
          <p>By <a href="https://3li.info">Ali AlEnezi</a></p>
        </div>
      </footer>
    </div>
  );
}
