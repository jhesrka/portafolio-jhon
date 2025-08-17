export default function Navbar() {
  return `
    <nav class="bg-white shadow-lg">
      <div class="container mx-auto px-4 py-3 flex justify-between">
        <a href="/" class="text-2xl font-bold text-primary">JhonDev</a>
        <ul class="flex space-x-6">
          <li><a href="#" class="hover:text-secondary">Inicio</a></li>
          <li><a href="#" class="hover:text-secondary">Portafolio</a></li>
        </ul>
      </div>
    </nav>
  `;
}