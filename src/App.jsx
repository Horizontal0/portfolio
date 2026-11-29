import StickyNote from './components/ui/StickyNote.jsx';
import ColoredText from './components/ui/ColoredText.jsx';
import Highlight from './components/ui/Highlight.jsx';
import CodeBlock from './components/ui/CodeBlock.jsx';
import Footer from './components/layout/Footer.jsx';

const sampleCode = `// Greeting helper
function greet(name) {
  const skills = ['React', 'CSS', 'Vite'];
  const count = 3;
  return \`Hello, \${name}! Ready (\${count}): \${skills.join(', ')}\`;
}`;

function App() {
  return (
    <main>
      <h1 className="page-title">Portfolio</h1>

      <section className="font-preview-section font-dexte">
        <h2>Dexte Denim Handwriting</h2>
        <p>
          Hi, I&apos;m a developer who loves building{' '}
          <Highlight color="yellow">clean, thoughtful web experiences</Highlight>.
          Try pastel <Highlight color="pink">pink</Highlight> &amp;{' '}
          <Highlight color="blue">blue</Highlight>, or bright STABILO{' '}
          <Highlight color="stabilo-yellow">yellow</Highlight>,{' '}
          <Highlight color="stabilo-pink">pink</Highlight>,{' '}
          <Highlight color="stabilo-green">green</Highlight>,{' '}
          <Highlight color="stabilo-orange">orange</Highlight>,{' '}
          <Highlight color="stabilo-blue">blue</Highlight>,{' '}
          <Highlight color="stabilo-turquoise">turquoise</Highlight>,{' '}
          <Highlight color="stabilo-lavender">lavender</Highlight>, and{' '}
          <Highlight color="stabilo-red">red</Highlight>.
        </p>
      </section>

      <section className="font-preview-section">
        <h2>JMH Typewriter Mono</h2>
        <CodeBlock code={sampleCode} language="js" />
      </section>

      <section className="font-preview-section">
        <h2>Sticky Notes</h2>
        <div className="sticky-notes-row">
          <StickyNote title="Quick Note" noteColor="yellow" textColor="blue" rotate={-2}>
            <p>
              Whole note in blue ink, or highlight{' '}
              <ColoredText color="red">important words in red</ColoredText>!
            </p>
          </StickyNote>

          <StickyNote title="Reminder" noteColor="pink" textColor="#4c1d95" rotate={1.5}>
            <p>
              You can pass any preset (<code>ink</code>, <code>red</code>,{' '}
              <code>
                <Highlight color="blue">blue</Highlight>
              </code>, <code>green</code>, <code>purple</code>) or a
              custom hex color.
            </p>
          </StickyNote>
        </div>
      </section>

      <Footer
        githubUrl="https://github.com/Horizontal0"
        linkedinUrl="https://www.linkedin.com/in/oliver-keith-wijaya-84988b362/"
        email="oliver.k.wijaya@gmail.com"
      />
    </main>
  )
}

export default App
