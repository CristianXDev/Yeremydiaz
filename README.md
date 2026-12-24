# Yeremy Díaz — Portfolio

Sitio web de portafolio personal estático para Yeremy Díaz (creador de contenido y co-fundador de Elevora), diseñado con una estética moderna, soporte para modo oscuro/claro, menú de navegación desplegable, carrusel infinito de marcas colaboradoras, reproductor de video vertical y formulario de contacto.

![Vista previa de Yeremy Díaz — Portfolio](https://github.com/user-attachments/assets/81402bdd-296d-43dd-ba7d-b6db35494ee9)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Boxicons](https://img.shields.io/badge/Boxicons-2.1.4-24292F?style=flat-square)](https://boxicons.com/)

---

## ¿Qué hace?

El portafolio centraliza la presencia digital, servicios y contacto de Yeremy Díaz en una sola página responsiva:

- **Navegación y tema**: Barra superior fija con efecto al hacer scroll, menú desplegable flotante con cierre mediante `ESC` o clic fuera (`#navDrawer`), y cambio entre modo oscuro (por defecto) y claro persistido en `localStorage`.
- **Hero principal (`#home`)**: Tipografía display (`Anton`) superpuesta con retrato central y subtítulo monoespaciado (`JetBrains Mono`).
- **Links en Bento Grid (`#links`)**: Accesos directos a Elevora, agenda de reunión 1:1 y redes sociales (TikTok, YouTube e Instagram).
- **Sobre mí (`#about`)**: Presentación breve y etiquetas de especialidades (marca personal, redes sociales y contenido digital).
- **Trabajos y último video (`#work`)**: Tarjetas de proyectos destacados (Elevora y AIRTM) y reproductor de video vertical `9:16` (`media/video.mp4`) con controles personalizados de reproducción/pausa y audio.
- **Marcas colaboradoras (`#sponsors`)**: Carrusel infinito (marquee) con los logotipos de marcas con las que ha colaborado (Airtm, Tiodol, lilyeve y otras).
- **Servicios y precios (`#pricing`)**: Lista de tarifas en USD (video dedicado, mención en vídeo, historia, paquete combinado y video UGC con derechos de uso por 180 días) que autocompletan el formulario de contacto al hacer clic.
- **Contacto (`#contact`)**: Formulario que valida campos y abre el cliente de correo predeterminado mediante `mailto:` hacia `contacto@elevora.com`.

## Requisitos y stack

| Capa | Herramienta | Uso práctico |
| :--- | :--- | :--- |
| Marcado | HTML5 | Estructura semántica de una sola página (`index.html`) |
| Estilos | CSS3 + Bootstrap 5.3.3 | Sistema de grilla responsivo, modo oscuro/claro, carrusel y estilos personalizados (`css/style.css`, `css/style.min.css`) |
| Interactividad | JavaScript (Vanilla) | Menú desplegable, cambio de tema en `localStorage`, controles de video, autocompletado de servicios y envío `mailto:` (`js/main.js`, `js/main.min.js`) |
| Iconografía | Boxicons 2.1.4 (CDN) | Iconos de navegación, redes sociales, servicios y controles multimedia |
| Tipografías | Google Fonts | `Anton` (títulos display), `JetBrains Mono` (subtítulos y etiquetas) e `Inter` (interfaz y texto) |
| Multimedia | Imágenes PNG y video MP4 | Retrato, portadas de proyectos, logotipos de marcas y video vertical local |

## Instalación local

No requiere compilación ni instalación de dependencias (`npm` o servidores de backend). Basta con clonar el repositorio y abrir `index.html`:

```bash
git clone https://github.com/CristianXDev/yeremydiaz.git
cd yeremydiaz
```

Puedes abrir `index.html` directamente en el navegador o levantar un servidor estático local (recomendado para probar el video y recursos):

```bash
# Opción 1: Python 3
python3 -m http.server 8000

# Opción 2: Node.js (npx)
npx serve .
```

Luego abre `http://localhost:8000` (o la URL que muestre tu servidor local).

## Secciones principales

| Ancla | Descripción |
| :--- | :--- |
| `#home` | Hero principal con retrato, nombre y rol |
| `#links` | Bento grid con enlaces a Elevora, reuniones y redes sociales |
| `#about` | Resumen profesional y áreas de enfoque |
| `#work` | Proyectos destacados y último video vertical con controles propios |
| `#sponsors` | Carrusel infinito de marcas colaboradoras |
| `#pricing` | Tarifario de servicios en USD con autocompletado hacia contacto |
| `#contact` | Formulario de contacto mediante `mailto:` |

## Estructura destacada

```text
.
├── css/
│   ├── style.css       # Estilos personalizados y variables de tema claro/oscuro
│   └── style.min.css   # Versión minificada de la hoja de estilos
├── img/
│   ├── sponsors/       # Logotipos de marcas colaboradoras (tiodol, lilyeve, etc.)
│   ├── airtm.png       # Imagen de colaboración con AIRTM
│   ├── elevora.png     # Imagen del proyecto Elevora
│   └── profile.png     # Retrato principal de Yeremy Díaz
├── js/
│   ├── main.js         # Lógica de UI (navbar, tema, menú, video, precios y formulario)
│   └── main.min.js     # Versión minificada del script principal
├── media/
│   └── video.mp4       # Video vertical destacado en la sección de trabajos
├── index.html          # Página principal del portafolio
└── README.md           # Documentación del proyecto
```

## Créditos

Diseñado y creado por [Nitro](https://nitrol.vercel.app) para Yeremy Díaz.
