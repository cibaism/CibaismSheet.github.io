# 💻 AD Hacker Cheatsheet

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Vanilla JS](https://img.shields.io/badge/tech-Vanilla%20JS-yellow.svg)

Una **Cheatsheet Dinámica y Ofensiva** diseñada específicamente para Red Teamers, pentesters y jugadores de HackTheBox (HTB) / OSCP / CRTO.

Olvídate de buscar comandos en un bloc de notas estático y tener que cambiar la IP, el usuario y la contraseña a mano cada vez. Esta aplicación web te permite **inyectar dinámicamente tus variables en tiempo real**, formateando automáticamente los comandos de las mejores herramientas de explotación de Active Directory.

---

## 🔥 Características Principales

*   **Inyección Dinámica:** Introduce un Usuario, Contraseña, Dominio y FQDN en el panel superior. Los marcadores (`{user}`, `{password}`, `{domain}`, `{fqdn}`) de todos los comandos se reemplazarán mágicamente en tiempo real.
*   **Búsqueda Rápida:** Filtra comandos por herramienta (ej. *Certipy*, *NetExec*), técnica (ej. *AS-REP Roasting*, *RBCD*) o cualquier palabra clave en la descripción.
*   **Separación por SO:** Alterna entre comandos y herramientas enfocadas a ataques desde **Linux** (Impacket, NetExec, BloodyAD) o desde **Windows** (PowerView, Rubeus, Mimikatz).
*   **Copiar con un clic:** Toca cualquier comando y se copiará automáticamente al portapapeles, mostrando un *toast* (notificación) de confirmación.
*   **Diseño Hacker Premium:** Tema oscuro con efecto *Glassmorphism*, acentos en neón cian, fuentes monoespaciadas para el código y transiciones suaves.
*   **Cero Dependencias:** Funciona íntegramente del lado del cliente. Sin Node, sin bases de datos, sin compiladores. Solo abre el `index.html` en cualquier navegador web.

## 🛠 Herramientas Soportadas

Actualmente, la base de datos (`js/commands.js`) cuenta con cientos de casos de uso verificados para:

| Ecosistema Linux | Ecosistema Windows |
| :--- | :--- |
| **NetExec (NXC)** | **Rubeus** |
| **Impacket** | **Mimikatz** |
| **Certipy** (ADCS ESC1-ESC16) | **PowerView** |
| **BloodyAD** (ACL Abuse) | **Certify / SharpHound** |
| **Kerbrute / Responder / Coercer** | **Herramientas Nativas** (sc, wmi, schtasks) |

---

## 🚀 Cómo usar este proyecto

Para usar la cheatsheet localmente, simplemente:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/ad-hacker-cheatsheet.git
   ```
2. Entra al directorio:
   ```bash
   cd ad-hacker-cheatsheet
   ```
3. Haz doble clic en el archivo `index.html` o ábrelo en tu navegador favorito.
   *(También puedes hostearlo fácilmente con `python3 -m http.server 80` o GitHub Pages).*

## 🏗 Estructura del Repositorio

```text
📁 ad-hacker-cheatsheet/
├── 📄 index.html          # Interfaz principal de la aplicación
├── 📁 css/
│   └── 📄 styles.css      # Sistema de diseño cyberpunk y glassmorphism
├── 📁 js/
│   ├── 📄 script.js       # Lógica de renderizado, búsqueda y portapapeles
│   └── 📄 commands.js     # BASE DE DATOS: Añade o modifica aquí los comandos
├── 📁 tools/              # Utilidades extra
│   ├── 📄 extract.py      # Script en Python para extraer comandos de Obsidian
│   └── 📄 cleanup.py      # Script en Python para formatear los comandos extraídos
└── 📄 README.md           # Este documento
```

## 🧠 Personalización (Añadir Comandos)

Si quieres agregar tus propios comandos, abre el archivo `js/commands.js`. Verás un array de objetos con esta estructura. Simplemente añade nuevos objetos siguiendo el patrón:

```javascript
{
    os: "linux",                     // "linux" o "windows"
    category: "ADCS Attacks",        // La categoría principal del ataque
    title: "Certipy: Enum Templates",// Título descriptivo
    description: "Busca plantillas vulnerables en la red.",
    command: "certipy find -u '{user}@{domain}' -p '{password}' -dc-ip {fqdn} -vulnerable -stdout" // Usa llaves para inyección
}
```

## 🤝 Contribuciones

¡Las *Pull Requests* son totalmente bienvenidas! Si descubres un nuevo vector de ataque o un parámetro más óptimo para una herramienta existente:
1. Haz un *Fork* del repositorio.
2. Añade tu comando en `js/commands.js`.
3. Haz un *Commit* describiendo el cambio.
4. Envía un *Pull Request*.

## ⚖️ Aviso Legal

Esta herramienta ha sido creada **exclusivamente** con fines educativos, preparación para certificaciones y auditorías de seguridad autorizadas. No me hago responsable de un uso indebido de los comandos presentados.

---
*Hecho con 👾 y café.*
