# Proyecto React — Props, Formularios, API y PWA

Aplicación web desarrollada con **React 19**, **Vite**, **React Router** y **Bootstrap 5** para el programa **ADSO del SENA**. El proyecto reúne los ejercicios de la unidad de React en una sola aplicación modular: comunicación entre componentes con props, formularios controlados y validados, consumo de una API pública y una **PWA instalable con funcionamiento offline**.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![PWA](https://img.shields.io/badge/PWA-instalable-0d6efd?logo=googlechrome&logoColor=white)](https://web.dev/progressive-web-apps/)

**Demo:** [https://quesadillammm.github.io/t2_react/](https://quesadillammm.github.io/t2_react/)

![Vista previa de la aplicación](./docs/screenshots/inicio.png)

## 📖 Descripción

El proyecto implementa una arquitectura modular y escalable, con rutas del lado del cliente, diseño responsivo y buenas prácticas de accesibilidad, rendimiento y SEO. Además, corrige los problemas de consola del código inicial y completa las funcionalidades que faltaban.

| Productos (consumo de API) | Ejercicio de props | Formulario de contacto |
| --- | --- | --- |
| ![Productos](./docs/screenshots/productos.png) | ![Props](./docs/screenshots/props.png) | ![Contacto](./docs/screenshots/contacto.png) |

## ✨ Características principales

- **Arquitectura modular** por características (`features`), componentes reutilizables (`components`) y utilidades (`utils`).
- **Rutas con React Router** y `HashRouter`, compatibles con GitHub Pages.
- **Ejercicio de props** con `ProfileCard`, valores por defecto, `PropTypes`, `children` y callbacks padre ↔ hijo.
- **Formulario controlado** de contacto con validación personalizada y mensajes accesibles.
- **Consumo de API** con `fetch`, `AbortController`, tiempo de espera, estados de carga/error y reintento.
- **Búsqueda de productos** en tiempo real por nombre o categoría.
- **PWA instalable** con manifest, service worker generado por Workbox y caché de la API e imágenes.
- **Modo offline** para la aplicación después de la primera visita.
- **Diseño responsivo** con Bootstrap 5 e iconos de Bootstrap Icons.
- **Accesibilidad**: enlace para saltar al contenido, etiquetas asociadas, `aria-invalid`, `aria-describedby` y contraste corregido.
- **Consola limpia**: sin errores ni advertencias de React en la compilación de producción.
- **Ruta 404** para rutas inexistentes.

## 🧰 Tecnologías

| Tecnología | Versión | Uso |
| --- | --- | --- |
| React | 19 | Componentes, estado y efectos |
| Vite | 8 | Servidor de desarrollo y build |
| React Router DOM | 7 | Rutas del lado del cliente |
| Bootstrap | 5.3 | Diseño responsivo |
| Bootstrap Icons | 1.13 | Iconografía |
| prop-types | 15.8 | Validación de props |
| vite-plugin-pwa | 2.0 | Manifest y service worker |
| Oxlint | 1.x | Análisis estático |

## 🏗️ Estructura del proyecto

```text
.
├── docs/
│   └── screenshots/            # Capturas usadas en el README
├── public/
│   ├── icons/                  # Iconos PWA (192, 512, maskable, Apple)
│   ├── favicon.svg
│   ├── product-placeholder.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Props/
│   │   │   └── ProfileCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── InstallPwaButton.jsx
│   │   └── ScrollToTop.jsx
│   ├── features/
│   │   ├── forms/
│   │   │   ├── components/
│   │   │   │   └── ContactForm.jsx
│   │   │   └── pages/
│   │   │       └── Contact.jsx
│   │   ├── layout/
│   │   │   └── pages/
│   │   │       ├── Articles.jsx
│   │   │       ├── Init.jsx
│   │   │       └── NotFound.jsx
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   └── ProductCard.jsx
│   │   │   └── pages/
│   │   │       └── Products.jsx
│   │   └── props/
│   │       └── pages/
│   │           └── PropsDemo.jsx
│   ├── utils/
│   │   └── api.js
│   ├── App.jsx
│   ├── Routes.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🗺️ Rutas

| Ruta | Página | Contenido |
| --- | --- | --- |
| `#/` | Inicio | Presentación y accesos a las funcionalidades |
| `#/articles` | Artículos | Notas sobre Lighthouse, props y PWA |
| `#/products` | Productos | Consumo de API y búsqueda |
| `#/props` | Props | Ejercicio de comunicación entre componentes |
| `#/contact` | Contacto | Formulario controlado con validación |
| `*` | 404 | Página no encontrada |

> Se usa `HashRouter` para que las rutas funcionen en GitHub Pages sin configurar reglas de reescritura en el servidor.

## 🧩 Ejercicio de props

El componente `ProfileCard` demuestra los conceptos clave de las props:

```jsx
<ProfileCard
  nombre="Ana Torres"
  rol="Frontend Developer"
  habilidades={['React', 'JavaScript', 'Bootstrap']}
  destacado
  onVerPerfil={setSeleccionado}
>
  <p className="small text-secondary mb-0">Disponible para nuevos proyectos</p>
</ProfileCard>
```

- **Props de solo lectura**: el hijo recibe datos y no los modifica.
- **Valores por defecto**: `habilidades = []` y `destacado = false`.
- **`PropTypes`**: documenta y valida el contrato del componente.
- **Callback prop**: `onVerPerfil` permite que el hijo notifique al padre.
- **`children`**: contenido adicional enviado entre las etiquetas del componente.

El padre mantiene el estado `seleccionado` y muestra un mensaje cuando se elige un perfil.

## 📝 Formularios

El formulario de contacto está en `src/features/forms/components/ContactForm.jsx` y usa un único estado controlado con `useState`.

| Campo | Tipo | Validación |
| --- | --- | --- |
| Nombre | `text` | Obligatorio, mínimo 3 caracteres |
| Correo | `email` | Obligatorio y con formato válido |
| Asunto | `select` | Obligatorio, debe ser una opción de la lista |
| Mensaje | `textarea` | Entre 10 y 500 caracteres |
| Aceptación | `checkbox` | Obligatorio |

Al enviar:

1. Se validan todos los campos.
2. Si hay errores, se muestran junto a cada campo y el foco pasa al primero.
3. Si todo es válido, se simula el envío y se guarda el mensaje en `localStorage`.
4. Se muestra una confirmación accesible con `role="status"` y se reinicia el formulario.

Los campos usan `label`, `aria-invalid` y `aria-describedby` para que los errores también sean accesibles con lectores de pantalla.

> El envío es una demostración local. Para conectar un backend, reemplaza la función `enviarMensaje` por una petición `fetch` a tu endpoint.

## 🌐 Consumo de API

La página de productos consume el endpoint público de **DummyJSON**:

```text
GET https://dummyjson.com/products?limit=12
```

La lógica está en `src/utils/api.js`:

```js
const respuesta = await fetch(API_PRODUCTOS, {
  signal: senal,
  headers: { Accept: 'application/json' },
});

if (!respuesta.ok) {
  throw new Error(`La API respondió con el código HTTP ${respuesta.status}.`);
}

const datos = await respuesta.json();
return datos.products;
```

Características implementadas:

- **`useEffect` + `useState`** para cargar los datos al montar el componente.
- **`AbortController`** para cancelar la petición si el componente se desmonta o cambia la dependencia.
- **Tiempo de espera** de 12 segundos con `AbortSignal.timeout`.
- **Estados de carga, error y reintento**.
- **Búsqueda** por nombre, categoría o marca.
- **Imagen de respaldo** si una imagen no carga.
- **Caché de la API** con la estrategia `NetworkFirst` del service worker.

## 📱 PWA

La aplicación es una PWA instalable. La configuración está en `vite.config.js` con `vite-plugin-pwa`.

### Manifest

- Nombre: **Proyecto React — SENA ADSO**
- Nombre corto: **React Project**
- `display: standalone`
- `start_url` y `scope`: `/t2_react/`
- Iconos de 192×192, 512×512 y maskable de 512×512
- `theme_color: #0d6efd`

### Service worker

El build genera `sw.js` y precarga la aplicación. Las estrategias de caché son:

| Recurso | Estrategia | Caché |
| --- | --- | --- |
| HTML, CSS, JS, iconos y fuentes | Precarga (Workbox) | `workbox-precache-v2` |
| `dummyjson.com/products` | `NetworkFirst` | `api-productos` |
| `cdn.dummyjson.com` | `CacheFirst` | `imagenes-productos` |

### Cómo probar la PWA

1. Genera el build y levanta la vista previa:

   ```bash
   npm run build
   npm run preview
   ```

2. Abre `http://localhost:4173/t2_react/` en Chrome o Edge.
3. Usa el icono de instalación de la barra de direcciones o el botón **Instalar app** del inicio.
4. Activa el modo offline en DevTools → **Application → Service Workers → Offline** y recarga.
5. La aplicación debe seguir cargando desde la caché.

> El service worker no se activa en `npm run dev` por defecto. Es necesario compilar y usar `npm run preview` (o la versión desplegada) para probar la PWA.

## 🚀 Instalación y uso

### Requisitos

- Node.js **20.19+** (o 22.12+)
- npm 10+

### Pasos

```bash
git clone https://github.com/Quesadillammm/t2_react.git
cd t2_react
npm install
npm run dev
```

Abre `http://localhost:5173/t2_react/`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila la aplicación en `dist/` y genera la PWA |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | Ejecuta Oxlint |
| `npm run deploy` | Publica `dist/` en la rama `gh-pages` |

## ☁️ Despliegue en GitHub Pages

El proyecto está configurado para publicarse en:

```text
https://Quesadillammm.github.io/t2_react/
```

Pasos:

1. Ejecuta `npm run deploy`.
2. En GitHub, ve a **Settings → Pages** y selecciona la rama `gh-pages`.
3. Espera a que GitHub Pages publique el sitio.

La ruta base está definida en `vite.config.js`:

```js
const base = '/t2_react/';
```

Si cambias el nombre del repositorio, actualiza también `base`, el `homepage` de `package.json`, `start_url` y `scope` del manifest.

## ✅ Verificación de calidad

Resultados de la auditoría local con Lighthouse sobre el build de producción:

| Categoría | Puntuación |
| --- | --- |
| Accesibilidad | **100** |
| Buenas prácticas | **100** |
| SEO | **100** |

También se verificó:

- Consola sin errores ni advertencias en todas las rutas.
- Manifest con 3 iconos y service worker activo.
- Caché de la API y de la aplicación creada correctamente.
- Carga del sitio sin conexión después de la primera visita.
- Formulario validado y guardado en `localStorage`.
- Búsqueda de productos y reintento de peticiones.

## 🛠️ Correcciones aplicadas

- Se eliminó la importación global de Bootstrap JS y el menú móvil se controla con estado de React.
- Se retiraron el CSS y los recursos sobrantes de la plantilla de Vite.
- Se protegió el consumo de la API con `AbortController`, evitando actualizaciones de estado tras el desmontaje y peticiones duplicadas en `StrictMode`.
- Se ajustó el contraste del texto secundario para cumplir WCAG AA.
- Se agregó una ruta 404 y el desplazamiento al inicio en cada cambio de ruta.
- Se añadieron metadatos, iconos, manifest y service worker de PWA.
- Se documentó la instalación, el despliegue y la verificación del proyecto.

## 👤 Autor

**Andrés Camilo Córdoba Ramírez**
SENA — Análisis y Desarrollo de Software (ADSO)
Ficha **3494620**

Proyecto académico de uso educativo.
