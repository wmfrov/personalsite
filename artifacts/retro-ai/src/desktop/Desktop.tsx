import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { content, scratchpadPosts } from '../lib/content';
import { Icon } from './Icon';
import { Plotter } from './Plotter';
import { Crash } from './Crash';
import './desktop.css';

const titles = {
  about: 'About Me',
  projects: 'My Projects',
  notes: 'Scratchpad',
  takes: 'Hot Takes',
  contact: 'Contact',
  archive: 'Earlier Builds',
  display: 'Display Properties',
};
type AppId = keyof typeof titles;
const ids = Object.keys(titles) as AppId[];

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time title={time.toLocaleDateString()}>
      {time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
    </time>
  );
}

function Files({ id }: { id: Exclude<AppId, 'about' | 'display'> }) {
  switch (id) {
    case 'projects':
      return content.projects.map((project) => (
        <article key={project.title}>
          {project.image && <img alt="" src={project.image} />}
          <h2>
            {project.title} · {project.year}
          </h2>
          <p>{project.blurb}</p>
          {project.site && <a href={project.site}>Visit site</a>}{' '}
          {project.repo && <a href={project.repo}>Source code</a>}
        </article>
      ));
    case 'notes':
      return (
        <>
          {content.scratchpad.intro}
          {scratchpadPosts.map((post) => (
            <article key={post.slug}>
              <time>{post.date}</time>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </article>
          ))}
        </>
      );
    case 'takes':
      return content.uses.groups.map((group) => (
        <dl key={group.title}>
          {group.items.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.note}</dd>
            </div>
          ))}
        </dl>
      ));
    case 'contact':
      return (
        <>
          <h2>{content.name}</h2>
          <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
          {content.contact.links.map((link) => (
            <p key={link.href}>
              <a href={link.href}>
                {link.label} · {link.value}
              </a>
            </p>
          ))}
        </>
      );
    case 'archive':
      return (
        <a className="archive-link" href="#willziegler.com|plotter">
          <Icon name="display" /> April 2026 — AI Dashboard
        </a>
      );
  }
}

function startDrag(event: PointerEvent<HTMLElement>) {
  if (event.button !== 0 || (event.target as Element).closest('button')) return;
  const bar = event.currentTarget;
  const win = bar.parentElement!;
  const bounds = win.parentElement!.getBoundingClientRect();
  const box = win.getBoundingClientRect();
  const dx = event.clientX - box.left,
    dy = event.clientY - box.top;
  bar.setPointerCapture(event.pointerId);
  bar.onpointermove = (e) => {
    win.style.left = `${Math.max(0, Math.min(bounds.width - box.width, e.clientX - dx))}px`;
    win.style.setProperty('--top', `${Math.max(0, Math.min(bounds.height - box.height, e.clientY - dy))}px`);
  };
  bar.onlostpointercapture = () => {
    bar.onpointermove = null;
  };
}

export default function Desktop() {
  const [open, setOpen] = useState<AppId[]>(['about', 'display']);
  const [stack, setStack] = useState<AppId[]>(['display', 'about']);
  const [menu, setMenu] = useState(false);
  const [more, setMore] = useState(false);
  const [broken, setBroken] = useState(false);
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const start = useRef<HTMLButtonElement>(null);
  const active = stack.at(-1);
  function focus(id: AppId) {
    setMenu(false);
    if (!open.includes(id)) setOpen([...open, id]);
    if (active !== id) setStack([...stack.filter((key) => key !== id), id]);
  }
  function hide(id: AppId, close = false) {
    setStack(stack.filter((key) => key !== id));
    if (close) setOpen(open.filter((key) => key !== id));
  }
  useEffect(() => {
    function reset() {
      document.querySelectorAll<HTMLElement>('.w98-window').forEach((win) => {
        win.style.left = '';
        win.style.removeProperty('--top');
      });
    }
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (broken || e.ctrlKey || e.altKey || e.metaKey || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'Escape') {
        if (menu) {
          setMenu(false);
          start.current?.focus();
        } else if (active) hide(active, true);
      }
      if (e.key.toLowerCase() === 'b' && !e.repeat) {
        setMenu(false);
        setBroken(true);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return (
    <main
      className="w98"
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('.start-area')) setMenu(false);
      }}
    >
      <div className="workspace">
        <nav aria-label="Desktop" className="shortcuts">
          {ids.map((id) => (
            <button key={id} onClick={() => focus(id)}>
              <Icon name={id} size={42} />
              <span>{titles[id]}</span>
            </button>
          ))}
        </nav>
        {open.map((id) => (
          <section
            key={id}
            id={`win-${id}`}
            hidden={!stack.includes(id)}
            aria-label={titles[id]}
            className={`w98-window raised ${active === id ? 'active' : ''}`}
            style={{ zIndex: stack.indexOf(id) + 1 }}
            onPointerDown={() => focus(id)}
            onFocus={() => focus(id)}
          >
            <header onPointerDown={startDrag}>
              <Icon name={id} size={18} />
              <b>{titles[id]}</b>
              <button aria-label={`Minimize ${titles[id]}`} className="raised" onClick={() => hide(id)}>
                _
              </button>
              <button aria-label={`Close ${titles[id]}`} className="raised" onClick={() => hide(id, true)}>
                ×
              </button>
            </header>
            {id === 'about' ? (
              <div className="bio">
                <div className="identity">
                  <Icon name="about" size={132} />
                  <div>
                    <h1>{content.name}</h1>
                    <p>{content.tagline}</p>
                    <p>{content.about.location}</p>
                  </div>
                </div>
                <p className="intro">{content.about.intro}</p>
                {more && (
                  <div className="extra">
                    {content.about.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
                <div className="actions">
                  <button className="raised action" aria-expanded={more} onClick={() => setMore(!more)}>
                    {more ? 'Show less' : 'More about me'}
                  </button>
                  <button className="raised action break" onClick={() => setBroken(true)}>
                    <Icon name="bomb" size={21} />
                    <span>
                      <u>B</u>reak it
                    </span>
                  </button>
                </div>
              </div>
            ) : id === 'display' ? (
              <Plotter
                paused={still || broken || !stack.includes('display')}
                tethered={stack.includes('about')}
              />
            ) : (
              <div className="paper inset">
                <Files id={id} />
              </div>
            )}
          </section>
        ))}
      </div>
      <footer className="bar98">
        <div className="start-area">
          {menu && (
            <nav className="launch raised" aria-label="Start">
              <strong>
                Will <span>98</span>
              </strong>
              <div>
                {ids.map((id) => (
                  <button key={id} onClick={() => focus(id)}>
                    <Icon name={id} size={28} />
                    {titles[id]}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setStill(!still);
                    setMenu(false);
                  }}
                >
                  {still ? 'Enable motion' : 'Reduce motion'}
                </button>
              </div>
            </nav>
          )}
          <button className="raised start" aria-expanded={menu} ref={start} onClick={() => setMenu(!menu)}>
            <Icon name="start" size={26} />
            Start
          </button>
        </div>
        <div className="tasks">
          {open.map((id) => (
            <button
              key={id}
              aria-label={titles[id]}
              aria-pressed={active === id}
              className="raised"
              onClick={() => (active === id ? hide(id) : focus(id))}
            >
              <Icon name={id} size={20} />
              <span>{titles[id]}</span>
            </button>
          ))}
        </div>
        <div className="tray inset">
          <Clock />
        </div>
      </footer>
      {broken && <Crash still={still} done={() => setBroken(false)} />}
    </main>
  );
}
