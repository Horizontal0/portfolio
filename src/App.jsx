import { useEffect, useState } from 'react';
import Highlight from './components/ui/Highlight.jsx';
import ColoredText from './components/ui/ColoredText.jsx';
import StickyNote from './components/ui/StickyNote.jsx';
import CodeBlock from './components/ui/CodeBlock.jsx';
import Projects from './components/sections/Projects.jsx';
import projects from './data/projects.js';

const sections = ['home', 'about', 'projects', 'skills', 'contact'];

const contactLinks = [
	{
		label: 'GitHub',
		href: 'https://github.com/Horizontal0',
		external: true,
		icon: (
			<svg
				className="contact-link-icon"
				width="15"
				height="15"
				viewBox="0 0 24 24"
				fill="currentColor"
				aria-hidden="true"
			>
				<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
			</svg>
		),
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/oliver-keith-wijaya-84988b362/',
		external: true,
		icon: (
			<svg
				className="contact-link-icon"
				width="15"
				height="15"
				viewBox="0 0 24 24"
				fill="currentColor"
				aria-hidden="true"
			>
				<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
			</svg>
		),
	},
	{
		label: 'oliver.k.wijaya@gmail.com',
		href: 'mailto:oliver.k.wijaya@gmail.com',
		external: false,
		icon: (
			<svg
				className="contact-link-icon"
				width="15"
				height="15"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<rect x="3" y="5" width="18" height="14" rx="2" />
				<path d="m3 7 9 6 9-6" />
			</svg>
		),
	},
];

function ContactLinks({ className = '' }) {
	return (
		<div className={`contact-links ${className}`.trim()}>
			{contactLinks.map(({ label, href, external, icon }) => (
				<a
					key={href}
					href={href}
					target={external ? '_blank' : undefined}
					rel={external ? 'noreferrer' : undefined}
				>
					{icon}
					<span>{label} ↗</span>
				</a>
			))}
		</div>
	);
}

const skills = [
	{ group: 'Web development', items: ['React', 'HTML', 'CSS'] },
	{ group: 'Programming', items: ['Python', 'Bash'] },
	{ group: 'Game development', items: ['Godot'] },
	{ group: 'Hardware & embedded', items: ['Arduino'] },
];

const skillSamples = {
	React: {
		language: 'jsx',
		code: 'function Greeting({ name }) {\n  const message = `Hello, ${name}!`;\n\n  return (\n    <section className="greeting">\n      <h1>{message}</h1>\n      <p>Welcome back.</p>\n    </section>\n  );\n}',
	},
	HTML: {
		language: 'html',
		code: '<header>\n  <a href="/">Oliver\'s notebook</a>\n</header>\n<main class="profile">\n  <h1>Welcome!</h1>\n  <p>Learning by building small things.</p>\n</main>',
	},
	CSS: {
		language: 'css',
		code: '.card {\n  display: grid;\n  gap: 1rem;\n  padding: 1.5rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  background: white;\n}',
	},
	Python: {
		language: 'python',
		code: 'def greet(name):\n    message = f"Hello, {name}!"\n    print(message)\n    return message\n\nif __name__ == "__main__":\n    greet("Oliver")',
	},
	Bash: {
		language: 'bash',
		code: 'for file in *.py; do\n  echo "Checking $file"\n  python "$file"\ndone\n\necho "All scripts checked."',
	},
	Godot: {
		language: 'gdscript',
		code: 'extends Node2D\n\n@export var speed := 120.0\n\nfunc _ready():\n    print("Ready!")\n\nfunc _process(delta):\n    position.x += speed * delta',
	},
	Arduino: {
		language: 'cpp',
		code: 'const int ledPin = LED_BUILTIN;\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(ledPin, HIGH);\n}',
	},
};

function App() {
	const [active, setActive] = useState('home');
	const [selectedSkill, setSelectedSkill] = useState('Python');

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

				if (visible) setActive(visible.target.id);
			},
			{ rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
		);

		sections.forEach((id) => {
			const element = document.getElementById(id);
			if (element) observer.observe(element);
		});

		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		function handleKeys(event) {
			const target = event.target;
			const isInteractive =
				target instanceof HTMLElement &&
				(target.isContentEditable ||
					['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName));

			if (event.altKey || event.ctrlKey || event.metaKey || isInteractive) return;

			const current = sections.indexOf(active);

			if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
				event.preventDefault();
				document
					.getElementById(sections[Math.min(current + 1, sections.length - 1)])
					?.scrollIntoView({ behavior: 'smooth' });
			}

			if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
				event.preventDefault();
				document
					.getElementById(sections[Math.max(current - 1, 0)])
					?.scrollIntoView({ behavior: 'smooth' });
			}

			if (/^[1-5]$/.test(event.key)) {
				document
					.getElementById(sections[Number(event.key) - 1])
					?.scrollIntoView({ behavior: 'smooth' });
			}
		}

		window.addEventListener('keydown', handleKeys);
		return () => window.removeEventListener('keydown', handleKeys);
	}, [active]);

	return (
		<main className="portfolio">
			<header className="portfolio-nav">
				<a className="nav-name" href="#home">
					Oliver <ColoredText color="blue">Keith </ColoredText><ColoredText color="red">Wijaya</ColoredText>
				</a>
				<nav aria-label="Portfolio sections">
					{sections.map((id, index) => (
						<a
							key={id}
							className={active === id ? 'current' : ''}
							href={`#${id}`}
						>
							<span>{String(index + 1).padStart(2, '0')}</span>{' '}
							{id[0].toUpperCase() + id.slice(1)}
						</a>
					))}
				</nav>
				<span className="nav-hint">↑ ↓ TO EXPLORE</span>
			</header>

			<section className="portfolio-hero portfolio-section" id="home">
				<div className="hero-main">
					<div className="eyebrow">
						A DIGITAL NOTEBOOK <span>·</span> OPEN PAGE 01
					</div>
					<h1>
						Hey, I&apos;m <Highlight color="yellow">Oliver.</Highlight>
					</h1>
					<p className="hero-description">
						A student based in _, I am also an artist who enjoys jumping into rabbit holes and experimenting with
						technology.
					</p>
					<div className="hero-tags">
						<span>REACT</span>
						<span>PYTHON</span>
						<span>GODOT</span>
						<span>ARDUINO</span>
					</div>
					<a className="hand-link" href="#projects">
						Flip through my work <span>↘</span>
					</a>
					<ContactLinks className="hero-contact-links" />
				</div>

				<div className="hero-side">
					<StickyNote title="A little about me" noteColor="yellow" rotate={2}>
						<p>Part software, part hardware, always learning. Currently making something new.</p>
						<span className="note-doodle">— cool guy</span>
					</StickyNote>
					<CodeBlock
						language="python"
						className="hero-code"
						code={'curious = True\nnotes = []\n\nwhile curious:\n    make_something()\n    notes.append("learned a little more")\n    curious = keep_exploring(notes)'}
					/>
				</div>
				<span className="hero-index">01 — 05</span>
			</section>

			<section className="portfolio-section about-section" id="about">
				<div className="section-label">
					<span>02</span> A NOTE ABOUT ME
				</div>
				<div className="about-layout">
					<h2>
						Curious about
						<br />
						how things <Highlight color="blue">work.</Highlight>
					</h2>
					<div className="about-copy">
						<p>
							I enjoy exploring how <ColoredText color="blue">software</ColoredText> and <ColoredText color="red">hardware</ColoredText> fit together. A new idea might
							turn into a page in React, a little game in Godot, a Python script, or a
							circuit on my desk.
						</p>
						<p>
							I learn by building, testing, and following the parts I don’t understand
							yet. I like making things that are useful, playful, or simply interesting
							enough to see through.
						</p>
						<p className="handwriting">
							A work in progress, in the best way. <span>↗</span>
						</p>
					</div>
				</div>
				<div className="about-stamp">
					LEARN BY
					<br />
					MAKING <span>✳</span>
				</div>
			</section>

			<Projects projects={projects} />

			<section className="portfolio-section skills-section" id="skills">
				<div className="section-label">
					<span>04</span> WHAT&apos;S IN MY TOOLBOX
				</div>
				<div className="section-heading">
					<h2>
						A few things I <Highlight color="green">work with.</Highlight>
					</h2>
					<p>No scores, just tools I&apos;m learning and using.</p>
				</div>
				<div className="skill-groups">
					{skills.map(({ group, items }, index) => (
						<article className={`skill-group skill-group-${index}`} key={group}>
							<span className="group-number">0{index + 1}</span>
							<h3>{group}</h3>
							<div>
								{items.map((skill) => (
									<button
										type="button"
										className="skill-tag"
										key={skill}
										aria-pressed={selectedSkill === skill}
										onClick={() => setSelectedSkill(skill)}
									>
										{skill}
										{selectedSkill === skill && (
											<svg
												className="skill-selection-scribble"
												viewBox="0 0 100 48"
												preserveAspectRatio="none"
												aria-hidden="true"
											>
												<path
													pathLength="100"
													d="M 91 13 C 82 4, 71 6, 55 5 C 37 4, 19 4, 10 12 C 1 20, 5 32, 16 38 C 28 45, 55 42, 75 42 C 90 41, 97 34, 96 24 C 96 19, 94 15, 91 13"
												/>
												<path
													className="scribble-second"
													pathLength="100"
													d="M 89 10 C 73 3, 42 6, 19 8 C 4 10, 3 25, 12 35 C 22 45, 57 44, 82 39 C 98 36, 98 19, 89 10"
												/>
											</svg>
										)}
									</button>
								))}
							</div>
						</article>
					))}
				</div>
				<div className="skill-code-preview" aria-live="polite">
					<p className="skill-code-caption">A little {selectedSkill}...</p>
					<CodeBlock
						key={selectedSkill}
						language={skillSamples[selectedSkill].language}
						code={skillSamples[selectedSkill].code}
						className="skill-code"
						animate
					/>
				</div>
			</section>

			<section className="portfolio-section contact-section" id="contact">
				<div className="section-label">
					<span>05</span> SAY HELLO
				</div>
				<div className="contact-inner">
					<h2>
						intrigued ?
						<br />
						<Highlight color="yellow">contact me.</Highlight>
					</h2>
					<p>Find me around the web or send a note.</p>
					<ContactLinks />
				</div>
			</section>

			<footer className="portfolio-footer">
				<span>Oliver Keith Wijaya</span>
				<span>Made with curiosity <i>✳</i></span>
				<span>© {new Date().getFullYear()}</span>
			</footer>
			<span className="keyboard-help">↑ ↓ move between pages · 1–5 jump to a page</span>
		</main>
	);
}

export default App;
