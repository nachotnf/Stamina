export default function Footer() {
  return (
    <footer className="bg-dark-100 text-white/70 text-xs">
      <div className="max-w-5xl mx-auto px-5 py-6 flex flex-wrap gap-x-5 gap-y-4">
        <span>© {new Date().getFullYear()} STAMINA</span>
        <a href="mailto:staminaentrenamiento@icloud.com">Email</a>
        <a href="https://www.instagram.com/stamina.entrenamiento">Instagram</a>
        <a href="/terminos.html">Términos y condiciones</a>
        <a href="/aviso-legal.html">Aviso legal</a>
        <a href="/privacidad.html">Privacidad</a>
        <a href="/cookies.html">Cookies</a>
      </div>
    </footer>
  )
}
