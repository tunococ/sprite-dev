import './App.css'

const choices = [
  { label: 'Terminal', href: '/terminal' },
  { label: 'VS Code', href: '/code' },
]

function App() {
  return (
    <main id="directory">
      <h1>Choose an app</h1>
      <ul class="choices">
        {choices.map((choice) => (
          <li>
            <a href={choice.href}>
              <span class="choice-label">{choice.label}</span>
              <span class="choice-path">{choice.href}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
