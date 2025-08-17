import './style.css'
import Navbar from './components/Menu.js'

document.getElementById('app').innerHTML = `
  ${Navbar()}
  <main class="container mx-auto py-8">
    <h1 class="text-4xl font-bold mb-6">¡Tailwind + Vite Funcionando!</h1>
    <button class="btn-magic text-white">Botón Mágico</button>
  </main>
`