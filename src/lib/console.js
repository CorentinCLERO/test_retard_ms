export class ConsoleRedirect {
  constructor(consoleSelector = "#console-box") {
    this.consoleBox = document.querySelector(consoleSelector)

    if (!this.consoleBox) {
      console.warn(`⚠️ Élément ${consoleSelector} introuvable.`)
      return
    }

    // Sauvegarde des fonctions d’origine
    this.original = {
      log: console.log,
      warn: console.warn,
      error: console.error,
    }

    // Activation de la redirection
    this.hookConsole()
  }

  // --- Méthode pour afficher un message dans la div
  print(type, ...args) {
    const msg = document.createElement("div")
    msg.className = `log ${type}`
    msg.textContent = `[${type.toUpperCase()}] ${args.join(" ")}`
    this.consoleBox.appendChild(msg)
    this.consoleBox.scrollTop = this.consoleBox.scrollHeight
  }

  // --- Injection de nos surcharges
  hookConsole() {
    console.log = (...args) => {
      this.original.log(...args)
      this.print("log", ...args)
    }

    console.warn = (...args) => {
      this.original.warn(...args)
      this.print("warn", ...args)
    }

    console.error = (...args) => {
      this.original.error(...args)
      this.print("error", ...args)
    }

    console.sep = () => {
      this.print("line", "----------------------------------")
      this.print("space", " ")
    }
  }

  // --- Rétablir les fonctions originales
  restore() {
    console.log = this.original.log
    console.warn = this.original.warn
    console.error = this.original.error
  }

  // --- Effacer le contenu affiché
  clear() {
    if (this.consoleBox) this.consoleBox.innerHTML = ""
  }
}
