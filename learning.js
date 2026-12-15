// Contenido académico organizado; ejemplos didácticos.
const lessonUpdates = [{"index": 2, "theory": "<section class=\"lesson-block\"><h3>Bootstrap: estructura y componentes</h3><p>Bootstrap combina estilos, un sistema de distribución y componentes que permiten construir interfaces consistentes. Sus clases facilitan un primer diseño, que puede personalizarse con variables, estilos y configuración.</p></section><section class=\"lesson-block\"><h3>Grid de 12 columnas</h3><p>El grid utiliza contenedores, filas y columnas. Las clases col-6 o col-4 expresan fracciones de las 12 columnas. Una fila puede quedar incompleta; si se supera el espacio, las columnas pueden pasar a otra línea. Los prefijos responsivos permiten cambiar la distribución según el ancho.</p><div class=\"bootstrap-demo\"><div><span style=\"flex:12\">col-12</span></div><div><span style=\"flex:6\">col-6</span><span style=\"flex:6\">col-6</span></div><div><span style=\"flex:4\">col-4</span><span style=\"flex:4\">col-4</span><span style=\"flex:4\">col-4</span></div><div><span style=\"flex:3\">col-3</span><span style=\"flex:3\">col-3</span><span style=\"flex:3\">col-3</span><span style=\"flex:3\">col-3</span></div></div><pre><code>&lt;div class=&quot;row&quot;&gt;\n  &lt;div class=&quot;col-12 col-md-6&quot;&gt;Contenido A&lt;/div&gt;\n  &lt;div class=&quot;col-12 col-md-6&quot;&gt;Contenido B&lt;/div&gt;\n&lt;/div&gt;</code></pre></section><section class=\"lesson-block\"><h3>Componentes principales</h3><div class=\"theory-table\"><table><thead><tr><th>Componente</th><th>Uso</th></tr></thead><tbody><tr><td>Navbar</td><td>Navegación; puede incluir una sección colapsable.</td></tr><tr><td>Card</td><td>Agrupa imagen, título, información y acciones.</td></tr><tr><td>Modal</td><td>Diálogo superpuesto; requiere cuidar foco, etiquetas y cierre.</td></tr><tr><td>Alert</td><td>Comunica información, advertencias o resultados.</td></tr><tr><td>Carousel</td><td>Presenta una secuencia de contenido con controles.</td></tr><tr><td>Dropdown</td><td>Muestra opciones en un menú desplegable.</td></tr></tbody></table></div><p>Cards y alertas básicas pueden funcionar con CSS; otros comportamientos dependen del JavaScript de Bootstrap. La accesibilidad también requiere contenido, marcado y contraste adecuados.</p></section><section class=\"lesson-block\"><h3>Tailwind CSS: clases de utilidad</h3><p>Tailwind permite componer estilos mediante utilidades pequeñas dentro del marcado. Da control sobre el diseño sin exigir una apariencia de componente predeterminada. Puede complementarse con CSS propio y componentes reutilizables.</p><div class=\"theory-table\"><table><thead><tr><th>Grupo</th><th>Ejemplos</th></tr></thead><tbody><tr><td>Tipografía</td><td><div class=\"lesson-tags\"><code>font-bold</code><code>text-lg</code><code>leading-relaxed</code><code>text-center</code><code>uppercase</code><code>tracking-wide</code></div></td></tr><tr><td>Color</td><td><div class=\"lesson-tags\"><code>bg-blue-500</code><code>text-white</code><code>border-gray-300</code><code>bg-blue-500/50</code></div></td></tr><tr><td>Espaciado</td><td><div class=\"lesson-tags\"><code>p-4</code><code>px-6</code><code>py-2</code><code>mx-auto</code><code>mt-8</code><code>gap-4</code></div></td></tr><tr><td>Efectos</td><td><div class=\"lesson-tags\"><code>shadow-lg</code><code>rounded-xl</code><code>opacity-75</code><code>blur-sm</code><code>ring-2</code></div></td></tr></tbody></table></div></section><section class=\"lesson-block\"><h3>Layout y Flexbox</h3><div class=\"theory-table\"><table><thead><tr><th>Utilidad</th><th>Resultado</th></tr></thead><tbody><tr><td>container</td><td>Ajusta el ancho máximo según los puntos de corte; no centra automáticamente. Puede combinarse con mx-auto y px-4.</td></tr><tr><td>columns-*</td><td>Distribuye contenido en columnas CSS, como una composición de periódico.</td></tr><tr><td>box-border / box-content</td><td>Determina si el ancho declarado incluye padding y borde. Tailwind Preflight aplica border-box de base.</td></tr><tr><td>break-* / overflow-*</td><td>Controla cortes del contenido y desbordamiento.</td></tr><tr><td>flex / inline-flex</td><td>Activa una distribución flexible de bloque o en línea.</td></tr><tr><td>flex-row / flex-col / flex-row-reverse</td><td>Define la dirección del eje principal.</td></tr><tr><td>flex-wrap / flex-nowrap</td><td>Permite o impide que los elementos pasen a nuevas líneas.</td></tr><tr><td>flex-1 / flex-none</td><td>Define la participación flexible; flex-none evita crecimiento y reducción.</td></tr><tr><td>grow / shrink-0</td><td>Permite crecer o evita reducir el tamaño.</td></tr></tbody></table></div><pre><code>&lt;div class=&quot;container mx-auto px-4&quot;&gt;\n  &lt;div class=&quot;flex flex-col gap-4 md:flex-row&quot;&gt;\n    &lt;article class=&quot;flex-1 rounded-xl p-6 shadow-lg&quot;&gt;Tarjeta&lt;/article&gt;\n  &lt;/div&gt;\n&lt;/div&gt;</code></pre></section><section class=\"lesson-block\"><h3>Patrones de interfaz · Application UI</h3><div class=\"theory-table\"><table><thead><tr><th>Categoría</th><th>Ejemplos</th></tr></thead><tbody><tr><td>Elementos</td><td>Avatar, badge, botón, grupo de botones, dropdown.</td></tr><tr><td>Navegación</td><td>Navbar, tabs, breadcrumb, paginación, sidebar.</td></tr><tr><td>Presentación de datos</td><td>Tabla, lista, card, indicador, timeline.</td></tr><tr><td>Feedback</td><td>Alert, toast, progress, spinner, skeleton.</td></tr><tr><td>Superposiciones</td><td>Modal, drawer, popover, tooltip.</td></tr><tr><td>Formularios</td><td>Input, select, checkbox, radio, toggle.</td></tr></tbody></table></div><p>Estos son patrones de diseño, no un inventario idéntico de ambas herramientas. Tailwind CSS aporta utilidades; los componentes completos pueden construirse o proceder de librerías adicionales.</p></section><section class=\"lesson-block\"><h3>Comparación práctica</h3><div class=\"theory-table\"><table><thead><tr><th>Bootstrap</th><th>Tailwind</th></tr></thead><tbody><tr><td>Componentes y estilos iniciales listos para adaptar.</td><td>Utilidades para componer una apariencia propia.</td></tr><tr><td>Favorece rapidez y consistencia de partida.</td><td>Favorece control detallado de la composición.</td></tr><tr><td>Se puede personalizar; no obliga a una apariencia fija.</td><td>Requiere elegir y mantener criterios de diseño consistentes.</td></tr></tbody></table></div></section><section class=\"lesson-block\"><h3>Fuentes de consulta</h3><div class=\"lesson-sources\"><a target=\"_blank\" rel=\"noopener\" href=\"https://getbootstrap.com/docs/5.3/layout/grid/\">Bootstrap · Grid ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://tailwindcss.com/docs/styling-with-utility-classes\">Tailwind · Utilidades ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://tailwindcss.com/docs/max-width\">Tailwind · Ancho máximo y container ↗</a></div></section>", "learn": "Esta semana comparé dos maneras de construir una interfaz. Bootstrap ofrece una base de componentes que ayuda a avanzar con rapidez; Tailwind permite componer los estilos con mayor detalle mediante utilidades. Comprendí que la elección depende de lo que necesita el proyecto y del nivel de personalización buscado.", "how": "La práctica de diseño web me ayudó a relacionar la distribución, los componentes y la adaptación a distintos anchos. Revisar la composición completa, en lugar de elementos aislados, me permitió entender cómo el espaciado y la jerarquía visual influyen en la experiencia.", "note": "Confirmar qué librería se utilizó en la práctica; la comparación teórica no implica haber implementado ambas."}, {"index": 3, "theory": "<section class=\"lesson-block\"><h3>Motores JavaScript y tipos</h3><p>El motor ejecuta JavaScript siguiendo el estándar ECMAScript. V8 se utiliza en Chrome y Node.js, SpiderMonkey en Firefox y JavaScriptCore en Safari. JavaScript tiene tipado dinámico: una variable puede recibir valores de diferentes tipos.</p><div class=\"theory-table\"><table><thead><tr><th>Grupo</th><th>Tipos y ejemplos</th></tr></thead><tbody><tr><td>Primitivos</td><td>Number: 42, 3.14, NaN, Infinity; String: \"hola\"; Boolean: true o false; undefined; null; Symbol(\"id\"); BigInt: 42n.</td></tr><tr><td>Objetos</td><td>Object: { nombre: \"Ana\" }; Array: [1, 2, 3]; Function; Date: new Date().</td></tr></tbody></table></div><p>Los argumentos se pasan por valor. Cuando ese valor referencia un objeto, distintas variables pueden acceder al mismo objeto: modificar sus propiedades puede ser visible desde ambas.</p></section><section class=\"lesson-block\"><h3>var, let y const</h3><div class=\"theory-table\"><table><thead><tr><th>Declaración</th><th>Ámbito</th><th>Antes de inicializar</th><th>Cambios</th></tr></thead><tbody><tr><td>var</td><td>Función o global; no tiene ámbito de bloque.</td><td>El enlace suele estar disponible con undefined.</td><td>Permite reasignar y generalmente redeclarar.</td></tr><tr><td>let</td><td>Bloque.</td><td>Existe una zona muerta temporal (TDZ); no se puede usar antes de inicializar.</td><td>Permite reasignar, no redeclarar en el mismo ámbito.</td></tr><tr><td>const</td><td>Bloque.</td><td>También tiene TDZ; requiere inicialización.</td><td>No permite reasignar el enlace; un objeto asociado puede cambiar sus propiedades.</td></tr></tbody></table></div><p>let y const también se crean antes de ejecutar el bloque, pero no se inicializan hasta su declaración. Por ello, decir que simplemente “no tienen hoisting” resulta impreciso.</p></section><section class=\"lesson-block\"><h3>Estructuras de control y bucles</h3><div class=\"theory-table\"><table><thead><tr><th>Estructura</th><th>Para qué sirve</th></tr></thead><tbody><tr><td>if / else if / else</td><td>Elegir un camino según condiciones.</td></tr><tr><td>switch</td><td>Seleccionar entre casos; break evita continuar al siguiente caso.</td></tr><tr><td>for</td><td>Repetir con inicialización, condición y actualización.</td></tr><tr><td>for...of</td><td>Recorrer valores de un iterable, como un array.</td></tr><tr><td>for...in</td><td>Recorrer claves enumerables de un objeto; puede incluir propiedades heredadas.</td></tr><tr><td>while / do...while</td><td>Repetir mientras se cumpla una condición; do...while ejecuta al menos una vez.</td></tr></tbody></table></div><pre><code>for (const valor of [2, 4, 6]) {\n  if (valor &gt; 3) console.log(valor);\n}</code></pre></section><section class=\"lesson-block\"><h3>Funciones y closures</h3><p>Las funciones son valores: se pueden guardar, pasar como argumentos y devolver desde otras funciones.</p><div class=\"theory-table\"><table><thead><tr><th>Forma</th><th>Característica</th></tr></thead><tbody><tr><td>Declaración</td><td>function saludar() {}. En el ámbito correspondiente puede usarse antes de su declaración.</td></tr><tr><td>Expresión</td><td>const saludar = function() {}. Depende de cuándo se inicialice la variable.</td></tr><tr><td>Flecha</td><td>(nombre) => \"Hola \" + nombre. No crea su propio this.</td></tr><tr><td>Anónima</td><td>Función sin nombre explícito; se usa, por ejemplo, como callback.</td></tr><tr><td>IIFE</td><td>Expresión de función que se invoca inmediatamente.</td></tr><tr><td>Closure</td><td>Función que conserva acceso al entorno léxico donde fue creada.</td></tr></tbody></table></div><pre><code>function crearContador() {\n  let numero = 0;\n  return () =&gt; ++numero;\n}\nconst contar = crearContador();\nconsole.log(contar()); // 1\nconsole.log(contar()); // 2</code></pre></section><section class=\"lesson-block\"><h3>Manipulación del DOM</h3><div class=\"theory-table\"><table><thead><tr><th>Acción</th><th>Métodos o propiedades</th></tr></thead><tbody><tr><td>Seleccionar</td><td><div class=\"lesson-tags\"><code>getElementById</code><code>querySelector</code><code>querySelectorAll</code><code>getElementsByClassName</code></div></td></tr><tr><td>Cambiar contenido</td><td><div class=\"lesson-tags\"><code>textContent</code><code>innerHTML</code><code>setAttribute</code><code>classList.add</code></div></td></tr><tr><td>Modificar estructura</td><td><div class=\"lesson-tags\"><code>createElement</code><code>appendChild</code><code>removeChild</code><code>cloneNode</code></div></td></tr><tr><td>Gestionar eventos</td><td><div class=\"lesson-tags\"><code>addEventListener</code><code>removeEventListener</code><code>preventDefault</code><code>stopPropagation</code></div></td></tr></tbody></table></div><p>textContent permite insertar texto. innerHTML interpreta marcado: debe evitarse con contenido no confiable. Para retirar un listener, se conserva la referencia de su función.</p><pre><code>const boton = document.querySelector(&quot;#accion&quot;);\nboton.addEventListener(&quot;click&quot;, () =&gt; {\n  document.querySelector(&quot;#mensaje&quot;).textContent = &quot;Listo&quot;;\n});</code></pre></section><section class=\"lesson-block\"><h3>Estilos desde JavaScript</h3><ul><li>element.style.color = \"red\" aplica un estilo inline.</li><li>classList.add, remove y toggle permiten controlar clases definidas en CSS.</li><li>getComputedStyle(element) consulta los estilos calculados.</li></ul></section><section class=\"lesson-block\"><h3>Canvas y animación</h3><p>Canvas ofrece una superficie de dibujo. Con getContext(\"2d\") se obtiene el contexto para formas, colores y transformaciones. requestAnimationFrame coordina la animación con el navegador; la frecuencia depende de la pantalla y del entorno, no garantiza 60 fps.</p><div class=\"theory-table\"><table><thead><tr><th>Grupo</th><th>Operaciones</th></tr></thead><tbody><tr><td>Preparar</td><td><div class=\"lesson-tags\"><code>getContext(&quot;2d&quot;)</code><code>canvas.width</code><code>canvas.height</code><code>clearRect</code></div></td></tr><tr><td>Dibujar</td><td><div class=\"lesson-tags\"><code>fillRect</code><code>strokeRect</code><code>arc</code><code>beginPath</code><code>closePath</code></div></td></tr><tr><td>Estilos</td><td><div class=\"lesson-tags\"><code>fillStyle</code><code>strokeStyle</code><code>lineWidth</code><code>globalAlpha</code></div></td></tr><tr><td>Animar y transformar</td><td><div class=\"lesson-tags\"><code>requestAnimationFrame</code><code>cancelAnimationFrame</code><code>save / restore</code><code>translate / rotate</code></div></td></tr></tbody></table></div><pre><code>const ctx = canvas.getContext(&quot;2d&quot;);\nlet inicio;\nfunction animar(tiempo) {\n  if (inicio === undefined) inicio = tiempo;\n  const x = ((tiempo - inicio) * 0.08) % canvas.width;\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.fillRect(x, 30, 20, 20);\n  requestAnimationFrame(animar);\n}\nrequestAnimationFrame(animar);</code></pre><p>El tiempo transcurrido permite calcular el movimiento sin depender de una cantidad fija de fotogramas.</p></section><section class=\"lesson-block\"><h3>Fuentes de consulta</h3><div class=\"lesson-sources\"><a target=\"_blank\" rel=\"noopener\" href=\"https://developer.mozilla.org/es/docs/Web/JavaScript\">MDN · JavaScript ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://developer.mozilla.org/es/docs/Web/API/Canvas_API\">MDN · Canvas ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://developer.mozilla.org/es/docs/Web/API/Window/requestAnimationFrame\">MDN · requestAnimationFrame ↗</a></div></section>", "learn": "Comprendí que JavaScript conecta la lógica con los cambios de una interfaz. Diferenciar el ámbito de var, let y const me ayudó a reconocer dónde puedo utilizar una variable y cómo evitar errores. Los ejemplos de funciones y closures mostraron cómo conservar información entre llamadas.", "how": "Relacioné los ejemplos de código con la manipulación del DOM. Para comprender Canvas, revisé el ciclo de dibujo: actualizar la posición, limpiar la superficie y dibujar otra vez. Esta secuencia me ayuda a explicar cómo se construye una animación.", "note": "La realización de la animación con Canvas se confirmará con el código o la captura del laboratorio; aún no se presenta como resultado demostrado."}, {"index": 4, "theory": "<section class=\"lesson-block\"><h3>React y Client Side Rendering</h3><p>React es una librería para construir interfaces por componentes. En una aplicación con CSR, el navegador recibe un documento base, descarga JavaScript y ejecuta la aplicación para mostrar el contenido. React también puede utilizarse con renderizado en servidor; no está limitado a CSR.</p><div class=\"concept-flow\"><span>HTML base</span><span>JavaScript</span><span>Componentes</span><span>Interfaz</span></div><div class=\"theory-table\"><table><thead><tr><th>Posibles ventajas</th><th>Aspectos que considerar</th></tr></thead><tbody><tr><td>Navegación e interacción sin recargar toda la página.</td><td>Descarga y ejecución inicial de JavaScript.</td></tr><tr><td>Parte del trabajo de presentación se realiza en el cliente.</td><td>SEO y rendimiento requieren planificación.</td></tr><tr><td>Permite aplicaciones con experiencias continuas.</td><td>La interfaz depende de que JavaScript se ejecute; la interactividad no es necesariamente inmediata.</td></tr></tbody></table></div></section><section class=\"lesson-block\"><h3>Herramientas y dependencias</h3><div class=\"theory-table\"><table><thead><tr><th>Herramienta</th><th>Función</th></tr></thead><tbody><tr><td>Vite</td><td>Entorno de desarrollo y herramientas de compilación; ofrece actualización rápida durante el desarrollo.</td></tr><tr><td>Create React App</td><td>Herramienta histórica para iniciar proyectos React. Está deprecada; no se propone para proyectos nuevos.</td></tr><tr><td>Next.js</td><td>Framework sobre React con rutas y opciones de renderizado en servidor y generación estática.</td></tr><tr><td>npm / yarn / pnpm</td><td>Gestionan paquetes y dependencias.</td></tr><tr><td>package.json</td><td>Registra metadatos, scripts y dependencias.</td></tr><tr><td>node_modules</td><td>Contiene paquetes instalados; normalmente se excluye del repositorio.</td></tr><tr><td>Archivo de bloqueo</td><td>Registra versiones resueltas para instalaciones reproducibles.</td></tr></tbody></table></div></section><section class=\"lesson-block\"><h3>Desarrollo basado en componentes</h3><p>Un componente reúne estructura y comportamiento de una parte de la interfaz. Los componentes pequeños pueden combinarse en otros mayores. En SaludMetrics, Dashboard compone la navegación, los indicadores y otras secciones.</p><div class=\"dom-visual\"><b>App</b><div><span>Sidebar</span><span>Dashboard<br><strong>Header · MetricCard · AtencionesChart</strong></span></div></div></section><section class=\"lesson-block\"><h3>JSX: estructura dentro de JavaScript</h3><p>JSX es una extensión de sintaxis con apariencia de marcado; no es HTML literal. La herramienta de compilación lo transforma en llamadas de creación de elementos. El runtime moderno puede utilizar funciones jsx/jsxs; createElement es otra transformación posible.</p><pre><code>function Card({ title }) {\n  return (\n    &lt;article className=&quot;card&quot;&gt;\n      &lt;h2&gt;{title}&lt;/h2&gt;\n    &lt;/article&gt;\n  );\n}</code></pre><ul><li>Devolver una raíz o un fragmento: &lt;&gt;…&lt;/&gt;.</li><li>Utilizar className para las clases CSS.</li><li>Cerrar las etiquetas, incluidas las que no tienen contenido: &lt;img /&gt;.</li><li>Incluir expresiones JavaScript entre llaves: {title}.</li></ul></section><section class=\"lesson-block\"><h3>Props y children</h3><p>Las props transmiten información del padre al hijo. El hijo las trata como datos de solo lectura. children contiene el contenido anidado en el componente. Las funciones pasadas como props permiten comunicar acciones al padre sin modificar directamente sus datos.</p><pre><code>function Tarjeta({ titulo, children }) {\n  return (\n    &lt;article&gt;\n      &lt;h2&gt;{titulo}&lt;/h2&gt;\n      {children}\n    &lt;/article&gt;\n  );\n}\n\n&lt;Tarjeta titulo=&quot;Atenciones&quot;&gt;\n  &lt;p&gt;Información de ejemplo&lt;/p&gt;\n&lt;/Tarjeta&gt;</code></pre></section><section class=\"lesson-block\"><h3>Estilos en React</h3><div class=\"theory-table\"><table><thead><tr><th>Enfoque</th><th>Ventaja</th><th>Consideración</th></tr></thead><tbody><tr><td>Inline</td><td>Valores dinámicos mediante objetos JavaScript.</td><td>No expresa directamente pseudoclases o media queries; no es aislamiento CSS automático.</td></tr><tr><td>Hoja CSS</td><td>Sintaxis conocida y capacidades completas de CSS.</td><td>Las clases suelen tener alcance global.</td></tr><tr><td>CSS Modules</td><td>Genera nombres de clase locales.</td><td>Se accede mediante el objeto importado.</td></tr><tr><td>Styled Components</td><td>Permite definir componentes con estilos y props.</td><td>Añade una dependencia; el coste depende de la solución y versión.</td></tr><tr><td>Framework CSS</td><td>Patrones o utilidades para avanzar con consistencia.</td><td>Requiere conocer sus clases; puede necesitar CSS adicional.</td></tr></tbody></table></div><pre><code>import styles from &quot;./MetricCard.module.css&quot;;\n\nfunction MetricCard({ title, children }) {\n  return (\n    &lt;article className={styles.card}&gt;\n      &lt;h2&gt;{title}&lt;/h2&gt;\n      {children}\n    &lt;/article&gt;\n  );\n}</code></pre></section><section class=\"lesson-block\"><h3>Fuentes de consulta</h3><div class=\"lesson-sources\"><a target=\"_blank\" rel=\"noopener\" href=\"https://es.react.dev/learn/describing-the-ui\">React · Describir la interfaz ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://es.react.dev/learn/passing-props-to-a-component\">React · Props ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://react.dev/blog/2025/02/14/sunsetting-create-react-app\">React · Retirada de Create React App ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://vite.dev/guide/\">Vite · Guía ↗</a></div></section>", "learn": "Comprendí cómo cambia la organización del frontend al trabajar con componentes. En lugar de pensar toda la página como un único bloque, puedo separar responsabilidades y reutilizar partes de la interfaz. Las props y children permiten mantener una relación clara entre quien proporciona la información y quien la presenta.", "how": "En SaludMetrics, el componente padre recorre los indicadores y envía sus datos a MetricCard. La descripción se incorpora mediante children. Revisar esta relación en el código me ayudó a comprender el flujo de datos y el uso de estilos modulares.", "note": "Reflexión adaptada al código de SaludMetrics disponible. Revisar que exprese mi aprendizaje personal."}, {"index": 5, "theory": "<section class=\"lesson-block\"><h3>Eventos en React</h3><p>Los manejadores de eventos se pasan como funciones a las props de los elementos. React proporciona un objeto de evento que facilita trabajar con las acciones de la persona usuaria.</p><div class=\"theory-table\"><table><thead><tr><th>Grupo</th><th>Ejemplos</th></tr></thead><tbody><tr><td>Mouse</td><td><div class=\"lesson-tags\"><code>onClick</code><code>onDoubleClick</code><code>onMouseEnter</code><code>onMouseLeave</code><code>onMouseMove</code></div></td></tr><tr><td>Teclado</td><td><div class=\"lesson-tags\"><code>onKeyDown</code><code>onKeyUp</code></div></td></tr><tr><td>Formulario</td><td><div class=\"lesson-tags\"><code>onChange</code><code>onSubmit</code><code>onFocus</code><code>onBlur</code><code>onInput</code></div></td></tr><tr><td>Otros</td><td><div class=\"lesson-tags\"><code>onScroll</code><code>onLoad</code><code>onError</code><code>onDragStart</code><code>onDrop</code></div></td></tr></tbody></table></div><p>onKeyPress está deprecado; se prefieren onKeyDown u onKeyUp. preventDefault cancela una acción predeterminada y stopPropagation detiene la propagación del evento.</p><pre><code>function Boton() {\n  function manejarClick(evento) {\n    console.log(evento.currentTarget);\n  }\n  return &lt;button onClick={manejarClick}&gt;Ver información&lt;/button&gt;;\n}</code></pre></section><section class=\"lesson-block\"><h3>Renderizado condicional</h3><p>Las condiciones se escriben con JavaScript: if, un operador ternario o &&. El resultado determina qué contenido debe mostrarse.</p><pre><code>if (cargando) return &lt;p&gt;Cargando…&lt;/p&gt;;\nif (error) return &lt;p role=&quot;alert&quot;&gt;{error}&lt;/p&gt;;\nreturn tareas.length &gt; 0\n  ? &lt;Lista tareas={tareas} /&gt;\n  : &lt;p&gt;No hay tareas disponibles.&lt;/p&gt;;</code></pre><p>Con && conviene usar una condición booleana: un valor numérico 0 puede aparecer en pantalla si se utiliza como operando izquierdo.</p></section><section class=\"lesson-block\"><h3>Listas y keys</h3><p>map transforma una colección en elementos de interfaz. Cada elemento de una misma lista necesita una key estable, como su identificador. La key permite a React reconocer la identidad de los elementos entre renderizados; no impide por sí sola todos los nuevos renderizados.</p><pre><code>{tareas.map((tarea) =&gt; (\n  &lt;li key={tarea.id}&gt;{tarea.title}&lt;/li&gt;\n))}</code></pre><p>El índice puede ser aceptable en una lista realmente fija, pero resulta problemático cuando se insertan, eliminan o reordenan elementos con estado.</p></section><section class=\"lesson-block\"><h3>Formularios</h3><div class=\"theory-table\"><table><thead><tr><th>Controlado</th><th>No controlado</th></tr></thead><tbody><tr><td>React mantiene el valor en su estado; el input recibe value y onChange.</td><td>El navegador mantiene el valor; puede leerse con una ref o FormData.</td></tr><tr><td>Útil cuando otras partes de la interfaz dependen del valor.</td><td>Útil cuando basta recuperar los datos al enviar.</td></tr></tbody></table></div><pre><code>const [email, setEmail] = useState(&quot;&quot;);\n\n&lt;input\n  value={email}\n  onChange={(evento) =&gt; setEmail(evento.target.value)}\n/&gt;</code></pre></section><section class=\"lesson-block\"><h3>Rutas con React Router</h3><p>El routing relaciona una URL con una vista. En una SPA permite navegar sin recargar toda la página. El patrón mostrado corresponde a rutas declarativas; los imports y la configuración deben seguir la versión utilizada en el proyecto.</p><div class=\"theory-table\"><table><thead><tr><th>Ruta</th><th>Uso</th></tr></thead><tbody><tr><td>/</td><td>Vista principal.</td></tr><tr><td>/about</td><td>Vista con ruta estática.</td></tr><tr><td>/user/:id</td><td>Parámetro dinámico.</td></tr><tr><td>/blog/*</td><td>Coincide con el resto de una ruta; las rutas anidadas requieren su configuración.</td></tr><tr><td>*</td><td>Ruta alternativa para vistas no encontradas.</td></tr></tbody></table></div><pre><code>&lt;BrowserRouter&gt;\n  &lt;Routes&gt;\n    &lt;Route path=&quot;/&quot; element={&lt;Home /&gt;} /&gt;\n    &lt;Route path=&quot;/user/:id&quot; element={&lt;UserProfile /&gt;} /&gt;\n    &lt;Route path=&quot;*&quot; element={&lt;NotFound /&gt;} /&gt;\n  &lt;/Routes&gt;\n&lt;/BrowserRouter&gt;</code></pre></section><section class=\"lesson-block\"><h3>Promesas y async/await</h3><p>Una promesa puede estar pending, fulfilled o rejected. async/await permite expresar operaciones basadas en promesas de forma secuencial sin bloquear todo el navegador. try/catch facilita gestionar los errores.</p><pre><code>async function obtenerTareas() {\n  const respuesta = await fetch(\n    &quot;https://jsonplaceholder.typicode.com/todos&quot;\n  );\n  if (!respuesta.ok) {\n    throw new Error(&quot;No se pudieron obtener las tareas&quot;);\n  }\n  return respuesta.json();\n}</code></pre><p>También puede usarse then y catch. Con Fetch, una respuesta HTTP 404 o 500 no rechaza automáticamente la promesa: se comprueba respuesta.ok.</p></section><section class=\"lesson-block\"><h3>Fetch y Axios</h3><div class=\"theory-table\"><table><thead><tr><th>Característica</th><th>Fetch</th><th>Axios</th></tr></thead><tbody><tr><td>Disponibilidad</td><td>API nativa.</td><td>Dependencia que se instala.</td></tr><tr><td>JSON</td><td>Se procesa con response.json().</td><td>Procesamiento habitual automático de respuestas JSON.</td></tr><tr><td>Errores HTTP</td><td>Requiere comprobar ok o status.</td><td>Rechaza estados fuera del rango configurado; por defecto, fuera de 2xx.</td></tr><tr><td>Interceptores</td><td>No ofrece la misma API integrada.</td><td>Interceptores de solicitud y respuesta.</td></tr><tr><td>Timeout</td><td>Se organiza con señales de aborto y control de tiempo.</td><td>Opción timeout, según el entorno.</td></tr><tr><td>Cancelación</td><td>AbortController.</td><td>AbortController; CancelToken está deprecado.</td></tr></tbody></table></div></section><section class=\"lesson-block\"><h3>Solicitud con estados y limpieza</h3><pre><code>useEffect(() =&gt; {\n  const controlador = new AbortController();\n  setCargando(true);\n  setError(&quot;&quot;);\n\n  axios.get(&quot;https://jsonplaceholder.typicode.com/todos&quot;, {\n    signal: controlador.signal\n  })\n    .then((respuesta) =&gt; {\n      if (!controlador.signal.aborted) {\n        setTareas(respuesta.data);\n      }\n    })\n    .catch((error) =&gt; {\n      if (!controlador.signal.aborted) {\n        setError(error.message);\n      }\n    })\n    .finally(() =&gt; {\n      if (!controlador.signal.aborted) setCargando(false);\n    });\n\n  return () =&gt; controlador.abort();\n}, []);</code></pre><p>El ejemplo asume los imports de useEffect y Axios, y estados definidos con useState. La interfaz debe comunicar carga, error, resultados y ausencia de datos. JSONPlaceholder proporciona datos de prueba, no registros institucionales reales.</p></section><section class=\"lesson-block\"><h3>Fuentes de consulta</h3><div class=\"lesson-sources\"><a target=\"_blank\" rel=\"noopener\" href=\"https://es.react.dev/learn/responding-to-events\">React · Eventos ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://es.react.dev/learn/rendering-lists\">React · Listas ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://reactrouter.com/start/declarative/routing\">React Router · Rutas ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://axios-http.com/docs/cancellation\">Axios · Cancelación ↗</a><a target=\"_blank\" rel=\"noopener\" href=\"https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch\">MDN · Fetch ↗</a></div></section>", "learn": "Comprendí cómo una interfaz puede mostrar datos obtenidos de una API. Relacionar el evento, la petición y la presentación de la respuesta me permitió reconocer el recorrido de la información. También distinguí los estados de carga, error, resultados y lista vacía.", "how": "En el trabajo de TaskFlow relacioné la navegación, los filtros y la consulta de tareas con los contenidos del curso. Revisar el renderizado condicional y las listas me ayudó a pensar cómo comunicar lo que ocurre cuando una consulta tarda o falla.", "note": "TaskFlow utiliza datos de prueba de JSONPlaceholder. Falta incorporar su código y confirmar con evidencias los estados implementados."}];
lessonUpdates.forEach(item => {
  const w = weeks[item.index];
  w.theory = item.theory;
  w.reflectionHtml = `<h3>¿Qué aprendí?</h3><p>${item.learn}</p><h3>¿Cómo lo aprendí?</h3><p>${item.how}</p><div class="notice">${item.note}</div>`;
});

weeks[0].labHtml = `<h3>Práctica Semana 01 · Mi primera página de presentación</h3><p>Elaboré una página personal con mi nombre, fotografía, formación en Ingeniería de Sistemas e interés por el frontend. La página reúne enlaces a GitHub, LinkedIn y correo, y se visualizó en el navegador mediante Live Server.</p><h3>Desarrollo de la actividad</h3><ol><li>Organicé el contenido de mi presentación en HTML y trabajé el diseño de la página.</li><li>Utilicé Visual Studio Code y previsualicé el resultado con Live Server.</li><li>Vinculé el trabajo con mi repositorio de GitHub.</li><li>Documenté el resultado y respondí una pregunta sobre la diferencia entre sitio web y aplicación web.</li></ol><h3>Resultado y evidencia</h3><p>La práctica documenta una tarjeta de presentación con fotografía, descripción personal y enlaces. El informe incluye el repositorio y una captura de la página funcionando en el navegador.</p><div class="actions"><a class="primary" href="assets/Practica01_JackelineVivanco.pdf" target="_blank" rel="noopener">Abrir informe PDF ↗</a><a class="lesson-repo" href="assets/Practica01_JackelineVivanco.pdf" download>Descargar informe</a><a class="lesson-repo" href="https://github.com/Jackeline-VS/portafolio-web-uncp" target="_blank" rel="noopener">Ver repositorio ↗</a></div><figure class="practice-evidence"><a href="assets/practica01-preview.png" target="_blank" rel="noopener"><img src="assets/practica01-preview.png" alt="Primera página del informe de Jackeline: datos de la práctica y captura de su página personal" loading="lazy"></a><figcaption>Evidencia del informe original · Semana 1. Pulsa la imagen para ampliarla.</figcaption></figure><h3>Respuesta conceptual</h3><p>Un sitio web suele reunir páginas orientadas a presentar información. Una aplicación web permite realizar tareas mediante interacción y procesamiento de datos. Ambos conceptos pueden coincidir: un sitio puede incorporar funciones de aplicación.</p>`;
weeks[0].reflectionConfirmed = true;

// Semana 5: Framework JS — React.
weeks[4].theory = `<div class="w5-theory">
<section class="lesson-block"><h3>Client Side Rendering</h3><p>En un framework como React, el servidor entrega un HTML casi vacío y un bundle JS. El navegador descarga ese bundle, lo ejecuta y React construye el DOM completo en el cliente.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Client Side Rendering (CSR)</p>
<p class="w1-flow-title">Flujo CSR</p>
<div class="node-flow"><span class="n-blue"><b>Navegador</b>solicita HTML</span><i>→</i><span><b>Servidor</b>devuelve HTML vacío</span><i>→</i><span class="n-amber"><b>Descarga JS</b>bundle de la app</span><i>→</i><span class="n-green"><b>React monta</b>genera el DOM</span></div>
<div class="pros-cons"><div class="pros"><b>Ventajas CSR</b><ul><li>Experiencia fluida (SPA)</li><li>Menos carga al servidor</li><li>Interactividad sin recargar la página</li></ul></div><div class="cons"><b>Desventajas CSR</b><ul><li>SEO más difícil</li><li>Carga inicial lenta</li><li>Requiere JS habilitado</li></ul></div></div>
</div></section>

<section class="lesson-block"><h3>Gestión de dependencias y herramientas</h3><p>Cada proyecto moderno usa un gestor de paquetes y una herramienta de build para compilar, empaquetar y servir la aplicación.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Herramientas de creación y gestión de proyectos</p>
<div class="tool-grid">
<div class="n-amber"><code>Vite</code><p>Bundler ultrarrápido con HMR. Recomendado para React, Vue y Svelte.</p></div>
<div class="n-blue"><code>Create React App</code><p>CLI histórica de React, de configuración cero y más pesada. Hoy está deprecada: no se recomienda para proyectos nuevos.</p></div>
<div><code>Next.js</code><p>Framework full-stack sobre React. SSR, SSG y rutas de API.</p></div>
<div class="n-red"><code>npm / yarn / pnpm</code><p>Gestores de paquetes. Instalan y gestionan las dependencias del proyecto.</p></div>
<div class="n-ink"><code>package.json</code><p>Manifiesto del proyecto: nombre, versión, scripts y dependencias.</p></div>
<div class="n-purple"><code>node_modules</code><p>Carpeta donde se instalan todos los paquetes. No se sube al repositorio.</p></div>
</div></div></section>

<section class="lesson-block"><h3>Desarrollo basado en componentes</h3><p>Un componente es una función que recibe datos y retorna JSX. La interfaz se construye componiendo componentes pequeños y reutilizables en un árbol.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Árbol de componentes React</p>
<div class="tree"><span class="n-ink">&lt;App /&gt;</span><i>↓</i><div class="t-row"><span class="n-blue">&lt;Navbar /&gt;</span><span class="n-purple">&lt;Main /&gt;</span><span class="n-amber">&lt;Footer /&gt;</span></div><i>↓</i><div class="t-row"><span>&lt;Hero /&gt;</span><span>&lt;Cards /&gt;</span></div><small>Cada nodo es un componente independiente y reutilizable</small></div>
</div></section>

<section class="lesson-block"><h3>JSX</h3><p>JSX es una extensión de sintaxis que permite escribir una estructura similar a HTML dentro de JavaScript. Babel o SWC lo compilan a llamadas <code>React.createElement</code>.</p>
<div class="diagram"><p class="diagram-label">Diagrama · JSX — Sintaxis y reglas</p>
<div class="code-pair"><div class="n-blue"><b>JSX (lo que escribes)</b><pre><code>function Card({ title }) {
  return (
    &lt;div className="card"&gt;
      &lt;h2&gt;{title}&lt;/h2&gt;
    &lt;/div&gt;
  )
}</code></pre></div><div><b>JS compilado (Babel/SWC)</b><pre><code>React.createElement(
  "div",
  { className: "card" },
  React.createElement("h2", null, title)
)</code></pre></div></div>
<div class="rules">
<div><b>Un solo elemento raíz</b><span class="ok">✓ &lt;&gt;&lt;div/&gt;&lt;div/&gt;&lt;/&gt;</span><span class="no">✗ &lt;div/&gt;&lt;div/&gt;</span></div>
<div><b>className en vez de class</b><span class="ok">✓ className="btn"</span><span class="no">✗ class="btn"</span></div>
<div><b>Etiquetas siempre cerradas</b><span class="ok">✓ &lt;img /&gt;</span><span class="no">✗ &lt;img&gt;</span></div>
<div><b>JS entre llaves</b><span class="ok">✓ {variable}</span><span class="no">✗ variable</span></div>
</div></div></section>

<section class="lesson-block"><h3>Props y children</h3><p>Los datos fluyen de padre a hijo a través de <strong>props</strong>. <code>children</code> es la prop especial que recibe el contenido JSX anidado dentro de un componente.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Props y children</p>
<div class="code-pair"><div class="n-blue"><b>Padre — envía props</b><pre><code>&lt;Button
  label="Guardar"
  color="green"
  onClick={handleSave}
&gt;
  &lt;Icon name="save" /&gt;
&lt;/Button&gt;</code></pre></div><div class="n-green"><b>Hijo — recibe props</b><pre><code>function Button({
  label,
  color,
  onClick,
  children
}) {
  return (
    &lt;button style={{ color }}
      onClick={onClick}&gt;
      {children} {label}
    &lt;/button&gt;
  )
}</code></pre></div></div>
<div class="key-rule"><b>Regla clave</b><p>Las props fluyen de padre a hijo (unidireccional). El hijo nunca modifica sus props: son de solo lectura. <code>children</code> es la prop especial que contiene el contenido anidado.</p></div>
</div></section>

<section class="lesson-block"><h3>Estilos en React</h3><p>Existen varios enfoques para aplicar estilos en un proyecto React, cada uno con ventajas según el tamaño y las necesidades del proyecto.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Enfoques de estilos en React</p>
<div class="style-cards">
<div class="n-blue"><b>Inline styles</b><span class="ok">+ Valores dinámicos con JS</span><span class="no">− Sin pseudoclases ni media queries</span><pre><code>style={{ color: "red", fontSize: 14 }}</code></pre></div>
<div class="n-amber"><b>CSS stylesheets</b><span class="ok">+ Familiar, soporte completo de CSS</span><span class="no">− Global: colisiones de nombres</span><pre><code>import './Button.css'</code></pre></div>
<div class="n-green"><b>CSS Modules</b><span class="ok">+ Clases con alcance local automático</span><span class="no">− Nombres de clase generados</span><pre><code>import s from './Button.module.css'
&lt;div className={s.btn}&gt;</code></pre></div>
<div class="n-purple"><b>Styled Components</b><span class="ok">+ CSS-in-JS, props dinámicas</span><span class="no">− Costo en ejecución, dependencia extra</span><pre><code>const Btn = styled.button&#96;
  color: red;
&#96;</code></pre></div>
<div class="n-red"><b>Framework CSS</b><span class="ok">+ Rápido, consistente, sin CSS propio</span><span class="no">− Clases extensas, curva de aprendizaje</span><pre><code>&lt;div className="flex gap-4 p-2"&gt;</code></pre></div>
</div></div></section>
</div>`;

weeks[4].reflectionConfirmed = true;
weeks[4].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana comprendí el cambio de paradigma que supone trabajar con un framework. Pasar de HTML estático a construir interfaces como árboles de componentes cambia completamente la forma de pensar el diseño. Props y children me resultaron intuitivos una vez que los practiqué. La idea de que los datos solo fluyen hacia abajo simplifica mucho el razonamiento sobre el código.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de pasar datos con props y children fue muy claro. Ver cómo el componente padre controla la información y el hijo solo la muestra me dejó bien grabado el concepto de flujo unidireccional.</p>`;

// Semana 6: Eventos, condicionales, bucles y APIs.
weeks[5].theory = `<div class="w6-theory">
<section class="lesson-block"><h3>Eventos en React</h3><p>React usa eventos sintéticos: envoltorios sobre los eventos nativos del navegador, normalizados para funcionar igual en todos los navegadores. Los manejadores se pasan como funciones a las props de los elementos.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Eventos en React</p>
<div class="tool-grid">
<div class="n-blue"><code>Mouse</code><ul class="mono-list"><li>onClick</li><li>onDoubleClick</li><li>onMouseEnter</li><li>onMouseLeave</li><li>onMouseMove</li></ul></div>
<div class="n-purple"><code>Teclado</code><ul class="mono-list"><li>onKeyDown</li><li>onKeyUp</li></ul><p>onKeyPress está deprecado; se usan onKeyDown u onKeyUp.</p></div>
<div class="n-green"><code>Formulario</code><ul class="mono-list"><li>onChange</li><li>onSubmit</li><li>onFocus</li><li>onBlur</li><li>onInput</li></ul></div>
<div class="n-amber"><code>Otros</code><ul class="mono-list"><li>onScroll</li><li>onLoad</li><li>onError</li><li>onDragStart</li><li>onDrop</li></ul></div>
</div>
<div class="code-pair one"><div><b>Ejemplo</b><pre><code>function Boton() {
  function handleClick(e) {
    e.preventDefault()    // cancela la acción predeterminada
    console.log(e.target) // elemento que disparó el evento
  }
  return &lt;button onClick={handleClick}&gt;Clic aquí&lt;/button&gt;
}</code></pre></div></div>
<p class="small">preventDefault cancela la acción predeterminada y stopPropagation detiene la propagación del evento.</p>
</div></section>

<section class="lesson-block"><h3>Renderizado condicional</h3><p>React no tiene directivas como <code>v-if</code>. La condición se expresa directamente en JSX usando patrones de JavaScript.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Renderizado condicional</p>
<div class="code-pair">
<div class="n-blue"><b>if / return</b><pre><code>if (!user) return &lt;Login /&gt;
return &lt;Dashboard user={user} /&gt;</code></pre></div>
<div class="n-ink"><b>Operador &amp;&amp;</b><pre><code>{isLoading &amp;&amp; &lt;Spinner /&gt;}
{error &amp;&amp; &lt;ErrorMsg error={error} /&gt;}</code></pre></div>
<div class="n-purple"><b>Ternario ? :</b><pre><code>{isLogged
  ? &lt;Avatar user={user} /&gt;
  : &lt;LoginBtn /&gt;}</code></pre></div>
<div class="n-amber"><b>Variable JSX</b><pre><code>let content
if (status === "ok") content = &lt;Success /&gt;
else content = &lt;Error /&gt;
return &lt;div&gt;{content}&lt;/div&gt;</code></pre></div>
</div>
<div class="key-rule"><b>Cuidado con &amp;&amp;</b><p>Conviene usar una condición booleana: si el operando izquierdo es el número 0, React lo muestra en pantalla. Por ejemplo, usar <code>lista.length &gt; 0 &amp;&amp;</code> en lugar de <code>lista.length &amp;&amp;</code>.</p></div>
</div></section>

<section class="lesson-block"><h3>Renderizado iterativo</h3><p>Para mostrar listas se usa <code>.map()</code> sobre un array. Cada elemento debe tener una <code>key</code> única y estable.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Renderizado iterativo con .map()</p>
<div class="code-pair">
<div class="n-green"><b>Correcto — con key única</b><pre><code>{users.map(user =&gt; (
  &lt;Card
    key={user.id}
    name={user.name}
  /&gt;
))}</code></pre></div>
<div class="n-red"><b>Incorrecto — key con índice</b><pre><code>{users.map((user, i) =&gt; (
  &lt;Card
    key={i}  // se rompe al reordenar
    name={user.name}
  /&gt;
))}</code></pre></div>
</div>
<div class="key-rule"><b>¿Por qué importa la key?</b><p>React usa la key para reconocer cada elemento entre renderizados. Si se agregan, eliminan o reordenan elementos, una key inestable como el índice puede mezclar el estado y causar errores visuales. El índice solo es aceptable en listas que nunca cambian.</p></div>
</div></section>

<section class="lesson-block"><h3>Formularios</h3><p>Los formularios en React pueden ser <strong>controlados</strong> (el estado vive en React) o <strong>no controlados</strong> (el DOM maneja el valor).</p>
<div class="diagram"><p class="diagram-label">Diagrama · Formularios controlados vs no controlados</p>
<div class="code-pair">
<div class="n-ink"><b>Controlado — estado en React</b><pre><code>const [email, setEmail] = useState("")

&lt;input
  value={email}
  onChange={(e) =&gt; setEmail(e.target.value)}
/&gt;</code></pre><p>Útil cuando otras partes de la interfaz dependen del valor.</p></div>
<div><b>No controlado — ref al DOM</b><pre><code>const emailRef = useRef(null)

&lt;input ref={emailRef} /&gt;

// Al enviar:
emailRef.current.value</code></pre><p>Útil cuando basta con leer los datos al enviar.</p></div>
</div></div></section>

<section class="lesson-block"><h3>Routing — React Router</h3><p>React Router permite crear SPAs con múltiples vistas sin recargar la página. Relaciona cada URL con el componente que debe mostrarse.</p>
<div class="diagram"><p class="diagram-label">Diagrama · React Router — Rutas</p>
<div class="routes">
<div><code>/</code><span>&lt;Home /&gt;</span><small>Ruta raíz</small></div>
<div><code>/about</code><span>&lt;About /&gt;</span><small>Ruta estática</small></div>
<div><code>/user/:id</code><span>&lt;UserProfile /&gt;</span><small>Parámetro dinámico</small></div>
<div><code>/blog/*</code><span>&lt;Blog /&gt;</span><small>Rutas anidadas</small></div>
<div><code>*</code><span>&lt;NotFound /&gt;</span><small>Página 404</small></div>
</div>
<div class="code-pair one"><div class="n-blue"><b>Configuración</b><pre><code>&lt;BrowserRouter&gt;
  &lt;Routes&gt;
    &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
    &lt;Route path="/user/:id" element={&lt;UserProfile /&gt;} /&gt;
    &lt;Route path="*" element={&lt;NotFound /&gt;} /&gt;
  &lt;/Routes&gt;
&lt;/BrowserRouter&gt;</code></pre></div></div>
</div></section>

<section class="lesson-block"><h3>Promesas y async/await</h3><p>Una promesa representa un valor que llegará en el futuro. async/await permite escribir código asíncrono de forma secuencial sin bloquear el navegador; try/catch gestiona los errores.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Estados de una promesa</p>
<div class="node-flow"><span class="n-amber"><b>pending</b>en espera</span><i>→</i><span class="n-green"><b>fulfilled</b>resuelta con datos</span><i>/</i><span class="n-red"><b>rejected</b>rechazada con error</span></div>
<div class="code-pair one"><div><b>Ejemplo con fetch</b><pre><code>async function obtenerTareas() {
  const respuesta = await fetch(
    "https://jsonplaceholder.typicode.com/todos"
  )
  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener las tareas")
  }
  return respuesta.json()
}</code></pre></div></div>
<p class="small">Con fetch, una respuesta 404 o 500 no rechaza la promesa automáticamente: se comprueba respuesta.ok.</p>
</div></section>

<section class="lesson-block"><h3>Fetch y Axios</h3>
<div class="diagram"><p class="diagram-label">Diagrama · Fetch vs Axios</p>
<div class="theory-table"><table><thead><tr><th>Característica</th><th>Fetch</th><th>Axios</th></tr></thead><tbody>
<tr><td>Disponibilidad</td><td>API nativa del navegador.</td><td>Dependencia que se instala.</td></tr>
<tr><td>JSON</td><td>Se procesa con response.json().</td><td>Se procesa automáticamente.</td></tr>
<tr><td>Errores HTTP</td><td>Requiere comprobar ok o status.</td><td>Rechaza los estados fuera de 2xx.</td></tr>
<tr><td>Interceptores</td><td>No los incluye.</td><td>Interceptores de solicitud y respuesta.</td></tr>
<tr><td>Cancelación</td><td>AbortController.</td><td>AbortController (CancelToken está deprecado).</td></tr>
</tbody></table></div></div></section>

<section class="lesson-block"><h3>Consumir una API con estados</h3><p>La interfaz debe comunicar qué está pasando en cada momento, no solo mostrar los datos cuando todo sale bien.</p>
<div class="diagram"><p class="diagram-label">Diagrama · Ciclo de una petición en la interfaz</p>
<div class="node-flow"><span class="n-blue"><b>Evento</b>montaje o clic</span><i>→</i><span class="n-amber"><b>Cargando</b>muestra spinner</span><i>→</i><span class="n-red"><b>Error</b>mensaje claro</span><i>/</i><span class="n-green"><b>Datos</b>renderiza la lista</span></div>
<div class="code-pair one"><div><b>useEffect con limpieza</b><pre><code>useEffect(() =&gt; {
  const controlador = new AbortController()
  setCargando(true)

  axios.get("https://jsonplaceholder.typicode.com/todos", {
    signal: controlador.signal
  })
    .then((res) =&gt; setTareas(res.data))
    .catch((err) =&gt; {
      if (!controlador.signal.aborted) setError(err.message)
    })
    .finally(() =&gt; setCargando(false))

  return () =&gt; controlador.abort()
}, [])</code></pre></div></div>
<p class="small">JSONPlaceholder proporciona datos de prueba, no registros reales.</p>
</div></section>

<section class="lesson-block"><h3>Fuentes de consulta</h3><div class="lesson-sources"><a target="_blank" rel="noopener" href="https://es.react.dev/learn/responding-to-events">React · Eventos ↗</a><a target="_blank" rel="noopener" href="https://es.react.dev/learn/rendering-lists">React · Listas ↗</a><a target="_blank" rel="noopener" href="https://reactrouter.com/start/declarative/routing">React Router · Rutas ↗</a><a target="_blank" rel="noopener" href="https://axios-http.com/docs/cancellation">Axios · Cancelación ↗</a><a target="_blank" rel="noopener" href="https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch">MDN · Fetch ↗</a></div></section>
</div>`;

weeks[5].reflectionConfirmed = true;
weeks[5].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana conecté el frontend con datos reales. Entender el ciclo completo (disparar un evento, hacer la petición, esperar la respuesta y renderizar los datos) me dio una visión mucho más completa de cómo funciona una aplicación web en la práctica.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de consumir una API con renderizado condicional e iterativo fue muy completo. Tener que manejar los tres estados (cargando, error y datos listos) me enseñó a pensar en los casos borde, no solo en el camino feliz.</p>`;

// Semana 1: Fundamentos de Tecnologías Web.
weeks[0].theory = `<div class="w1-theory">
<section class="lesson-block"><h3>Soluciones web</h3>
<div class="w1-cols">
<div class="w1-card"><b>Sistema web</b><p>Plataforma en servidor accesible desde el navegador.</p><small>Ej.: sistema de matrícula, ERP</small></div>
<div class="w1-card"><b>Aplicación web</b><p>Software interactivo con lógica propia, sin instalar nada.</p><small>Ej.: Gmail, Figma</small></div>
<div class="w1-card"><b>Sitio web</b><p>Páginas informativas bajo un dominio.</p><small>Ej.: Wikipedia</small></div>
<div class="w1-card"><b>Página web</b><p>Documento HTML único. Bloque básico de la web.</p><small>Ej.: una página de inicio</small></div>
</div></section>

<section class="lesson-block"><h3>Tecnologías web</h3>
<div class="w1-cols">
<div class="w1-card"><b>Frontend</b><ul><li><strong>HTML</strong>: estructura y semántica del contenido (HTML5).</li><li><strong>CSS</strong>: presentación visual — colores, tipografías y layouts responsivos (CSS3).</li><li><strong>JavaScript</strong>: interactividad, manipulación del DOM y comunicación asíncrona (Fetch API).</li></ul></div>
<div class="w1-card"><b>Backend</b><ul><li><strong>PHP</strong>: WordPress y sistemas legacy.</li><li><strong>Python</strong>: Django, FastAPI.</li><li><strong>Java</strong>: sistemas empresariales (Spring Boot).</li><li><strong>Node.js</strong>: JavaScript en el servidor, alta concurrencia.</li></ul></div>
<div class="w1-card"><b>Tecnologías gráficas</b><ul><li><strong>SVG</strong>: vectores XML escalables sin pérdida de calidad.</li><li><strong>Canvas 2D</strong>: dibujo píxel a píxel con JavaScript.</li><li><strong>WebGL</strong>: gráficos 3D en el navegador (OpenGL ES).</li></ul></div>
</div>
<p class="diagram-label">Diagrama · Stack web básico</p>
<div class="w1-stack"><div><b>JavaScript</b><span>Comportamiento e interactividad</span></div><div><b>CSS</b><span>Presentación y estilos visuales</span></div><div><b>HTML</b><span>Estructura y contenido semántico</span></div></div>
<p class="small">Las capas se construyen una sobre otra.</p></section>

<section class="lesson-block"><h3>Protocolos de la web · Modelo TCP/IP</h3><p>Organiza la comunicación en cuatro capas independientes.</p>
<p class="diagram-label">Diagrama · Modelo TCP/IP — 4 capas</p>
<div class="w1-layers">
<div><i>4</i><div><b>Aplicación</b><p>Protocolos que usan las aplicaciones directamente.</p></div><code>HTTP · HTTPS · FTP · DNS · SMTP</code></div>
<div><i>3</i><div><b>Transporte</b><p>Comunicación extremo a extremo entre procesos. TCP es fiable (handshake SYN → SYN-ACK → ACK); UDP es rápido, sin verificación.</p></div><code>TCP · UDP</code></div>
<div><i>2</i><div><b>Internet</b><p>Enrutamiento de paquetes mediante direcciones IP.</p></div><code>IPv4 (32 bits) · IPv6 (128 bits)</code></div>
<div><i>1</i><div><b>Acceso a red</b><p>Transmisión física de bits por el medio.</p></div><code>Ethernet · Wi-Fi · Fibra óptica</code></div>
</div></section>

<section class="lesson-block"><h3>DNS · Domain Name System</h3><p>Traduce nombres de dominio a direcciones IP de forma jerárquica y distribuida.</p>
<p class="diagram-label">Diagrama · Resolución DNS paso a paso</p>
<ol class="w1-steps">
<li><b>Caché local</b><span>Navegador / sistema operativo</span></li>
<li><b>Resolver recursivo</b><span>ISP del usuario</span></li>
<li><b>Root nameserver</b><span>13 servidores — ICANN</span></li>
<li><b>TLD nameserver</b><span>.com · .pe · .org</span></li>
<li><b>Authoritative NS</b><span>Dominio específico</span></li>
<li><b>Dirección IP</b><span>Devuelta al navegador</span></li>
</ol></section>

<section class="lesson-block"><h3>HTTP / HTTPS</h3><p>Protocolo de petición-respuesta sin estado entre cliente y servidor. HTTPS añade cifrado TLS con un certificado digital emitido por una autoridad certificadora (CA).</p>
<p class="diagram-label">Diagrama · Flujo DNS + HTTP</p>
<p class="w1-flow-title">1. Resolución DNS</p>
<div class="hook-flow"><span><b>Navegador</b><br>google.com</span><i>→</i><span><b>Servidor DNS</b><br>traduce</span><i>→</i><span><b>Servidor web</b><br>142.250.x.x</span></div>
<p class="w1-flow-title">2. Petición HTTP / respuesta</p>
<div class="hook-flow"><span><b>Cliente</b><br>GET /</span><i>⇄</i><span><b>HTTPS / TLS</b><br>cifrado</span><i>⇄</i><span><b>Servidor</b><br>200 OK</span></div>

<h4>Métodos HTTP</h4><p>Definen la acción que el cliente quiere realizar sobre un recurso del servidor.</p>
<p class="diagram-label">Diagrama · Métodos HTTP</p>
<div class="w1-methods">
<div class="get"><code>GET</code><b>Solicitar recurso</b><span>Ej.: ver una página</span><small>Solo lectura</small></div>
<div class="post"><code>POST</code><b>Crear nuevo recurso</b><span>Ej.: formulario de registro</span><small>Crea</small></div>
<div class="put"><code>PUT</code><b>Reemplazar recurso completo</b><span>Ej.: actualizar perfil</span><small>Reemplaza</small></div>
<div class="patch"><code>PATCH</code><b>Actualizar parcialmente</b><span>Ej.: cambiar email</span><small>Modifica</small></div>
<div class="delete"><code>DELETE</code><b>Eliminar recurso</b><span>Ej.: borrar cuenta</span><small>Elimina</small></div>
</div>

<h4>Códigos de estado</h4><p>El servidor responde con un número que indica el resultado de la petición. Se agrupan por rango.</p>
<p class="diagram-label">Diagrama · Códigos de estado HTTP</p>
<div class="w1-status">
<div class="s2"><h5>2xx · Éxito</h5><p><code>200</code> OK — solicitud exitosa</p><p><code>201</code> Created — recurso creado (POST)</p></div>
<div class="s3"><h5>3xx · Redirección</h5><p><code>301</code> Moved Permanently — redirección permanente</p></div>
<div class="s4"><h5>4xx · Error del cliente</h5><p><code>400</code> Bad Request — solicitud mal formada</p><p><code>401</code> Unauthorized — requiere autenticación</p><p><code>403</code> Forbidden — sin permiso de acceso</p><p><code>404</code> Not Found — recurso no encontrado</p></div>
<div class="s5"><h5>5xx · Error del servidor</h5><p><code>500</code> Internal Server Error — error inesperado en el servidor</p></div>
</div></section>

<section class="lesson-block"><h3>Roles en el desarrollo web</h3><p>Según la parte del sistema en que trabajan, los desarrolladores se clasifican en tres perfiles.</p>
<p class="diagram-label">Diagrama · Roles del desarrollador</p>
<div class="w1-cols">
<div class="w1-card"><b>Frontend</b><p>Interfaz visual que ve el usuario.</p><small>HTML · CSS · JS · React</small></div>
<div class="w1-card"><b>Backend</b><p>Servidor, lógica y base de datos.</p><small>Node.js · Python · MySQL</small></div>
<div class="w1-card"><b>Fullstack</b><p>Domina cliente y servidor.</p><small>Frontend + Backend</small></div>
</div></section>

<section class="lesson-block"><h3>Visual Studio Code</h3><p>Editor más usado en la industria: 73 % de los desarrolladores (Stack Overflow, 2023). Gratuito, open source y extensible.</p>
<h4>Extensiones</h4>
<div class="theory-table"><table><thead><tr><th>Extensión</th><th>Para qué sirve</th></tr></thead><tbody>
<tr><td>Prettier</td><td>Formatea el código al guardar.</td></tr>
<tr><td>ESLint</td><td>Detecta errores en JS/TS en tiempo real.</td></tr>
<tr><td>Live Server</td><td>Servidor local con recarga automática.</td></tr>
<tr><td>Auto Rename Tag</td><td>Renombra las etiquetas HTML en par.</td></tr>
<tr><td>Path Intellisense</td><td>Autocompletado de rutas en imports.</td></tr>
</tbody></table></div>
<p class="diagram-label">Diagrama · Atajos esenciales de VS Code</p>
<div class="w1-keys">
<div><span><kbd>Ctrl</kbd><kbd>P</kbd></span><p>Abrir archivo por nombre</p></div>
<div><span><kbd>Ctrl</kbd><kbd>⇧</kbd><kbd>P</kbd></span><p>Paleta de comandos</p></div>
<div><span><kbd>Ctrl</kbd><kbd>/</kbd></span><p>Comentar / descomentar</p></div>
<div><span><kbd>Alt</kbd><kbd>Z</kbd></span><p>Ajuste de línea automático</p></div>
<div><span><kbd>Alt</kbd><kbd>↑ / ↓</kbd></span><p>Mover línea arriba o abajo</p></div>
<div><span><kbd>Ctrl</kbd><kbd>D</kbd></span><p>Seleccionar siguiente ocurrencia</p></div>
<div><span><kbd>Ctrl</kbd><kbd>⇧</kbd><kbd>L</kbd></span><p>Seleccionar todas las ocurrencias</p></div>
</div></section>
</div>`;
weeks[0].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Aprendí a distinguir sistema web, aplicación web, sitio web y página web. También comprendí cómo intervienen DNS, IP, TCP y HTTP al acceder a un recurso web, y para qué sirven los métodos HTTP y los códigos de estado.</p><h3>¿Cómo lo aprendí?</h3><p>Mediante diagramas, analogías y la práctica de mi primera página personal. Configurar Visual Studio Code, utilizar Live Server y practicar los atajos me ayudó a organizar el trabajo y comprobar los cambios en el navegador.</p>`;

// Evidencias originales recibidas para las semanas 2 y 3.
weeks[1].labHtml = "<section class=\"lesson-block\"><p class=\"eyebrow\">PRÁCTICA SEMANA 02 · INFORME ACADÉMICO</p><h3>MediSalud · Análisis de requerimientos</h3><p>Estudio de un caso de gestión de citas médicas. El informe identifica a las personas involucradas, las técnicas para recoger sus necesidades y los requisitos que orientarían el desarrollo de un sistema.</p><h3>Objetivo</h3><p>Traducir los problemas del caso en requerimientos organizados y verificables antes de diseñar la solución.</p><h3>Procedimiento documentado</h3><ol><li>Analizar el contexto: citas, disponibilidad médica, recordatorios, historiales y pagos.</li><li>Identificar seis actores: paciente, médico, recepcionista, gerente, aseguradora y equipo de TI.</li><li>Relacionar encuestas, entrevistas, observación y sesiones JAD con la información que se necesita obtener.</li><li>Organizar ocho requerimientos funcionales y seis no funcionales.</li><li>Elaborar una matriz que vincula requisitos, técnicas, actores, prioridades y estados.</li></ol><h3>Resultado</h3><p>Un documento de análisis y una matriz de elicitación para el caso MediSalud. Corresponde a la etapa de definición del sistema; las cifras y metas pertenecen al caso académico.</p><div class=\"actions\"><a class=\"primary\" href=\"assets/semana02-medisalud.pdf\" target=\"_blank\" rel=\"noopener\">Leer informe ↗</a><a class=\"lesson-repo\" href=\"assets/semana02-medisalud.pdf\" download>Descargar PDF</a></div></section><section class=\"lesson-block\"><h3>Relación con el cuaderno</h3><p>La teoría de HTML y CSS de esta semana se conserva en su pestaña. Esta entrega añade el análisis previo: comprender qué necesita una persona permite definir mejor el contenido y las acciones de una interfaz.</p><p class=\"notice\">La evidencia específica del ejercicio de Flexbox y diseño responsivo está pendiente de incorporar.</p></section>";
weeks[2].labHtml = "<section class=\"lesson-block\"><p class=\"eyebrow\">PRÁCTICA SEMANA 03 · INTERFAZ WEB</p><h3>NovaSmart · E-commerce de tecnología</h3><p>Interfaz académica de una tienda de tecnología, documentada con capturas del código y del resultado en el navegador. Combina Bootstrap y utilidades de Tailwind para presentar categorías, promociones, productos y un formulario de pedido.</p><h3>Proceso y resultado</h3><ol><li>Preparar la estructura HTML y la información de la página.</li><li>Organizar la navegación y las categorías del catálogo.</li><li>Diseñar una promoción principal y tarjetas de productos con precio y acciones.</li><li>Incorporar el formulario de pedido y los datos de contacto de la tienda demostrativa.</li><li>Documentar el código y el trabajo con GitHub en el informe grupal.</li></ol><p>Las capturas muestran la presentación de la tienda, cuatro categorías, una sección promocional, seis productos y el formulario. Los informes conservan la evidencia original de la entrega.</p><div class=\"actions\"><a class=\"primary\" href=\"assets/semana03-ecommerce.pdf\" target=\"_blank\" rel=\"noopener\">Ver evidencias ↗</a><a class=\"lesson-repo\" href=\"assets/semana03-informe-grupal.pdf\" target=\"_blank\" rel=\"noopener\">Informe grupal ↗</a><a class=\"lesson-repo\" href=\"https://github.com/Jackeline-VS/VivancoSolano-semana3-ecommerce\" target=\"_blank\" rel=\"noopener\">Repositorio ↗</a></div><div class=\"evidence-gallery\"><figure class=\"practice-evidence\"><a href=\"assets/semana03-ecommerce-1.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/semana03-ecommerce-1.png\" alt=\"Presentación de NovaSmart y captura del repositorio.\" loading=\"lazy\"></a><figcaption>Presentación de NovaSmart y captura del repositorio. Pulsa para ampliar.</figcaption></figure><figure class=\"practice-evidence\"><a href=\"assets/semana03-ecommerce-2.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/semana03-ecommerce-2.png\" alt=\"Categorías del catálogo y sección promocional.\" loading=\"lazy\"></a><figcaption>Categorías del catálogo y sección promocional. Pulsa para ampliar.</figcaption></figure><figure class=\"practice-evidence\"><a href=\"assets/semana03-ecommerce-3.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/semana03-ecommerce-3.png\" alt=\"Tarjetas de productos y formulario de pedido.\" loading=\"lazy\"></a><figcaption>Tarjetas de productos y formulario de pedido. Pulsa para ampliar.</figcaption></figure></div><p class=\"small\">Clasificación basada en el nombre de la entrega, el repositorio y su contenido. El encabezado del informe grupal conserva la denominación “Semana 05” del documento original.</p></section><section class=\"lesson-block\"><p class=\"eyebrow\">PRÁCTICA CALIFICADA 03 · ENTREGA ADICIONAL</p><h3>Sorteo de equipos · HTML, CSS y JavaScript</h3><p>Versión incluida en el ZIP recibido como Semana 3. Permite ingresar participantes, elegir la distribución y generar grupos al azar. Se conserva el código entregado para explorar su funcionamiento.</p><h3>Funciones presentes en el código</h3><ul><li>Lista de participantes y persistencia local en el navegador.</li><li>Distribución por cantidad de equipos o integrantes por equipo.</li><li>Mezcla aleatoria y presentación progresiva de los resultados.</li><li>Exportación de los equipos a JPG mediante Canvas.</li><li>Copia de resultados como texto o por columnas.</li></ul><p>Los comentarios del archivo señalan el trabajo de generación y presentación de equipos (F3) y exportación y copia (F4), junto con un formulario provisional para integrar el trabajo del equipo.</p><div class=\"actions\"><a class=\"primary\" href=\"demos/sorteo-equipos/index.html\" target=\"_blank\" rel=\"noopener\">Abrir práctica ↗</a><a class=\"lesson-repo\" href=\"assets/semana03-sorteo-equipos.zip\" download>Descargar código ZIP</a><a class=\"lesson-repo\" href=\"assets/practica-calificada03-enunciado.pdf\" target=\"_blank\" rel=\"noopener\">Leer enunciado ↗</a></div><p class=\"notice\">El enunciado también propone una ruleta. El ZIP recibido contiene el sorteo de equipos; la ruleta no se presenta como una entrega realizada. La ubicación semanal de esta práctica queda basada en el nombre del ZIP.</p></section>";

weeks[2].reflectionHtml = weeks[2].reflectionHtml.replace(/<div class="notice">[\s\S]*?<\/div>/, '<div class="notice">La entrega incorpora capturas de NovaSmart e informes del uso de Bootstrap y Tailwind. Reflexión adaptada para revisión personal.</div>');

// Evidencias originales del simulador de la Semana 4.
weeks[3].labHtml = "<section class=\"lesson-block\"><p class=\"eyebrow\">PRÁCTICA SEMANA 04 · JAVASCRIPT Y CANVAS</p><h3>Simulador de transmisión de epidemias</h3><p>Aplicación académica que representa personas susceptibles, infectadas y recuperadas mediante un modelo SIR sencillo. La práctica conecta los eventos de la interfaz, el estado de la simulación, la manipulación del DOM y el dibujo con Canvas.</p><h3>Objetivo de la práctica</h3><p>Aplicar funciones y eventos de JavaScript para construir una interfaz interactiva y representar visualmente los cambios de una simulación.</p><h3>Recorrido de la actividad</h3><ol><li>Organizar la interfaz HTML, las explicaciones, los controles y las superficies Canvas.</li><li>Gestionar el estado y los contadores utilizando los conceptos de IIFE, closures y funciones flecha presentados en la práctica.</li><li>Relacionar las acciones del usuario con cambios de estado, clases CSS y parámetros del formulario.</li><li>Representar la evolución del modelo mediante animación y curvas de colores.</li><li>Observar los indicadores de ejecución incluidos en el monitor de la aplicación.</li></ol><h3>Resultado documentado</h3><p>Las cuatro capturas muestran la interfaz ejecutada en el navegador, sus controles, contadores, parámetros y curvas de evolución. Las cifras visibles corresponden a una ejecución de la simulación académica.</p><div class=\"actions\"><a class=\"primary\" href=\"https://github.com/Jackeline-VS/Practica-semana-4--epidemiologia\" target=\"_blank\" rel=\"noopener\">Ver código en GitHub ↗</a></div></section><section class=\"lesson-block\"><h3>Galería de evidencias</h3><p>Recorrido por los principales apartados de la práctica. Abre cada captura para leerla a tamaño completo.</p><div class=\"week4-evidence\"><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">01</span><div><h4>Interfaz y controles de simulación</h4><p>Presentación del modelo SIR, nombre del brote, texto en Canvas y controles de inicio, pausa, reinicio y velocidad.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana04-epidemias-01.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar captura: Interfaz y controles de simulación\"><img src=\"assets/semana04-epidemias-01.png\" alt=\"Captura de la práctica: Presentación del modelo SIR, nombre del brote, texto en Canvas y controles de inicio, pausa, reinicio y velocidad.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Captura original · Semana 04</span><a href=\"assets/semana04-epidemias-01.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana04-epidemias-01.png\" download>Descargar</a></div></figure><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">02</span><div><h4>Funciones y estado de la aplicación</h4><p>Sección sobre IIFE, closures y funciones flecha, con contadores de casos introducidos, frames y clics.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana04-epidemias-02.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar captura: Funciones y estado de la aplicación\"><img src=\"assets/semana04-epidemias-02.png\" alt=\"Captura de la práctica: Sección sobre IIFE, closures y funciones flecha, con contadores de casos introducidos, frames y clics.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Captura original · Semana 04</span><a href=\"assets/semana04-epidemias-02.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana04-epidemias-02.png\" download>Descargar</a></div></figure><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">03</span><div><h4>Manipulación del DOM y validación</h4><p>Controles para cambiar el estado de una persona y parámetros de población, radio de contagio y tiempo de recuperación. La captura muestra el mensaje «Valores válidos».</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana04-epidemias-03.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar captura: Manipulación del DOM y validación\"><img src=\"assets/semana04-epidemias-03.png\" alt=\"Captura de la práctica: Controles para cambiar el estado de una persona y parámetros de población, radio de contagio y tiempo de recuperación. La captura muestra el mensaje «Valores válidos».\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Captura original · Semana 04</span><a href=\"assets/semana04-epidemias-03.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana04-epidemias-03.png\" download>Descargar</a></div></figure><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">04</span><div><h4>Canvas, animación y monitor de ejecución</h4><p>Curvas de susceptibles, infectados y recuperados, junto con el tiempo entre cuadros y los indicadores del monitor de ejecución.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana04-epidemias-04.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar captura: Canvas, animación y monitor de ejecución\"><img src=\"assets/semana04-epidemias-04.png\" alt=\"Captura de la práctica: Curvas de susceptibles, infectados y recuperados, junto con el tiempo entre cuadros y los indicadores del monitor de ejecución.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Captura original · Semana 04</span><a href=\"assets/semana04-epidemias-04.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana04-epidemias-04.png\" download>Descargar</a></div></figure></div></section>";
weeks[3].reflectionHtml = weeks[3].reflectionHtml.replace(/<div class="notice">[\s\S]*?<\/div>/, '<div class="notice">Las capturas del laboratorio documentan el simulador, la manipulación del DOM y la visualización con Canvas. Reflexión adaptada para revisión personal.</div>');

// Informes originales de las semanas 4 y 5.
weeks[3].labHtml += "<section class=\"lesson-block\"><p class=\"eyebrow\">DOCUMENTACIÓN DE LA ENTREGA</p><h3>Informe de práctica · Semana 4</h3><p>Documento original con la guía de laboratorio, capturas del código en Visual Studio Code, resultados en el navegador y enlace al repositorio del simulador.</p><div class=\"actions\"><a class=\"primary\" href=\"assets/semana04-epidemias-informe.pdf\" target=\"_blank\" rel=\"noopener\">Abrir informe PDF ↗</a><a class=\"lesson-repo\" href=\"assets/semana04-epidemias-informe.pdf\" download>Descargar informe</a></div></section>" + weeks[3].labHtml;
weeks[4].labHtml = "<section class=\"lesson-block\"><p class=\"eyebrow\">PRÁCTICA SEMANA 05 · REACT Y VITE</p><h3>SaludMetrics · Dashboard interactivo</h3><p>Aplicación de página única que presenta indicadores de salud simulados. La práctica organiza la interfaz en componentes reutilizables y demuestra cómo transmitir datos, aplicar estilos y actualizar el contenido desde React.</p><h3>Objetivo</h3><p>Construir una interfaz con JSX y comprender la composición de componentes, el uso de props y children y el renderizado del lado del cliente.</p><h3>Desarrollo documentado</h3><ol><li>Crear el proyecto con Vite, React y JavaScript y ejecutarlo localmente.</li><li>Organizar App, Dashboard, Header, Sidebar y MetricCard, separando los componentes y sus estilos.</li><li>Reutilizar MetricCard con diferentes props e insertar la descripción mediante children.</li><li>Aplicar CSS Modules y explorar estilos inline mediante una demostración interactiva.</li><li>Actualizar un contador y un texto sin recargar la página e inspeccionar el contenedor root con DevTools.</li></ol><h3>Resultado</h3><p>El informe presenta tarjetas de pacientes, atenciones, citas y cumplimiento, gráficos mensuales y navegación entre Inicio, Pacientes, Citas médicas y Estadísticas. Las pestañas Dashboard, Componentes, Estilado y CSR permiten explorar los conceptos de la práctica.</p><p>Los registros e indicadores son ficticios. El informe también registra la compilación de producción mediante npm run build y la actualización del repositorio.</p><div class=\"actions\"><a class=\"primary\" href=\"assets/semana05-saludmetrics-informe.pdf\" target=\"_blank\" rel=\"noopener\">Abrir informe PDF ↗</a><a class=\"lesson-repo\" href=\"assets/semana05-saludmetrics-informe.pdf\" download>Descargar informe</a><a class=\"lesson-repo\" href=\"https://github.com/Jackeline-VS/Practica-semana-05---salud-metrics\" target=\"_blank\" rel=\"noopener\">Ver repositorio ↗</a></div></section><section class=\"lesson-block\"><h3>Evidencias seleccionadas</h3><p>Capturas extraídas del informe original. El PDF conserva el desarrollo y las demás evidencias técnicas.</p><div class=\"week4-evidence\"><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">01</span><div><h4>Dashboard e indicadores</h4><p>Vista general de SaludMetrics con tarjetas y gráfico de atenciones; todos los datos son simulados.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana05-dashboard.jpeg\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar: Dashboard e indicadores\"><img src=\"assets/semana05-dashboard.jpeg\" alt=\"Vista general de SaludMetrics con tarjetas y gráfico de atenciones; todos los datos son simulados.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Informe original · Semana 05</span><a href=\"assets/semana05-dashboard.jpeg\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana05-dashboard.jpeg\" download>Descargar</a></div></figure><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">02</span><div><h4>Props y children</h4><p>Ejemplo de una tarjeta reutilizable y el JSX que le transmite información.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana05-props-children.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar: Props y children\"><img src=\"assets/semana05-props-children.png\" alt=\"Ejemplo de una tarjeta reutilizable y el JSX que le transmite información.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Informe original · Semana 05</span><a href=\"assets/semana05-props-children.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana05-props-children.png\" download>Descargar</a></div></figure><figure class=\"evidence-step\"><figcaption><span class=\"evidence-number\">03</span><div><h4>Actualización sin recarga</h4><p>Demostración de CSR con un contador y un texto actualizados en la interfaz.</p></div></figcaption><a class=\"evidence-image\" href=\"assets/semana05-csr.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ampliar: Actualización sin recarga\"><img src=\"assets/semana05-csr.png\" alt=\"Demostración de CSR con un contador y un texto actualizados en la interfaz.\" loading=\"lazy\"></a><div class=\"evidence-actions\"><span>Informe original · Semana 05</span><a href=\"assets/semana05-csr.png\" target=\"_blank\" rel=\"noopener\">Ampliar ↗</a><a href=\"assets/semana05-csr.png\" download>Descargar</a></div></figure></div></section>";
weeks[4].reflectionHtml = weeks[4].reflectionHtml.replace(/<div class="notice">[\s\S]*?<\/div>/, '<div class="notice">El informe documenta las demostraciones de componentes, props, children, estilos y CSR. Reflexión adaptada para revisión personal.</div>');

// Semana 7: Uso de hooks y hooks personalizados (TechStore).
const fig7 = (n, texto) => `<figure class="practice-evidence"><a href="assets/semana07-fig${n}.png" target="_blank"><img src="assets/semana07-fig${n}.png" alt="${texto}" loading="lazy"></a><figcaption><b>Figura ${Number(n)}.</b> ${texto}</figcaption></figure>`;

weeks[6].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Hooks de React</h3><p>Los Hooks son funciones especiales que permiten usar estado y otras características de React en componentes funcionales. Solo pueden llamarse al nivel raíz del componente, nunca dentro de condicionales o bucles.</p>
<p class="diagram-label">Diagrama · Resumen de Hooks</p><div class="hook-grid"><div><code>useState</code><span>Estado local del componente</span></div><div><code>useEffect</code><span>Efectos secundarios y ciclo de vida</span></div><div><code>useContext</code><span>Consumir un contexto global</span></div><div><code>useRef</code><span>Referencia DOM o valor persistente sin render</span></div><div><code>useReducer</code><span>Estado complejo con múltiples acciones</span></div><div><code>useCallback</code><span>Memorizar función entre renders</span></div><div><code>useMemo</code><span>Memorizar cálculo costoso entre renders</span></div></div></section>

<section class="lesson-block"><h3>useState</h3><p>Agrega estado local a un componente. Devuelve un par: el valor actual y una función para actualizarlo. Cada llamada a la función de actualización dispara un re-render.</p>
<p class="diagram-label">Diagrama · useState — Ciclo de estado</p><div class="hook-flow"><span>estado inicial</span><i>→</i><span>setState(nuevoValor)</span><i>→</i><span>re-render</span><i>→</i><span>UI actualizada</span></div>
<pre><code>const [count, setCount] = useState(0)
const [user, setUser] = useState(null)
const [list, setList] = useState([])

// Actualizar basado en valor anterior (seguro)
setCount((prev) =&gt; prev + 1)

// Actualizar objeto parcialmente
setUser((prev) =&gt; ({ ...prev, name: "Ana" }))</code></pre>
<div class="notice"><b>Regla importante.</b> Nunca mutar el estado directamente. Siempre pasar un nuevo valor u objeto para que React detecte el cambio y re-renderice.</div></section>

<section class="lesson-block"><h3>useEffect</h3><p>Ejecuta efectos secundarios después del render: peticiones a APIs, suscripciones, manipulación del DOM. El array de dependencias controla cuándo se ejecuta.</p>
<p class="diagram-label">Diagrama · useEffect</p><div class="hook-cards">
<div><b>Sin array</b><span>Se ejecuta en cada render</span><pre><code>useEffect(() =&gt; { ... })</code></pre></div>
<div><b>Array vacío []</b><span>Solo al montar (componentDidMount)</span><pre><code>useEffect(() =&gt; { ... }, [])</code></pre></div>
<div><b>[dep1, dep2]</b><span>Al montar y cuando cambia la dependencia</span><pre><code>useEffect(() =&gt; { ... }, [userId])</code></pre></div>
<div><b>Con cleanup</b><span>Limpia al desmontar o antes del siguiente efecto</span><pre><code>useEffect(() =&gt; {
  const id = setInterval(fn, 1000)
  return () =&gt; clearInterval(id)
}, [])</code></pre></div></div></section>

<section class="lesson-block"><h3>useContext</h3><p>Permite consumir un contexto sin necesidad de pasar props manualmente por cada nivel del árbol de componentes.</p>
<p class="diagram-label">Diagrama · useContext — evitar prop drilling</p><div class="hook-cards two">
<div><b>Sin Context — prop drilling</b><pre><code>App (theme)
  └ Layout (theme)
    └ Sidebar (theme)
      └ Button (theme)
        ↑ pasada manualmente
          en cada nivel</code></pre></div>
<div><b>Con Context — directo</b><pre><code>App
  └ ThemeProvider
    └ Layout
      └ Sidebar
        └ Button
          ← useContext(ThemeCtx)
            accede directo</code></pre></div></div>
<pre><code>// 1. Crear contexto
const ThemeCtx = createContext("dark")

// 2. Proveer valor
&lt;ThemeCtx.Provider value={theme}&gt;
  &lt;App /&gt;
&lt;/ThemeCtx.Provider&gt;

// 3. Consumir en cualquier hijo
const theme = useContext(ThemeCtx)</code></pre></section>

<section class="lesson-block"><h3>useRef</h3><p>Crea una referencia mutable que persiste entre renders. Se usa para acceder directamente al DOM o para guardar valores sin provocar re-renders.</p>
<p class="diagram-label">Diagrama · useRef</p><div class="hook-cards two">
<div><b>Referencia al DOM</b><pre><code>const inputRef = useRef()
&lt;input ref={inputRef} /&gt;
inputRef.current.focus()</code></pre></div>
<div><b>Valor persistente sin re-render</b><pre><code>const countRef = useRef(0)
// Cambiar .current no dispara render
countRef.current++</code></pre></div></div>
<div class="notice"><b>useRef vs useState.</b> Ambos persisten valores entre renders. La diferencia: cambiar <code>ref.current</code> no provoca re-render, cambiar estado sí.</div></section>

<section class="lesson-block"><h3>useReducer</h3><p>Alternativa a useState para estados complejos. Centraliza las transiciones de estado en una función reductora pura.</p>
<p class="diagram-label">Diagrama · useReducer</p><div class="hook-flow"><span><b>Componente</b><br>dispatch(action)</span><i>→</i><span><b>Reducer</b><br>(state, action) =&gt; newState</span><i>→</i><span><b>Nuevo estado</b><br>re-render</span></div>
<pre><code>function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 }
    case "decrement": return { count: state.count - 1 }
    case "reset":     return { count: 0 }
    default: return state
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 })
dispatch({ type: "increment" })</code></pre>
<div class="notice">Preferir useReducer sobre useState cuando el estado tiene múltiples sub-valores o las transiciones son complejas.</div></section>

<section class="lesson-block"><h3>useCallback y useMemo</h3><p>Hooks de optimización. Evitan recálculos o recreaciones innecesarias entre renders memoizando funciones y valores.</p>
<p class="diagram-label">Diagrama · useCallback y useMemo — Optimización</p><div class="hook-cards two">
<div><b>useCallback</b><span>Memoriza una función. Solo se recrea si cambian sus dependencias.</span><pre><code>const handleClick = useCallback(() =&gt; {
  doSomething(id)
}, [id])
// útil al pasar callbacks a hijos memoizados</code></pre></div>
<div><b>useMemo</b><span>Memoriza el resultado de un cálculo costoso.</span><pre><code>const sorted = useMemo(() =&gt;
  [...items].sort((a, b) =&gt; a.price - b.price)
, [items])
// no recalcula si items no cambió</code></pre></div></div>
<div class="notice"><b>¿Cuándo usarlos?</b> Solo cuando hay un problema de rendimiento medible. Aplicarlos en exceso añade complejidad innecesaria.</div></section>
</div>`;

weeks[6].labHtml = `<div class="week7-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 07 · INFORME</p><h3>TechStore — SPA de tienda de tecnología</h3><p>Aplicación con Vite y React que consume la API pública DummyJSON para mostrar laptops, smartphones, tablets y accesorios. Incluye búsqueda, filtros por categoría, carrito, checkout con validación, cambio de tema y un laboratorio de render. La práctica se desarrolló en cinco pasos, cada uno registrado como commit en el repositorio.</p><div class="actions"><a class="lesson-repo" href="assets/semana07-techstore-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/techstore-react-hooks">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Ciclo de render, StrictMode y Profiler</h3><p>Se envolvió la aplicación en <code>&lt;StrictMode&gt;</code> en main.jsx. Se creó la vista Lab con un contador que ejecuta tres setState en un mismo clic y un componente hijo que recibe una prop fija. El análisis se hizo con el Profiler y no con console.log, ya que StrictMode ejecuta dos veces los componentes en desarrollo y los logs no reflejan el rendimiento real.</p>
${fig7('01', 'main.jsx: la app está envuelta en StrictMode y en los Providers de contexto.')}
${fig7('02', 'RenderLab.jsx: tres actualizaciones de estado dentro del mismo evento (batching).')}
${fig7('03', 'Profiler: un solo commit (1/1) a pesar de los tres setState. Navbar no se re-renderiza (gris).')}
${fig7('04', 'Profiler: RenderLab se renderiza por "Hook 1 changed" (useState) e Hijo porque su padre se renderizó.')}
<div class="notice"><b>Conclusión.</b> React agrupa las actualizaciones de un mismo evento (batching). Un componente se re-renderiza cuando cambia su estado, cuando se renderiza su padre o cuando cambia un contexto que consume.</div></section>

<section class="lesson-block"><h3>Paso 2: useEffect con async/await y AbortController</h3><p>Se migró la petición fetch de .then() a async/await dentro de useEffect. Como useEffect no puede ser async, se define una función async interna. Se añadió un AbortController y la función de limpieza <code>return () =&gt; controller.abort()</code>, que cancela la petición si el componente se desmonta y evita memory leaks.</p><p><b>¿Por qué [ ] no significa "se ejecuta una vez"?</b> El array vacío indica que el efecto no depende de valores reactivos. En desarrollo, StrictMode monta, desmonta y vuelve a montar el componente para comprobar que la limpieza funciona; por eso el efecto se ejecuta dos veces y la primera petición queda cancelada.</p>
${fig7('05', 'Catálogo cargado con productos reales de la API, filtrado por la categoría Smartphones.')}
${fig7('06', 'Catálogo completo (38 productos) con tarjetas de imagen, categoría, rating y precio.')}</section>

<section class="lesson-block"><h3>Paso 3: useContext (tema y carrito)</h3><p>Se crearon dos contextos separados por dominio, como recomienda la guía: ThemeContext (tema claro/oscuro) y CartContext (productos del carrito). Ambos se proveen en main.jsx y se consumen con los hooks useTheme() y useCart() desde Navbar, ProductCard, Carrito y Checkout, sin prop drilling.</p>
${fig7('07', 'ThemeContext.jsx: Provider con useState y useEffect que aplica data-theme al documento.')}
${fig7('08', 'Tienda en tema claro, cambiado desde el botón del Navbar mediante useContext.')}
${fig7('09', 'Carrito compartido por contexto: el contador del Navbar y el total se actualizan en toda la app.')}</section>

<section class="lesson-block"><h3>Paso 4: useMemo, useCallback, React.memo y useRef</h3><ul><li><b>useMemo:</b> el filtro de productos (búsqueda + categoría) solo se recalcula cuando cambian productos, busqueda o categoria.</li><li><b>useCallback:</b> las funciones agregar, quitar y vaciar de CartContext mantienen la misma referencia entre renders.</li><li><b>React.memo:</b> ProductCard no se re-renderiza si sus props no cambian.</li><li><b>useRef:</b> da foco automático al buscador y al campo Nombre del Checkout sin provocar re-renders.</li></ul>
${fig7('10', 'Catalogo.jsx: useRef para el foco y useMemo para el filtro de productos.')}</section>

<section class="lesson-block"><h3>Paso 5: Hooks personalizados useFetch y useForm</h3><p>Se extrajo la lógica repetitiva a hooks propios. useFetch encapsula la petición, los estados data/cargando/error y la limpieza con AbortController, y se reutiliza en el Catálogo. useForm maneja valores, cambios, validación y reset del formulario de Checkout. Se respetaron las reglas de Hooks: no se llaman dentro de loops, condiciones ni funciones anidadas, y el return condicional del Checkout va después de todos los hooks.</p>
${fig7('11', 'useForm.js: hook personalizado para valores, errores, handleChange, handleSubmit y reset.')}
${fig7('12', 'Checkout: pedido confirmado tras validar el formulario con useForm; el carrito se vacía.')}</section>
</div>`;

weeks[6].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana fue de las más densas del curso, pero también de las más útiles. Entender cuándo usar cada hook cambia completamente la calidad del código. La diferencia entre useCallback y useMemo no era clara al principio, pero con los ejemplos quedó claro que uno memoriza funciones y el otro valores calculados.</p><h3>¿Cómo lo aprendí?</h3><p>Crear un custom hook propio en el laboratorio fue la mejor forma de fijar el concepto. Ver cómo se puede extraer toda la lógica de fetching en un solo useFetch reutilizable me mostró el valor real de los hooks más allá de los que ya vienen en React.</p>`;
weeks[6].reflectionConfirmed = true;


// Semana 9: Tecnología Web Backend (PHP y JSP).
weeks[8].labHtml = `<div class="week9-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 09 · INFORMES</p><h3>PHP y JSP: despliegue, sesiones y códigos HTTP</h3><p>Dos prácticas de laboratorio sobre tecnología backend. En ambas se desplegó en local una aplicación con PHP (Apache/XAMPP, puerto 8080) y la misma lógica con JSP (Apache Tomcat, puerto 8081), validando datos en el servidor, guardando el estado en la sesión y comprobando los códigos de estado HTTP.</p></section>

<section class="lesson-block"><h3>Práctica 1: registro de estudiantes (PHP y JSP)</h3><p>Se implementó un formulario de registro de estudiantes con la misma lógica en ambas tecnologías, para comparar su arquitectura y su ciclo de vida.</p>
<ul>
<li><strong>Entorno:</strong> XAMPP 8.2.12 con PHP 8.2.12, Apache Tomcat 10.1.61 y JDK 25. Apache y Tomcat usaban el puerto 8080 por defecto, así que se cambió el conector de Tomcat a 8081 en <code>server.xml</code>.</li>
<li><strong>PHP:</strong> <code>procesar.php</code> rechaza métodos distintos de POST con 405 y la cabecera <code>Allow: POST</code>, valida con <code>filter_input()</code>, redirige con 302 si hay errores y cuenta los envíos en <code>$_SESSION</code>.</li>
<li><strong>JSP:</strong> <code>procesar.jsp</code> usa declaración, scriptlet y EL, con <code>request.getParameter()</code> y <code>session.setAttribute()</code>.</li>
<li><strong>Pruebas:</strong> se comprobaron los códigos 200, 302, 304 y 405 desde DevTools. Una prueba XSS con <code>&lt;script&gt;alert(1)&lt;/script&gt;</code> se mostró como texto porque la salida está escapada.</li>
<li><strong>Ciclo de vida medido:</strong> la primera petición a <code>procesar.jsp</code> tras modificarlo tardó 528 ms (traducción y compilación), frente a 15–25 ms en las siguientes.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana09-php-jsp-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab09-php-jsp">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Práctica 2: sistema de registro de contacto (PHP y JSP)</h3><p>Sistema que recibe nombre y correo, los valida y sanitiza, los guarda en la sesión del usuario y responde con una tabla de registros.</p>
<ul>
<li><strong>PHP:</strong> <code>index.html</code>, <code>procesar.php</code>, <code>registros.php</code>, <code>funciones.php</code>, <code>.htaccess</code> y páginas de error. Responde 201 al registrar, 400 si los datos no son válidos y 405 si no se usa POST. La cookie de sesión es HttpOnly y SameSite.</li>
<li><strong>JSP:</strong> <code>index.jsp</code>, <code>procesar.jsp</code>, <code>registros.jsp</code>, la tabla con JSTL (<code>&lt;c:forEach&gt;</code> y <code>&lt;c:out&gt;</code>) y <code>web.xml</code> con las páginas de error.</li>
<li><strong>Seguridad:</strong> escape de la salida (<code>htmlspecialchars()</code> y <code>&lt;c:out&gt;</code>), solo método POST, <code>funciones.php</code> bloqueado con 403 y <code>WEB-INF</code> inaccesible.</li>
<li><strong>Pruebas:</strong> 16 pruebas HTTP automatizadas con curl; todas devolvieron el código esperado.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana09-registro-contacto-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab09-registro-contacto">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Comparación PHP y JSP</h3><div class="theory-table"><table><thead><tr><th>Criterio</th><th>PHP</th><th>JSP</th></tr></thead><tbody>
<tr><td>Ciclo de vida</td><td>Se interpreta en cada petición; no guarda estado en memoria entre peticiones.</td><td>Se traduce a servlet, se compila una vez y queda cargado en la JVM.</td></tr>
<tr><td>Primera petición</td><td>Cuesta lo mismo que las demás.</td><td>Más lenta (528 ms medidos); luego muy rápida.</td></tr>
<tr><td>Despliegue</td><td>Copiar archivos a <code>htdocs</code>; sin compilación.</td><td>Carpeta o <code>.war</code> en <code>webapps</code> con <code>WEB-INF</code> y <code>web.xml</code>.</td></tr>
<tr><td>Estado</td><td><code>session_start()</code> y <code>$_SESSION</code> (cookie PHPSESSID).</td><td><code>HttpSession</code> (cookie JSESSIONID).</td></tr>
<tr><td>Escape de salida</td><td><code>htmlspecialchars()</code></td><td><code>&lt;c:out&gt;</code> o <code>fn:escapeXml</code></td></tr>
</tbody></table></div></section>
</div>`;

weeks[8].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana cambié de perspectiva, pasé del frontend al backend. Entender cómo el servidor recibe una petición, ejecuta lógica, consulta la base de datos y genera HTML me ayudó a cerrar el ciclo completo de una aplicación web. PHP y JSP son tecnologías distintas pero con el mismo objetivo: generar respuestas dinámicas en el servidor.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de despliegue fue clave. Configurar Apache para PHP y Tomcat para JSP me enseñó que el entorno de ejecución importa tanto como el código. Sin el servidor correcto, nada funciona.</p>`;
weeks[8].reflectionConfirmed = true;


// Semana 10: Lenguaje Python.
weeks[9].title = 'Lenguaje Python';
weeks[9].theory = `
<h3>Introducción a Python</h3><p>Python es un lenguaje de propósito general, interpretado y de tipado dinámico. Su filosofía prioriza la legibilidad del código. La indentación no es opcional: define los bloques de código.</p>
<h4>Variables y cadenas</h4><pre><code># Variables (tipado dinámico)
nombre = "Ana"
edad = 22
pi = 3.14
activo = True

# Cadenas: métodos útiles
nombre.upper()       # "ANA"
nombre.lower()       # "ana"
nombre.strip()       # elimina espacios
f"Hola {nombre}"     # f-string</code></pre>
<h4>Indentación y comentarios</h4><pre><code># Comentario de una línea

"""
Comentario
multilínea (docstring)
"""

# La indentación define bloques
if edad &gt;= 18:
    print("Mayor de edad")  # 4 espacios
    print("Puede votar")
else:
    print("Menor de edad")</code></pre>
<h3>Tipos de datos</h3><p>Python tiene tipado dinámico: el tipo se asigna automáticamente según el valor. La función <code>type()</code> permite verificar el tipo de cualquier variable.</p>
<div class="theory-table"><table><thead><tr><th>Tipo</th><th>Ejemplos</th><th>Descripción</th></tr></thead><tbody>
<tr><td><code>int</code></td><td>42, -10, 0</td><td>Entero sin límite de tamaño</td></tr>
<tr><td><code>float</code></td><td>3.14, -0.5, 1e10</td><td>Número de punto flotante</td></tr>
<tr><td><code>str</code></td><td>"hola", 'mundo'</td><td>Cadena de texto inmutable</td></tr>
<tr><td><code>bool</code></td><td>True, False</td><td>Subclase de int (1 y 0)</td></tr>
<tr><td><code>list</code></td><td>[1, "a", True]</td><td>Colección ordenada y mutable</td></tr>
<tr><td><code>tuple</code></td><td>(1, 2, 3)</td><td>Colección ordenada e inmutable</td></tr>
<tr><td><code>dict</code></td><td>{"k": "v", "n": 1}</td><td>Pares clave-valor, ordenado (3.7+)</td></tr>
<tr><td><code>set</code></td><td>{1, 2, 3}</td><td>Colección sin duplicados, sin orden</td></tr>
<tr><td><code>None</code></td><td>None</td><td>Ausencia de valor (como null)</td></tr>
</tbody></table></div>
<h3>Listas, tuplas y diccionarios</h3><p>Las colecciones son estructuras fundamentales de Python. La diferencia clave: las listas son mutables, las tuplas son inmutables y los diccionarios son pares clave-valor.</p>
<h4>list: mutable</h4><pre><code>frutas = ["manzana", "pera", "uva"]

frutas.append("mango")   # agregar
frutas.remove("pera")    # eliminar
frutas[0]                # "manzana"
frutas[-1]               # último
frutas[1:3]              # slice
len(frutas)              # tamaño</code></pre>
<h4>tuple: inmutable</h4><pre><code>punto = (10, 20)
colores = ("rojo", "verde", "azul")

# Acceso igual que lista
punto[0]          # 10

# Útil para datos fijos
# No tiene .append ni .remove
x, y = punto      # desempaquetado</code></pre>
<h4>dict: clave y valor</h4><pre><code>persona = {"nombre": "Ana", "edad": 22, "activo": True}

persona["nombre"]            # "Ana"
persona.get("email", "N/A")  # valor por defecto si no existe
persona["ciudad"] = "Lima"   # agregar clave
del persona["activo"]        # eliminar clave
persona.keys()               # claves
persona.values()             # valores
persona.items()              # pares (clave, valor)</code></pre>
<h3>Condicionales y estructuras de control</h3>
<h4>Condicionales</h4><pre><code>nota = 85

if nota &gt;= 90:
    print("Excelente")
elif nota &gt;= 70:
    print("Aprobado")
else:
    print("Reprobado")

# Ternario
resultado = "Aprueba" if nota &gt;= 70 else "Reprueba"

# match (Python 3.10+)
match nota:
    case 100: print("Perfecto")
    case _:   print("Otro")</code></pre>
<h4>Bucle for</h4><pre><code>for i in range(5):      # 0,1,2,3,4
    print(i)

for fruta in frutas:
    print(fruta)

# enumerate: índice y valor
for i, v in enumerate(frutas):
    print(i, v)</code></pre>
<h4>Bucle while</h4><pre><code>n = 0
while n &lt; 5:
    print(n)
    n += 1
    if n == 3:
        break     # sale del bucle
    # continue    # salta a la siguiente</code></pre>
<h3>Funciones</h3><p>Las funciones en Python son de primera clase. Soportan parámetros por defecto, argumentos variables (<code>*args</code>, <code>**kwargs</code>) y pueden retornar múltiples valores como tupla.</p>
<h4>Declaración y retorno</h4><pre><code>def saludar(nombre, saludo="Hola"):
    """Docstring: descripción"""
    return f"{saludo}, {nombre}!"

saludar("Ana")                 # "Hola, Ana!"
saludar("Ana", "Buenos días")</code></pre>
<h4>*args y **kwargs</h4><pre><code>def suma(*numeros):
    return sum(numeros)
suma(1, 2, 3, 4)   # 10

def perfil(**datos):
    for k, v in datos.items():
        print(f"{k}: {v}")
perfil(nombre="Ana", edad=22)</code></pre>
<h4>Lambda (función anónima)</h4><pre><code>doble = lambda x: x * 2
doble(5)   # 10

# Útil con map, filter, sorted
nums = [3, 1, 4, 1, 5]
sorted(nums, key=lambda x: -x)</code></pre>
<h4>Retorno múltiple</h4><pre><code>def min_max(lista):
    return min(lista), max(lista)

minimo, maximo = min_max([3, 1, 7, 2])
# minimo = 1, maximo = 7</code></pre>
<h3>Programación orientada a objetos</h3>
<h4>Clases, atributos e instancias</h4><p>Una clase es el molde; la instancia es el objeto creado a partir de ese molde. <code>__init__</code> es el constructor y <code>self</code> referencia a la instancia.</p>
<pre><code>class Animal:
    # Atributo de clase (compartido)
    reino = "Animalia"

    def __init__(self, nombre, sonido):   # Constructor
        self.nombre = nombre              # Atributo de instancia
        self.sonido = sonido

    def hablar(self):                     # Método
        return f"{self.nombre} dice {self.sonido}"

    def __str__(self):                    # Representación en string
        return f"Animal({self.nombre})"

    def __del__(self):                    # Destructor
        print(f"{self.nombre} eliminado")

# Instancia
perro = Animal("Rex", "guau")
perro.hablar()    # "Rex dice guau"
print(perro)      # "Animal(Rex)"</code></pre>
<div class="theory-table"><table><thead><tr><th>Elemento</th><th>Función</th></tr></thead><tbody><tr><td><code>__init__</code></td><td>Constructor: se llama al crear la instancia</td></tr><tr><td><code>__del__</code></td><td>Destructor: al eliminar la instancia</td></tr><tr><td><code>self</code></td><td>Referencia a la instancia actual</td></tr></tbody></table></div>
<h4>Herencia, encapsulamiento y polimorfismo</h4><p>Python soporta herencia múltiple. El encapsulamiento se logra con los prefijos <code>_</code> (protegido) y <code>__</code> (privado). El polimorfismo permite que objetos de distintas clases respondan al mismo método de manera diferente.</p>
<h4>Herencia simple y múltiple</h4><pre><code>class Perro(Animal):   # hereda de Animal
    def __init__(self, nombre):
        super().__init__(nombre, "guau")

    def hablar(self):   # sobreescribe el método
        return f"¡{self.sonido.upper()}!"

# Herencia múltiple
class C(A, B):
    pass</code></pre>
<h4>Encapsulamiento</h4><pre><code>class Cuenta:
    def __init__(self, saldo):
        self.__saldo = saldo    # privado

    @property
    def saldo(self):            # getter
        return self.__saldo

    @saldo.setter
    def saldo(self, valor):     # setter
        if valor &gt;= 0:
            self.__saldo = valor</code></pre>
<h4>Polimorfismo</h4><pre><code># Mismo método, comportamiento distinto según la clase
animales = [Perro("Rex"), Gato("Luna"), Pato("Donald")]
for a in animales:
    print(a.hablar())   # cada uno responde a su manera</code></pre>
<h3>Excepciones y módulos</h3><p>Las excepciones manejan errores en tiempo de ejecución con <code>try/except/finally</code>. Los módulos permiten organizar y reutilizar código separándolo en archivos.</p>
<h4>Manejo de excepciones</h4><pre><code>try:
    resultado = 10 / 0
except ZeroDivisionError:
    print("No se puede dividir entre 0")
except (TypeError, ValueError) as e:
    print(f"Error: {e}")
else:
    print("Sin errores")       # si no hubo excepción
finally:
    print("Siempre se ejecuta")

# Lanzar excepción
raise ValueError("Valor inválido")</code></pre>
<h4>Módulos</h4><pre><code># Importar módulo estándar
import math
math.sqrt(16)      # 4.0
math.pi            # 3.14159...

import os
import sys
import json

# Importar específico
from datetime import datetime
from random import randint, choice

# Módulo propio (utils.py)
from utils import formatear_fecha</code></pre>
`;
weeks[9].labHtml = `<div class="week10-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 10 · INFORMES</p><h3>Python y API REST con Node.js</h3><p>Dos prácticas de laboratorio: un sistema de gestión de productos por línea de comandos en Python, con programación orientada a objetos, y una API RESTful de productos con Node.js, Express y MySQL.</p></section>

<section class="lesson-block"><h3>Práctica 1: sistema de gestión de productos (CLI en Python)</h3><p>Se refactorizó el código base de la guía para aplicar POO, excepciones personalizadas y una organización modular. El proyecto se divide en <code>main.py</code>, el paquete <code>models</code> (Producto, Electronico, Libro y DescuentoMixin) y el paquete <code>utils</code> (excepciones, validadores y formateadores).</p>
<ul>
<li><strong>Herencia y MRO:</strong> <code>Electronico</code> y <code>Libro</code> heredan de <code>Producto</code>. <code>DescuentoMixin</code> se combina con ambas mediante herencia múltiple (<code>ElectronicoOferta</code> y <code>LibroOferta</code>), con constructores cooperativos y <code>super()</code>.</li>
<li><strong>Encapsulamiento:</strong> atributos protegidos con <code>@property</code> y setters que validan el rango; el autor del libro es privado.</li>
<li><strong>Polimorfismo:</strong> <code>calcular_precio_final()</code> se sobrescribe en cada clase. Por ejemplo, un electrónico de S/ 2000 con 20 % de oferta cuesta 2000 × 1.18 × 0.80 = S/ 1,888.00.</li>
<li><strong>Excepciones:</strong> jerarquía propia (<code>ProductoError</code>, <code>ValidationError</code>, <code>NotFoundError</code>) y un menú que captura los errores con <code>try/except/else/finally</code> y los registra en <code>app.log</code>.</li>
<li><strong>Calidad:</strong> 13 pruebas unitarias con <code>unittest</code> (6 de ruta feliz y 7 de error), formato con Black y Pylint con 10.00/10.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana10-sistema-productos-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab10-sistema-productos">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Práctica 2: API RESTful de productos (Node.js, Express y MySQL)</h3><p>Servidor backend con arquitectura MVC (<code>config</code>, <code>controllers</code> y <code>routes</code>) conectado a la base <code>db_lab10</code> de MySQL mediante un pool de conexiones de <code>mysql2/promise</code>.</p>
<div class="theory-table"><table><thead><tr><th>Método</th><th>Ruta</th><th>Propósito</th><th>Éxito</th></tr></thead><tbody>
<tr><td>GET</td><td><code>/api/productos</code></td><td>Listar productos activos</td><td>200</td></tr>
<tr><td>GET</td><td><code>/api/productos/:id</code></td><td>Obtener un producto</td><td>200</td></tr>
<tr><td>POST</td><td><code>/api/productos</code></td><td>Crear producto</td><td>201</td></tr>
<tr><td>PUT</td><td><code>/api/productos/:id</code></td><td>Actualizar producto</td><td>200</td></tr>
<tr><td>DELETE</td><td><code>/api/productos/:id</code></td><td>Eliminación lógica (<code>activo = 0</code>)</td><td>200</td></tr>
</tbody></table></div>
<ul>
<li><strong>Seguridad:</strong> todas las consultas usan <code>pool.execute()</code> con placeholders <code>?</code> (prepared statements), lo que evita la inyección SQL. Las credenciales están en <code>.env</code>, excluido del repositorio con <code>.gitignore</code>.</li>
<li><strong>Errores:</strong> cada controlador responde con el código adecuado (400, 404 o 500) y un mensaje JSON; los errores 500 no muestran el stack trace al cliente.</li>
<li><strong>Pruebas:</strong> 8 peticiones con REST Client de VS Code que cubren los cuatro verbos y los casos de error. Todas devolvieron el código esperado, incluido el 500 con MySQL detenido.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana10-api-productos-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab10-api-productos">Consultar el código en GitHub ↗</a></div></section>
</div>`;

weeks[9].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Python me resultó más accesible que JavaScript por su sintaxis limpia. La indentación obligatoria que al principio parecía una restricción terminó siendo una ventaja: el código queda visualmente organizado sin esfuerzo extra. La POO en Python se siente más directa que en otros lenguajes gracias a la claridad de self y los métodos especiales.</p><h3>¿Cómo lo aprendí?</h3><p>Practicando los conceptos uno por uno: primero tipos y colecciones, luego funciones y finalmente clases. Ver cómo el polimorfismo permite tratar objetos distintos de forma uniforme fue el momento en que la orientación a objetos terminó de tener sentido para mí.</p>`;
weeks[9].reflectionConfirmed = true;


// Semana 11: Django — MTV, URLs, Vistas, Plantillas y Modelos.
weeks[10].theory = `
<section class="lesson-block"><h3>Patrón MTV de Django</h3><p>Django sigue el patrón MTV (Model-Template-View), una variante del MVC clásico. El URL dispatcher actúa como controlador y dirige las peticiones a la vista correcta.</p>
<div class="theory-table"><table><thead><tr><th>Capa MTV</th><th>Archivo</th><th>Responsabilidad</th></tr></thead><tbody>
<tr><td><strong>Model</strong></td><td><code>models.py</code></td><td>ORM — define y accede a la base de datos</td></tr>
<tr><td><strong>Template</strong></td><td><code>templates/*.html</code></td><td>HTML con etiquetas y filtros Django</td></tr>
<tr><td><strong>View</strong></td><td><code>views.py</code></td><td>Lógica de petición y respuesta</td></tr>
<tr><td><strong>URLs</strong></td><td><code>urls.py</code></td><td>URL dispatcher — asocia rutas con vistas</td></tr>
</tbody></table></div>
<p>El flujo de una petición: <strong>Request → urls.py → View → Model → Template → Response</strong>.</p></section>

<section class="lesson-block"><h3>Instalación y estructura del proyecto</h3><p>Django organiza el código en un proyecto principal y múltiples aplicaciones independientes. Cada app tiene sus propios modelos, vistas, URLs y plantillas.</p>
<div class="theory-table"><table><thead><tr><th>Comando</th><th>Función</th></tr></thead><tbody>
<tr><td><code>pip install django</code></td><td>Instalar Django en el entorno virtual</td></tr>
<tr><td><code>django-admin startproject miproyecto</code></td><td>Crear el proyecto principal</td></tr>
<tr><td><code>python manage.py startapp blog</code></td><td>Crear una aplicación dentro del proyecto</td></tr>
<tr><td><code>python manage.py runserver</code></td><td>Iniciar el servidor de desarrollo</td></tr>
<tr><td><code>python manage.py makemigrations</code></td><td>Generar archivos de migración</td></tr>
<tr><td><code>python manage.py migrate</code></td><td>Aplicar las migraciones a la base de datos</td></tr>
</tbody></table></div>
<pre><code>miproyecto/
├── manage.py           ← CLI del proyecto
├── miproyecto/
│   ├── settings.py     ← Configuración
│   ├── urls.py         ← URLs raíz
│   └── wsgi.py         ← Deploy producción
└── blog/               ← App
    ├── models.py       ← Modelos
    ├── views.py        ← Vistas
    ├── urls.py         ← URLs de la app
    ├── admin.py        ← Panel admin
    └── templates/      ← Plantillas HTML</code></pre></section>

<section class="lesson-block"><h3>Gestión de URLs y Vistas</h3><p>Las URLs se definen en <code>urls.py</code> y apuntan a vistas. Cada ruta recibe un <code>name</code> para poder referenciarse con <code>{% url %}</code> sin escribir rutas literales. Las vistas pueden ser funciones (FBV) o clases (CBV).</p>
<div class="theory-table"><table><thead><tr><th>Tipo</th><th>Cuándo usarlo</th></tr></thead><tbody>
<tr><td><strong>FBV</strong> (vista basada en función)</td><td>Páginas simples, lógica directa, control total del flujo</td></tr>
<tr><td><strong>CBV</strong> (vista basada en clase)</td><td>Listados, formularios, operaciones CRUD — reduce código repetitivo</td></tr>
</tbody></table></div>
<pre><code># urls.py
from django.urls import path, include
from . import views

urlpatterns = [
    path("", views.inicio, name="inicio"),
    path("blog/", include("blog.urls")),
    path("post/&lt;int:pk&gt;/", views.detalle, name="detalle"),
]

# FBV
def inicio(request):
    posts = Post.objects.all()
    return render(request, "blog/inicio.html", {"posts": posts})

# CBV con ListView
class PostListView(ListView):
    model = Post
    template_name = "blog/lista.html"
    context_object_name = "posts"

    def get_queryset(self):
        return Post.objects.filter(publicado=True)

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["categorias"] = Categoria.objects.all()
        return context</code></pre></section>

<section class="lesson-block"><h3>Plantillas — Herencia, Etiquetas y Filtros</h3><p>El motor de plantillas de Django genera HTML dinámico con herencia de bloques, etiquetas de control y filtros para formatear datos.</p>
<pre><code>&lt;!-- base.html --&gt;
&lt;title&gt;{% block title %}Sitio{% endblock %}&lt;/title&gt;
&lt;main&gt;
  {% block content %}{% endblock %}
&lt;/main&gt;

&lt;!-- blog.html --&gt;
{% extends "base.html" %}
{% block title %}Blog{% endblock %}
{% block content %}
  {% for post in posts %}
    &lt;h2&gt;{{ post.titulo }}&lt;/h2&gt;
    &lt;p&gt;{{ post.contenido|truncatewords:20 }}&lt;/p&gt;
    {% if post.publicado %}&lt;span&gt;Publicado&lt;/span&gt;{% endif %}
  {% empty %}
    &lt;p&gt;No hay entradas.&lt;/p&gt;
  {% endfor %}
{% endblock %}</code></pre>
<div class="theory-table"><table><thead><tr><th>Elemento</th><th>Uso</th></tr></thead><tbody>
<tr><td><code>{% extends %}</code> / <code>{% block %}</code></td><td>Herencia — las plantillas hijas rellenan los bloques de la madre</td></tr>
<tr><td><code>{% url 'nombre' %}</code></td><td>Genera la URL de una ruta por su name, sin escribirla a mano</td></tr>
<tr><td><code>{% for %}</code> / <code>{% empty %}</code></td><td>Recorre una colección; empty se muestra si está vacía</td></tr>
<tr><td><code>{% if %}</code> / <code>{% elif %}</code> / <code>{% else %}</code></td><td>Condicionales para mostrar o no contenido</td></tr>
<tr><td><code>{{ valor|upper }}</code></td><td>Filtro: convierte a mayúsculas</td></tr>
<tr><td><code>{{ texto|truncatewords:20 }}</code></td><td>Filtro: acorta el texto a 20 palabras</td></tr>
<tr><td><code>{{ fecha|date:"d/m/Y" }}</code></td><td>Filtro: formatea una fecha</td></tr>
<tr><td><code>{{ precio|floatformat:2 }}</code></td><td>Filtro: redondea a 2 decimales</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Modelos y API de base de datos (ORM)</h3><p>Los modelos definen la estructura de la base de datos como clases Python. Django genera el SQL automáticamente y expone una API de consultas (QuerySet) sin necesidad de escribir SQL directamente.</p>
<pre><code>from django.db import models

class Post(models.Model):
    titulo    = models.CharField(max_length=200)
    contenido = models.TextField()
    fecha     = models.DateTimeField(auto_now_add=True)
    publicado = models.BooleanField(default=False)
    autor     = models.ForeignKey("auth.User", on_delete=models.CASCADE)

    class Meta:
        ordering = ["-fecha"]

    def __str__(self):
        return self.titulo</code></pre>
<div class="theory-table"><table><thead><tr><th>Tipo de campo</th><th>Descripción</th></tr></thead><tbody>
<tr><td><code>CharField(max_length=N)</code></td><td>Texto corto con límite de caracteres</td></tr>
<tr><td><code>TextField()</code></td><td>Texto largo sin límite</td></tr>
<tr><td><code>DecimalField(max_digits, decimal_places)</code></td><td>Número decimal de precisión fija</td></tr>
<tr><td><code>DateTimeField(auto_now_add=True)</code></td><td>Fecha y hora; se asigna sola al crear el registro</td></tr>
<tr><td><code>BooleanField(default=False)</code></td><td>Verdadero / Falso</td></tr>
<tr><td><code>ForeignKey(Modelo, on_delete=...)</code></td><td>Relación muchos a uno</td></tr>
</tbody></table></div>
<pre><code>Post.objects.all()                           # todos los registros
Post.objects.filter(publicado=True)          # filtrar
Post.objects.get(pk=1)                       # uno exacto
Post.objects.order_by("-fecha")              # ordenar descendente
Post.objects.filter(titulo__icontains="py")  # búsqueda parcial
Post.objects.count()                         # contar

# Crear, actualizar y eliminar
p = Post.objects.create(titulo="Nuevo", contenido="...")
p.titulo = "Actualizado"; p.save()
p.delete()</code></pre>
<p><strong>Lazy evaluation:</strong> los QuerySets son perezosos; la consulta a la base de datos solo se ejecuta cuando se evalúan (al recorrer con <code>for</code>, al usar <code>len()</code> o al mostrarse en la plantilla). Los filtros encadenados producen una sola consulta SQL.</p></section>
`;

weeks[10].labHtml = `<div class="week11-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 11 · INFORMES</p><h3>Django MTV: Catálogo de Productos</h3><p>Dos prácticas de laboratorio sobre el patrón MTV de Django. En ambas se construyó una aplicación web con modelo <code>Producto</code>, rutas nombradas, vistas FBV y CBV (ListView), plantillas con herencia y consultas ORM, desplegada con SQLite y el servidor de desarrollo de Django.</p></section>

<section class="lesson-block"><h3>Práctica 1 (individual): TechStore — Catálogo de productos</h3><p>Aplicación Django 5.2 que muestra un catálogo de productos electrónicos almacenados en SQLite y permite filtrarlos por categoría.</p>
<ul>
<li><strong>Proyecto:</strong> <code>tienda</code> + app <code>catalogo</code>. Git inicializado antes de escribir código; <code>db.sqlite3</code> excluida, <code>migrations/</code> incluida.</li>
<li><strong>Modelo <code>Producto</code>:</strong> campos <code>nombre</code>, <code>categoria</code> (choices), <code>precio</code>, <code>stock</code> y <code>fecha_registro</code>. Ordenamiento por <code>nombre</code>. 6 productos registrados en la shell.</li>
<li><strong>Rutas:</strong> <code>/</code> (FBV <code>home</code>) y <code>/productos/</code> (CBV <code>ProductoListView</code>). URLs nombradas con <code>app_name = 'catalogo'</code>.</li>
<li><strong>Vistas:</strong> <code>home</code> cuenta productos totales y agotados (<code>filter(stock=0)</code>). <code>ProductoListView</code> filtra por categoría con <code>get_queryset()</code> y agrega categorías al contexto con <code>get_context_data()</code>.</li>
<li><strong>Plantillas:</strong> <code>base.html</code> con Bootstrap 5.3 (CDN) y herencia de bloques. Filtros <code>title</code> y <code>date:"d/m/Y H:i"</code>. Badge verde para stock y rojo para agotado con <code>{% if %}</code>.</li>
<li><strong>ORM probado en shell:</strong> <code>all()</code>, <code>filter(categoria=...)</code>, <code>filter(precio__lt=1000)</code>, <code>filter(stock=0)</code>.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana11-django-mtv-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab11-django-catalogo">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Práctica 2 (grupal): TechZone — Catálogo de Productos Tecnológicos</h3><p>Aplicación Django 6.1 con arquitectura MTV completa: proyecto <code>config</code>, app <code>catalogo</code>, plantillas globales en <code>templates/</code> y estilos propios con CSS Grid responsive.</p>
<ul>
<li><strong>Configuración:</strong> <code>LANGUAGE_CODE = 'es-pe'</code>, <code>TIME_ZONE = 'America/Lima'</code>, <code>django.contrib.humanize</code> habilitado. Plantillas en carpeta global <code>templates/</code>.</li>
<li><strong>Modelo <code>Producto</code>:</strong> campos <code>nombre</code>, <code>precio</code>, <code>categoria</code>, <code>stock</code> y <code>creado_en</code>. Ordenamiento por <code>-creado_en</code>. 8 productos cargados desde fixture JSON.</li>
<li><strong>Vistas:</strong> <code>home</code> (FBV) con contadores total/disponibles/agotados. <code>ProductoListView</code> (CBV) con 3 QuerySets encadenados: stock &gt; 0, filtro por categoría (<code>categoria__iexact</code>) y búsqueda por nombre (<code>nombre__icontains</code>).</li>
<li><strong>Plantillas:</strong> <code>base.html</code>, <code>home.html</code> y <code>catalogo.html</code> con herencia, bloques, bucles, condicionales y filtros <code>upper</code>, <code>title</code>, <code>floatformat:2</code> y <code>naturaltime</code>.</li>
<li><strong>Lazy evaluation demostrado:</strong> los 3 filtros encadenados en <code>get_queryset()</code> producen una sola consulta SQL que se ejecuta al renderizar la plantilla.</li>
<li><strong>Pruebas:</strong> <code>GET /</code> (200), <code>GET /catalogo/</code> (200), <code>GET /catalogo/?q=samsung</code> (1 resultado), <code>GET /catalogo/?q=xyz</code> (muestra <code>{% empty %}</code>).</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana11-catalogo-mtv-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab11-catalogo-mtv">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Comparación de las dos prácticas</h3><div class="theory-table"><table><thead><tr><th>Aspecto</th><th>TechStore (individual)</th><th>TechZone (grupal)</th></tr></thead><tbody>
<tr><td>Django</td><td>5.2.19</td><td>6.1.3</td></tr>
<tr><td>Proyecto / app</td><td><code>tienda</code> / <code>catalogo</code></td><td><code>config</code> / <code>catalogo</code></td></tr>
<tr><td>Plantillas</td><td>En la app (<code>catalogo/templates/</code>)</td><td>Carpeta global (<code>templates/</code>)</td></tr>
<tr><td>Estilos</td><td>Bootstrap 5.3 (CDN)</td><td>CSS propio con CSS Grid</td></tr>
<tr><td>Datos de prueba</td><td>Shell interactiva (6 productos)</td><td>Fixture JSON (8 productos)</td></tr>
<tr><td>Búsqueda por nombre</td><td>No</td><td>Sí (<code>nombre__icontains</code>)</td></tr>
<tr><td>Filtro humanize</td><td>No</td><td>Sí (<code>naturaltime</code>)</td></tr>
</tbody></table></div></section>
</div>`;

weeks[10].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Django me mostró lo productivo que puede ser un framework con baterías incluidas. En pocas líneas tengo un ORM, un sistema de plantillas con herencia, un panel de administración automático y un servidor de desarrollo. El patrón MTV tiene mucho sentido una vez que ves cómo fluye la petición desde la URL hasta la plantilla.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de vistas, plantillas y modelos fue progresivo. Primero definí el modelo, lo migré, luego creé la vista y finalmente la plantilla. Ver cada pieza conectarse fue la mejor forma de entender el flujo completo de Django.</p>`;
weeks[10].reflectionConfirmed = true;


// Semana 12: Formularios, Admin, Middleware y Sesiones.
weeks[11].theory = `
<section class="lesson-block"><h3>Gestión de Formularios en Django</h3><p>Django proporciona dos clases base para formularios. <strong>Form</strong> se usa para formularios independientes no ligados a un modelo. <strong>ModelForm</strong> genera el formulario automáticamente desde un modelo, reduciendo el código al mínimo.</p>
<div class="theory-table"><table><thead><tr><th>Clase</th><th>Uso</th><th>Ventaja</th></tr></thead><tbody>
<tr><td><code>Form</code></td><td>Formulario libre, no ligado a modelo</td><td>Control total sobre los campos</td></tr>
<tr><td><code>ModelForm</code></td><td>Formulario basado en un modelo ORM</td><td>Genera campos y guarda con <code>.save()</code></td></tr>
</tbody></table></div>
<pre><code># forms.py
from django import forms
from .models import Producto

class BusquedaForm(forms.Form):
    termino = forms.CharField(max_length=100, label="Buscar")

class ProductoForm(forms.ModelForm):
    class Meta:
        model = Producto
        fields = ["nombre", "precio", "stock"]
        widgets = {
            "nombre": forms.TextInput(attrs={"class": "form-control"}),
        }

# views.py — uso típico
def crear(request):
    form = ProductoForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect("lista")
    return render(request, "crear.html", {"form": form})

# template crear.html
# &lt;form method="post"&gt;
#   {% csrf_token %}
#   {{ form.as_p }}
#   &lt;button type="submit"&gt;Guardar&lt;/button&gt;
# &lt;/form&gt;</code></pre>
<p><code>{% csrf_token %}</code> es obligatorio en todo formulario POST: genera un campo oculto con un token que Django verifica para prevenir ataques CSRF.</p></section>

<section class="lesson-block"><h3>Validación y Sanitización</h3><p>Django valida los datos al llamar a <code>form.is_valid()</code>. Los campos limpios quedan disponibles en <code>form.cleaned_data</code>. Se pueden añadir reglas adicionales con validadores o métodos <code>clean_&lt;campo&gt;</code>.</p>
<div class="theory-table"><table><thead><tr><th>Mecanismo</th><th>Cuándo usarlo</th></tr></thead><tbody>
<tr><td><code>validators=[...]</code> en el campo</td><td>Regla reusable que solo mira un campo</td></tr>
<tr><td><code>clean_&lt;campo&gt;(self)</code></td><td>Validación avanzada de un campo específico</td></tr>
<tr><td><code>clean(self)</code></td><td>Validación cruzada entre varios campos</td></tr>
</tbody></table></div>
<pre><code>from django.core.exceptions import ValidationError

def solo_positivo(value):
    if value &lt;= 0:
        raise ValidationError("El valor debe ser mayor que cero.")

class ProductoForm(forms.ModelForm):
    precio = forms.DecimalField(validators=[solo_positivo])

    def clean_nombre(self):
        nombre = self.cleaned_data["nombre"]
        if Producto.objects.filter(nombre=nombre).exists():
            raise ValidationError("Ya existe un producto con ese nombre.")
        return nombre.strip()

    def clean(self):
        datos = super().clean()
        precio = datos.get("precio")
        stock  = datos.get("stock")
        if precio and stock and precio &gt; 1000 and stock &lt; 5:
            raise ValidationError("Precio alto con stock insuficiente.")
        return datos

    class Meta:
        model  = Producto
        fields = ["nombre", "precio", "stock"]</code></pre></section>

<section class="lesson-block"><h3>Django Admin</h3><p>El panel de administración de Django permite gestionar los modelos desde una interfaz web sin escribir ninguna vista. Se activa con <code>@admin.register</code> o <code>admin.site.register()</code>. La clase <code>ModelAdmin</code> controla cómo aparece el modelo en el listado y el formulario de edición.</p>
<pre><code>from django.contrib import admin
from .models import Producto

@admin.register(Producto)
class ProductoAdmin(admin.ModelAdmin):
    list_display  = ("nombre", "categoria", "precio", "stock", "estado_stock")
    list_filter   = ("categoria",)
    search_fields = ("nombre",)
    ordering      = ("nombre",)

    @admin.display(description="Estado", boolean=True)
    def estado_stock(self, obj):
        return obj.stock &gt; 0</code></pre>
<div class="theory-table"><table><thead><tr><th>Atributo</th><th>Función</th></tr></thead><tbody>
<tr><td><code>list_display</code></td><td>Columnas visibles en el listado</td></tr>
<tr><td><code>list_filter</code></td><td>Panel lateral de filtros rápidos</td></tr>
<tr><td><code>search_fields</code></td><td>Barra de búsqueda por los campos indicados</td></tr>
<tr><td><code>ordering</code></td><td>Orden predeterminado de las filas</td></tr>
<tr><td><code>@admin.display</code></td><td>Declara un campo calculado (método del ModelAdmin)</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Middleware</h3><p>El middleware es una capa de procesamiento que envuelve cada petición y respuesta. Se aplica en el orden de <code>MIDDLEWARE</code> en <code>settings.py</code> (entrada en orden, salida en orden inverso). Es útil para logging, autenticación, compresión o auditoría.</p>
<pre><code># middleware.py
import logging
logger = logging.getLogger(__name__)

class AuditoriaMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        logger.info(f"Petición: {request.method} {request.path}")
        response = self.get_response(request)
        logger.info(f"Respuesta: {response.status_code}")
        return response

# settings.py
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    # ... middlewares de Django ...
    "miapp.middleware.AuditoriaMiddleware",
]</code></pre>
<p>La función <code>get_response</code> puede ser la vista final o el siguiente middleware en la pila; el patrón es siempre el mismo: procesar antes, llamar a <code>get_response</code>, procesar la respuesta.</p></section>

<section class="lesson-block"><h3>Sesiones, Autenticación y Autorización</h3><p>Django ofrece un sistema completo de identidad: sesiones del lado del servidor, autenticación de usuarios y autorización por permisos o grupos.</p>
<div class="theory-table"><table><thead><tr><th>Concepto</th><th>API principal</th></tr></thead><tbody>
<tr><td>Sesión</td><td><code>request.session["clave"] = valor</code> / <code>.get("clave")</code> / <code>.flush()</code></td></tr>
<tr><td>Autenticación</td><td><code>authenticate(request, username=…, password=…)</code> → User o None</td></tr>
<tr><td>Inicio de sesión</td><td><code>login(request, user)</code></td></tr>
<tr><td>Cierre de sesión</td><td><code>logout(request)</code></td></tr>
<tr><td>Proteger vistas</td><td><code>@login_required</code> (redirige a login si no autenticado)</td></tr>
<tr><td>Permisos</td><td><code>@permission_required("app.permiso")</code></td></tr>
</tbody></table></div>
<pre><code>from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required, permission_required

def vista_login(request):
    if request.method == "POST":
        user = authenticate(request,
                            username=request.POST["username"],
                            password=request.POST["password"])
        if user:
            login(request, user)
            return redirect("dashboard")
    return render(request, "login.html")

def vista_logout(request):
    logout(request)
    return redirect("login")

@login_required
def dashboard(request):
    visitas = request.session.get("visitas", 0) + 1
    request.session["visitas"] = visitas
    return render(request, "dashboard.html", {"visitas": visitas})

@permission_required("catalogo.add_producto", raise_exception=True)
def crear_producto(request):
    ...</code></pre></section>
`;

weeks[11].labHtml = `<div class="week12-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 12 · INFORMES</p><h3>Formularios, Admin, Middleware y Autenticación en Django</h3><p>Tres prácticas de laboratorio sobre los mecanismos de seguridad y gestión de datos de Django: una individual de cinco fases y dos casos grupales con diferentes dominios de negocio.</p></section>

<section class="lesson-block"><h3>Práctica 1 (individual): Sistema de Seguridad Django — 5 fases</h3><p>Proyecto Django que cubre de forma incremental los cinco grandes temas de la semana: formularios, validación, panel admin, middleware y autenticación con autorización.</p>
<ul>
<li><strong>Fase 1 — Formularios:</strong> <code>Form</code> libre para búsqueda y <code>ModelForm</code> para creación y edición de productos. Formularios renderizados con <code>{{ form.as_p }}</code> y protegidos con <code>{% csrf_token %}</code>.</li>
<li><strong>Fase 2 — Validación y sanitización:</strong> validador personalizado <code>solo_positivo</code> en <code>precio</code>; método <code>clean_nombre()</code> que verifica unicidad y hace <code>.strip()</code>; método <code>clean()</code> para validación cruzada precio-stock.</li>
<li><strong>Fase 3 — Django Admin:</strong> <code>ProductoAdmin</code> con <code>list_display</code>, <code>search_fields</code>, <code>list_filter</code> y campo calculado <code>estado_stock</code> decorado con <code>@admin.display(boolean=True)</code>.</li>
<li><strong>Fase 4 — Middleware, sesiones y autenticación:</strong> <code>AuditoriaMiddleware</code> que registra método, ruta y código de respuesta; contador de visitas en <code>request.session</code>; vistas de login/logout con <code>authenticate()</code> y <code>login()</code>/<code>logout()</code>.</li>
<li><strong>Fase 5 — Integración y auditoría:</strong> decoradores <code>@login_required</code> y <code>@permission_required</code> en vistas críticas; superusuario con permisos específicos para el grupo <em>Gestores</em>; pruebas de acceso con y sin sesión activa.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana12-django-seguridad-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-django-seguridad">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Práctica 2a (grupal — Caso 1): Sistema de Préstamos de Equipos de Laboratorio</h3><p>Aplicación Django para gestionar el préstamo de equipos de laboratorio entre estudiantes y coordinadores. Implementa formularios con validaciones de negocio, panel admin personalizado y control de acceso por rol.</p>
<ul>
<li><strong>Modelos:</strong> <code>Equipo</code> (nombre, código, estado) y <code>Prestamo</code> (equipo, estudiante, fecha_prestamo, fecha_devolucion, activo). Relación ForeignKey con <code>on_delete=PROTECT</code>.</li>
<li><strong>Formularios:</strong> <code>PrestamoForm</code> con validación que impide prestar un equipo ya prestado (<code>clean_equipo()</code>). <code>csrf_token</code> en todas las vistas POST.</li>
<li><strong>Admin:</strong> <code>PrestamoAdmin</code> con <code>list_display</code> incluyendo estado del equipo calculado, filtros por activo y fechas, y búsqueda por nombre de equipo.</li>
<li><strong>Autenticación:</strong> vistas de préstamo protegidas con <code>@login_required</code>; rol <em>coordinador</em> con permiso <code>change_prestamo</code> para aprobar devoluciones.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana12-practica-grupal-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-caso1-prestamos-laboratorio">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Práctica 2b (grupal — Caso 2): Sistema de Consultas Médicas</h3><p>Aplicación Django para registrar y gestionar consultas médicas entre médicos y pacientes. Incluye formularios de registro de citas, validaciones clínicas y autorización por perfil de usuario.</p>
<ul>
<li><strong>Modelos:</strong> <code>Medico</code> (nombre, especialidad, disponible), <code>Paciente</code> (nombre, DNI, fecha_nacimiento) y <code>Consulta</code> (medico, paciente, fecha, diagnostico, activa). Relaciones ForeignKey entre los tres.</li>
<li><strong>Formularios:</strong> <code>ConsultaForm</code> con <code>ModelForm</code>; validación <code>clean()</code> que verifica que el médico esté disponible y que no exista otra consulta activa en la misma fecha y hora.</li>
<li><strong>Admin:</strong> <code>ConsultaAdmin</code> con columnas calculadas (nombre del médico, especialidad) y búsqueda por DNI del paciente. <code>MedicoAdmin</code> con <code>list_display</code> y toggle de disponibilidad.</li>
<li><strong>Sesiones y autorización:</strong> contador de consultas vistas por sesión; <code>@permission_required("consultas.add_consulta")</code> para el rol <em>recepcionista</em>; médicos solo ven sus propias consultas filtrando por <code>request.user</code>.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana12-practica-grupal-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-caso2-consultas-medicas">Consultar el código en GitHub ↗</a></div></section>
</div>`;

weeks[11].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana conecté tres aspectos críticos de cualquier aplicación real: formularios con validación, un panel de administración y seguridad de sesiones. El middleware me aclaró cómo Django procesa internamente cada petición. No es magia, es una cadena de capas bien definida.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de sistema web backend me obligó a usar formularios, admin y autenticación juntos. Ver cómo <code>@login_required</code> redirige automáticamente al login y cómo <code>cleaned_data</code> garantiza datos seguros fue la parte más práctica y útil.</p>`;
weeks[11].reflectionConfirmed = true;


// Semana 13: APIs RESTful con Django REST Framework.
weeks[12].theory = `
<section class="lesson-block"><h3>Introducción a REST</h3><p>REST (Representational State Transfer) es un estilo arquitectónico para diseñar servicios web. Una API RESTful expone recursos mediante URLs y usa métodos HTTP para operar sobre ellos. Sus seis principios guían el diseño de APIs escalables e interoperables.</p>
<div class="theory-table"><table><thead><tr><th>Principio</th><th>Descripción</th></tr></thead><tbody>
<tr><td><strong>Stateless</strong></td><td>Cada petición contiene toda la información necesaria; el servidor no guarda estado del cliente entre requests</td></tr>
<tr><td><strong>Client-Server</strong></td><td>Separación clara entre cliente (UI) y servidor (datos/lógica); cada uno evoluciona independientemente</td></tr>
<tr><td><strong>Uniform Interface</strong></td><td>Recursos identificados por URLs, manipulados mediante representaciones JSON/XML y métodos HTTP estándar</td></tr>
<tr><td><strong>Cacheable</strong></td><td>Las respuestas deben indicar si pueden cachearse para mejorar rendimiento y escalabilidad</td></tr>
<tr><td><strong>Layered System</strong></td><td>El cliente no sabe si habla directamente con el servidor o pasa por proxies, balanceadores o cachés</td></tr>
<tr><td><strong>HATEOAS</strong></td><td>Las respuestas incluyen hipervínculos a acciones disponibles; el cliente descubre la API navegando links</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Diseño de Endpoints RESTful</h3><p>Los recursos se nombran en plural y en minúsculas. Las acciones se expresan con métodos HTTP, no con verbos en la URL.</p>
<div class="theory-table"><table><thead><tr><th>Método</th><th>URL</th><th>Acción</th><th>Código</th></tr></thead><tbody>
<tr><td><code>GET</code></td><td><code>/api/posts/</code></td><td>Listar todos los posts</td><td>200 OK</td></tr>
<tr><td><code>POST</code></td><td><code>/api/posts/</code></td><td>Crear un nuevo post</td><td>201 Created</td></tr>
<tr><td><code>GET</code></td><td><code>/api/posts/{id}/</code></td><td>Obtener un post específico</td><td>200 OK</td></tr>
<tr><td><code>PUT</code></td><td><code>/api/posts/{id}/</code></td><td>Reemplazar post completo</td><td>200 OK</td></tr>
<tr><td><code>PATCH</code></td><td><code>/api/posts/{id}/</code></td><td>Actualizar campos parciales</td><td>200 OK</td></tr>
<tr><td><code>DELETE</code></td><td><code>/api/posts/{id}/</code></td><td>Eliminar el post</td><td>204 No Content</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Serialización con Django REST Framework</h3><p>La serialización convierte objetos Python a JSON y viceversa. <code>ModelSerializer</code> genera automáticamente los campos desde el modelo.</p>
<pre><code>from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["id", "titulo", "contenido", "fecha"]
        # read_only_fields = ["fecha"]

# Serializar (objeto Python → JSON)
post = Post.objects.get(pk=1)
s = PostSerializer(post)
s.data   # {"id": 1, "titulo": "..."}

# Deserializar (JSON → objeto)
s = PostSerializer(data=request.data)
if s.is_valid():
    s.save()</code></pre>
<div class="theory-table"><table><thead><tr><th>Serializer avanzado</th><th>Uso</th></tr></thead><tbody>
<tr><td><code>HyperlinkedModelSerializer</code></td><td>Expone el campo <code>url</code> y relaciones como hipervínculos en lugar de IDs</td></tr>
<tr><td><code>ReadOnlyField(source="rel.campo")</code></td><td>Campo de solo lectura que sigue una relación</td></tr>
<tr><td><code>SerializerMethodField()</code></td><td>Campo calculado; requiere método <code>get_&lt;campo&gt;(self, obj)</code></td></tr>
<tr><td><code>validate_&lt;campo&gt;(self, value)</code></td><td>Validación por campo específico</td></tr>
<tr><td><code>validate(self, data)</code></td><td>Validación cruzada entre campos</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Filtrado, Paginación y Throttling</h3><p>DRF permite filtrar por query params, paginar resultados y limitar el uso por usuario o IP. Configurando <code>REST_FRAMEWORK</code> en <code>settings.py</code> se aplica a toda la API sin repetir código en las vistas.</p>
<pre><code>REST_FRAMEWORK = {
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
    "DEFAULT_PAGINATION_CLASS":
        "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 10,
    "DEFAULT_THROTTLE_CLASSES": [
        "rest_framework.throttling.AnonRateThrottle",
        "rest_framework.throttling.UserRateThrottle",
    ],
    "DEFAULT_THROTTLE_RATES": {"anon": "100/day", "user": "1000/day"},
}

# En el ViewSet
filterset_fields = ["publicado", "autor"]
search_fields    = ["titulo", "contenido"]
ordering_fields  = ["fecha", "titulo"]

# Respuesta paginada
# {"count": 100, "next": "/api/posts/?page=2",
#  "previous": null, "results": [...]}</code></pre>
<p>Al superar el límite configurado, la API responde <strong>429 Too Many Requests</strong> con la cabecera <code>Retry-After</code>. Los usuarios anónimos tienen un límite más restrictivo que los autenticados.</p></section>

<section class="lesson-block"><h3>ViewSets y Routers</h3><p><code>ModelViewSet</code> genera automáticamente las 6 operaciones CRUD. <code>DefaultRouter</code> registra todas las URLs con una sola línea. El decorador <code>@action</code> añade endpoints personalizados sin romper esa estructura.</p>
<pre><code>from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.response import Response

class PostViewSet(ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    @action(detail=False, methods=["get"])
    def publicados(self, request):   # GET /api/posts/publicados/
        qs = self.get_queryset().filter(publicado=True)
        return Response(PostSerializer(qs, many=True).data)

# urls.py
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register("posts", PostViewSet)
urlpatterns = [path("api/", include(router.urls))]
# Genera: GET/POST  /api/posts/
#         GET/PUT/PATCH/DELETE  /api/posts/{id}/</code></pre></section>

<section class="lesson-block"><h3>AJAX, CSRF y CORS</h3><p>Al consumir la API desde el navegador hay que manejar la protección CSRF de Django y configurar CORS para peticiones desde otros dominios.</p>
<div class="theory-table"><table><thead><tr><th>Concepto</th><th>Descripción</th></tr></thead><tbody>
<tr><td><strong>AJAX</strong></td><td>Peticiones HTTP asíncronas con <code>fetch()</code>; no recargan la página</td></tr>
<tr><td><strong>CSRF</strong></td><td>Django exige un token secreto en peticiones mutantes (POST/PUT/PATCH/DELETE) para prevenir CSRF</td></tr>
<tr><td><strong>CORS</strong></td><td>El navegador bloquea peticiones desde otro origen; <code>django-cors-headers</code> añade las cabeceras <code>Access-Control-Allow-*</code></td></tr>
</tbody></table></div>
<pre><code># AJAX con token CSRF (frontend JS)
fetch("/api/posts/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"),
    },
    body: JSON.stringify(data),
})

# settings.py — CORS (pip install django-cors-headers)
INSTALLED_APPS += ["corsheaders"]
MIDDLEWARE = ["corsheaders.middleware.CorsMiddleware", ...]
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://mifrontend.com",
]
CSRF_TRUSTED_ORIGINS = ["http://localhost:3000"]</code></pre>
<p>No usar <code>CORS_ALLOW_ALL_ORIGINS = True</code> en producción. <code>CorsMiddleware</code> debe ir antes de <code>CommonMiddleware</code> para que el preflight OPTIONS reciba las cabeceras correctas.</p></section>
`;

weeks[12].labHtml = `<div class="week13-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 13 · INFORME</p><h3>API RESTful con Django REST Framework (DRF)</h3><p>Práctica individual de cinco fases para diseñar, implementar y documentar una API RESTful completa. Caso de estudio: API Catálogo de Productos con recursos Categoría y Producto.</p></section>

<section class="lesson-block"><h3>Práctica 1 (individual): API Catálogo de Productos — 5 fases</h3><p>Proyecto Django 6.1.3 con DRF 3.18.3 que implementa los principios REST y herramientas avanzadas: serialización hipervinculada, ViewSets, Routers, FilterSet, paginación personalizada, throttling, CORS y documentación OpenAPI/Swagger generada con drf-spectacular.</p>
<ul>
<li><strong>Fase 1 — Setup y configuración:</strong> proyecto <code>config</code> + app <code>productos</code>. Toda la política de la API centralizada en <code>REST_FRAMEWORK</code>: autenticación (session + basic), permiso global <code>IsAuthenticatedOrReadOnly</code>, paginación, filtros, throttling (<code>AnonRateThrottle</code> 20/min, <code>UserRateThrottle</code> 100/min) y esquema OpenAPI con <code>drf-spectacular</code>. Verificación con <code>python manage.py check</code> sin errores.</li>
<li><strong>Fase 2 — Modelos y serialización avanzada:</strong> modelos <code>Categoria</code> y <code>Producto</code> (ForeignKey, campo <code>estado</code> activo/inactivo, campos de auditoría, índices en <code>estado</code> y <code>creado</code>). Serialización con <code>HyperlinkedModelSerializer</code>, <code>ReadOnlyField</code>, <code>SerializerMethodField</code> (<code>precio_con_igv</code> × 1.18), campo <code>links</code> HATEOAS (self, categoria, colección) y validaciones cruzadas. 15 objetos cargados con fixture JSON.</li>
<li><strong>Fase 3 — ViewSets y Routers:</strong> <code>ModelViewSet</code> con <code>select_related("categoria")</code> para evitar N+1. Acciones <code>@action</code>: <code>GET /api/productos/activos/</code>, <code>POST /api/productos/{id}/desactivar/</code> y <code>GET /api/categorias/{id}/productos/</code>. Enrutamiento automático con <code>DefaultRouter</code> y vista raíz navegable.</li>
<li><strong>Fase 4 — Filtrado, paginación y throttling:</strong> <code>ProductoFilter</code> con <code>precio_min</code>/<code>precio_max</code> (lookups <code>gte</code>/<code>lte</code>) y <code>categoria_nombre</code> (<code>icontains</code>). <code>SearchFilter</code> en nombre, descripción y categoría. Paginación configurable (<code>page_size=5</code>, máx. 20). Throttling verificado: 429 Too Many Requests con cabecera <code>Retry-After</code>.</li>
<li><strong>Fase 5 — CORS, CSRF y documentación:</strong> <code>django-cors-headers</code> con orígenes explícitos; preflight verificado con <code>cURL</code> desde origen permitido y denegado. CSRF con <code>CSRF_TRUSTED_ORIGINS</code>. Swagger UI en <code>/api/docs/</code>, ReDoc en <code>/api/redoc/</code> y esquema <code>schema.yml</code> generado con <code>manage.py spectacular</code>.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana13-api-drf-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab13-api-drf">Consultar el código en GitHub ↗</a></div></section>
</div>`;

weeks[12].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana entendí la diferencia entre construir vistas HTML y construir una API. Con DRF el servidor ya no devuelve HTML sino datos que cualquier cliente puede consumir. El concepto de serialización como puente entre el modelo y el JSON fue el más importante de la semana.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de sistema web backend me mostró el flujo completo: modelo → serializer → viewset → router → endpoint listo para consumir. Ver cómo ViewSet + Router generan seis endpoints en pocas líneas dejó claro por qué DRF es el estándar para APIs con Django.</p>`;
weeks[12].reflectionConfirmed = true;


// Semana 14: Microservicios, Docker y Contenedorización.
weeks[13].theory = `
<section class="lesson-block"><h3>Monolito vs Microservicios</h3><p>Una arquitectura <strong>monolítica</strong> agrupa toda la lógica (UI, autenticación, productos, pedidos, pagos) en un único proyecto y deploy. Los <strong>microservicios</strong> dividen esa lógica en servicios pequeños e independientes, cada uno con su propia responsabilidad, base de datos y ciclo de deploy.</p>
<div class="theory-table"><table><thead><tr><th>Aspecto</th><th>Monolito</th><th>Microservicios</th></tr></thead><tbody>
<tr><td>Deploy</td><td>Un único deploy de todo</td><td>Deploy independiente por servicio</td></tr>
<tr><td>Escalado</td><td>Se escala toda la app</td><td>Se escala solo el servicio que lo necesita</td></tr>
<tr><td>Fallo</td><td>Un bug puede tirar todo</td><td>El fallo queda aislado al servicio afectado</td></tr>
<tr><td>Tecnología</td><td>Un solo stack</td><td>Cada servicio puede usar el stack más adecuado</td></tr>
<tr><td>Complejidad</td><td>Baja al inicio</td><td>Alta: red, consistencia, infraestructura</td></tr>
<tr><td>Latencia</td><td>Llamadas en memoria</td><td>Llamadas HTTP o mensajes entre servicios</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Arquitectura con API Gateway</h3><p>El <strong>API Gateway</strong> actúa como punto de entrada único para todos los clientes. Enruta cada petición al microservicio correcto y centraliza autenticación, logging y rate limiting. Cada servicio tiene su propia base de datos (<em>Database per Service</em> pattern), lo que garantiza autonomía e independencia de deploy.</p>
<div class="theory-table"><table><thead><tr><th>Componente</th><th>Rol</th></tr></thead><tbody>
<tr><td>Cliente (React / Mobile)</td><td>Envía todas las peticiones al gateway</td></tr>
<tr><td>API Gateway</td><td>Autentica, enruta y registra; es el único punto expuesto</td></tr>
<tr><td>Auth Service (:8001)</td><td>Gestiona usuarios, tokens JWT y permisos</td></tr>
<tr><td>Product Service (:8002)</td><td>CRUD de productos con su propia DB</td></tr>
<tr><td>Order Service (:8003)</td><td>Gestiona pedidos; consulta stock al Product Service</td></tr>
<tr><td>Notification Service (:8004)</td><td>Envía correos y notificaciones de forma asíncrona</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Comunicación entre Servicios</h3><p>Los servicios pueden comunicarse de forma <strong>síncrona</strong> (REST/HTTP — espera respuesta inmediata) o <strong>asíncrona</strong> (mensajes via RabbitMQ/Kafka — desacoplado y más resiliente ante fallos).</p>
<pre><code># Síncrona — Order Service llama a Product Service
import requests

def verificar_stock(product_id):
    resp = requests.get(
        f"http://product-service:8002"
        f"/api/products/{product_id}/"
    )
    return resp.json()["stock"] &gt; 0

# Si Product Service cae, Order Service también falla → acoplamiento</code></pre>
<div class="theory-table"><table><thead><tr><th>Tipo</th><th>Protocolo</th><th>Ventaja</th><th>Desventaja</th></tr></thead><tbody>
<tr><td><strong>Síncrona</strong></td><td>REST / HTTP</td><td>Simple, respuesta inmediata</td><td>Acoplamiento; si falla el destino, falla el origen</td></tr>
<tr><td><strong>Asíncrona</strong></td><td>RabbitMQ / Kafka</td><td>Desacoplado, resiliente</td><td>Consistencia eventual, más complejo de depurar</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Contenedores con Docker</h3><p>Docker empaqueta cada microservicio con todas sus dependencias en una <strong>imagen reproducible</strong>. <code>docker compose</code> permite levantar todos los servicios con un solo comando durante el desarrollo.</p>
<pre><code># Dockerfile (multi-stage para imagen más ligera y segura)
FROM python:3.11-slim AS builder
COPY requirements.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

FROM python:3.11-slim AS runtime
RUN groupadd --system app && useradd --system --gid app app
COPY --from=builder /wheels /wheels
RUN pip install --no-cache /wheels/*
COPY --chown=app:app . /app
WORKDIR /app
USER app              # nunca correr como root
EXPOSE 8000
CMD ["gunicorn", "product_service.wsgi:application", "--bind", "0.0.0.0:8000"]

# docker-compose.yml
services:
  db:
    image: postgres:15-alpine
    env_file: .env
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER}"]
  web:
    build: .
    env_file: .env
    ports: ["8000-8001:8000"]
    depends_on:
      db:
        condition: service_healthy</code></pre>
<div class="theory-table"><table><thead><tr><th>Comando</th><th>Función</th></tr></thead><tbody>
<tr><td><code>docker compose up -d --build</code></td><td>Construye imágenes y levanta los servicios en segundo plano</td></tr>
<tr><td><code>docker compose ps</code></td><td>Lista los servicios y su estado (healthy / starting)</td></tr>
<tr><td><code>docker compose exec web python manage.py migrate</code></td><td>Ejecuta un comando dentro del contenedor <em>web</em></td></tr>
<tr><td><code>docker compose up -d --scale web=2</code></td><td>Escala el servicio <em>web</em> a 2 réplicas</td></tr>
<tr><td><code>docker stats --no-stream</code></td><td>Muestra el uso de CPU y memoria de los contenedores</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Orquestación con Kubernetes</h3><p>Kubernetes administra contenedores en producción. Define <strong>Pods</strong> (instancias), <strong>Deployments</strong> (réplicas) y <strong>Services</strong> (acceso a red) mediante archivos YAML declarativos.</p>
<div class="theory-table"><table><thead><tr><th>Recurso</th><th>Rol</th></tr></thead><tbody>
<tr><td><strong>Pod</strong></td><td>Unidad mínima: uno o más contenedores con recursos compartidos</td></tr>
<tr><td><strong>Deployment</strong></td><td>Define cuántas réplicas de un Pod deben estar corriendo</td></tr>
<tr><td><strong>Service</strong></td><td>Expone un Deployment con una IP estable para comunicación interna o externa</td></tr>
<tr><td><strong>HPA</strong></td><td>Horizontal Pod Autoscaler: escala réplicas automáticamente según carga</td></tr>
</tbody></table></div>
<pre><code># deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: auth-service
  template:
    spec:
      containers:
        - name: auth
          image: auth-service:latest
          ports:
            - containerPort: 8000</code></pre></section>

<section class="lesson-block"><h3>Seguridad, Monitoreo y Escalado</h3><p>En producción cada microservicio debe protegerse, publicar métricas y poder escalar horizontalmente según la demanda.</p>
<div class="theory-table"><table><thead><tr><th>Área</th><th>Herramienta / Práctica</th><th>Propósito</th></tr></thead><tbody>
<tr><td rowspan="4"><strong>Seguridad</strong></td><td>JWT Tokens</td><td>Autenticación sin estado entre servicios</td></tr>
<tr><td>API Keys</td><td>Identificar al cliente que consume el servicio</td></tr>
<tr><td>Rate limiting</td><td>Limitar peticiones por IP o usuario</td></tr>
<tr><td>HTTPS / TLS</td><td>Cifrar comunicación entre servicios</td></tr>
<tr><td rowspan="4"><strong>Monitoreo</strong></td><td>Prometheus</td><td>Recolección de métricas (CPU, latencia, errores)</td></tr>
<tr><td>Grafana</td><td>Visualización de métricas en dashboards</td></tr>
<tr><td>ELK Stack</td><td>Logs centralizados (Elasticsearch + Logstash + Kibana)</td></tr>
<tr><td><code>/health</code> endpoint</td><td>Permite que Docker y K8s detecten si el servicio está vivo</td></tr>
<tr><td rowspan="4"><strong>Escalado</strong></td><td>Horizontal</td><td>Más réplicas del mismo servicio</td></tr>
<tr><td>Vertical</td><td>Más CPU/RAM al contenedor</td></tr>
<tr><td>Auto-scaling (HPA)</td><td>K8s escala automáticamente según carga</td></tr>
<tr><td>Load balancer</td><td>Distribuye el tráfico entre réplicas</td></tr>
</tbody></table></div></section>
`;

weeks[13].labHtml = `<div class="week14-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 14 · INFORME</p><h3>Contenedorización de Aplicaciones Django con Docker</h3><p>Práctica individual de cinco pasos para contenerizar una API Django con Docker, Docker Compose, buenas prácticas de seguridad y despliegue local con escalado a dos réplicas.</p></section>

<section class="lesson-block"><h3>Práctica 1 (individual): API Django en Docker + PostgreSQL</h3><p>Proyecto <code>product_service</code> con app <code>api</code> (modelo <code>Product</code>, <code>ProductSerializer</code>, <code>ProductViewSet</code> CRUD en <code>/api/products/</code>) contenedorizado con Dockerfile multi-stage, Docker Compose y PostgreSQL 15-alpine.</p>
<ul>
<li><strong>Paso 1 — Proyecto Django con API REST:</strong> modelo <code>Product</code> (nombre, precio, stock, categoría, fecha). La base de datos se elige por variables de entorno: PostgreSQL si existe <code>POSTGRES_DB</code>, SQLite para prueba local. 5 productos cargados con <code>loaddata</code>. API verificada con <code>runserver</code> antes de dockerizar.</li>
<li><strong>Paso 2 — Dockerfile optimizado:</strong> build multi-stage (<code>builder</code> compila wheels, <code>runtime</code> solo los instala). Imagen base <code>python:3.11-slim</code>. Usuario sin privilegios <code>app</code> creado con <code>groupadd</code>/<code>useradd</code>. <code>HEALTHCHECK</code> con Python + <code>urllib</code> (la imagen slim no incluye <code>curl</code>). <code>CMD</code> levanta <code>gunicorn</code> con 2 workers y <code>--graceful-timeout 30</code>. Archivos estáticos servidos con <strong>WhiteNoise</strong> (solución a errores 404 en <code>/static/</code> con <code>DEBUG=False</code>).</li>
<li><strong>Paso 3 — Docker Compose:</strong> dos servicios en red interna <code>backend</code>: <code>db</code> (<code>postgres:15-alpine</code>, healthcheck con <code>pg_isready</code>, sin puertos expuestos al host, volumen <code>pgdata</code>) y <code>web</code> (construida desde el Dockerfile, <code>DB_HOST=db</code>, puertos <code>8000-8001:8000</code>, <code>depends_on: condition: service_healthy</code>). Credenciales en <code>.env</code> excluido de Git; <code>.env.example</code> como plantilla.</li>
<li><strong>Pasos 4 y 5 — Despliegue y validación:</strong> <code>docker compose up -d --build</code> → migraciones → <code>loaddata</code> → <code>docker compose ps</code> (ambos servicios <em>healthy</em>). Endpoint <code>/health/</code> ejecuta <code>SELECT 1</code>: responde 200 con <code>status: ok</code> y engine postgresql, o 503 si la BD está caída (verificado deteniendo e iniciando el servicio <code>db</code>). Escalado con <code>--scale web=2</code>: web-1 (8000) y web-2 (8001) atienden desde contenedores distintos con la misma BD. <code>docker stats</code>: web-1 ≈ 92 MiB, web-2 ≈ 89 MiB, db ≈ 41 MiB, CPU por debajo del 0,1 %.</li>
</ul>
<div class="actions"><a class="lesson-repo" href="assets/semana14-docker-django-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab14-docker-django">Consultar el código en GitHub ↗</a></div></section>
</div>`;

weeks[13].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana pasé del concepto de API a entender cómo una aplicación real se fragmenta en servicios autónomos. La diferencia más clara entre monolito y microservicios no es técnica sino organizacional: cada servicio puede ser mantenido, desplegado y escalado por un equipo diferente.</p><h3>¿Cómo lo aprendí?</h3><p>Construir el docker-compose.yml con varios servicios conectados fue lo más revelador. Ver que un cambio en el Order Service no requiere reiniciar el Auth Service hizo tangible la ventaja del aislamiento.</p>`;
weeks[13].reflectionConfirmed = true;

// Semana 15: Exposición del Proyecto de Investigación.
weeks[14].theory = `
<section class="lesson-block"><h3>Exposición del Proyecto de Investigación</h3><p>Esta semana estuvo dedicada íntegramente a la presentación del proyecto de investigación del ciclo. No se introdujeron temas técnicos nuevos; el foco estuvo en tres dimensiones complementarias al desarrollo técnico:</p>
<ul>
<li><strong>Comunicación de resultados:</strong> exposición clara y estructurada de los objetivos, metodología, hallazgos y conclusiones del proyecto ante el docente y los compañeros.</li>
<li><strong>Trabajo colaborativo:</strong> integración del aporte individual en el producto grupal, coordinación del equipo y sustentación conjunta de las decisiones técnicas tomadas durante el desarrollo.</li>
<li><strong>Impacto social del proyecto:</strong> reflexión sobre el valor que la solución desarrollada aporta al contexto real para el que fue diseñada, y sobre cómo las competencias adquiridas en el ciclo se materializan en un producto funcional.</li>
</ul>
<p>La semana marca el cierre de la Unidad II (Desarrollo Web Fullstack) y conecta directamente con la evaluación final de la semana 16.</p></section>
`;

weeks[14].labHtml = `<div class="week15-lab">
<section class="lesson-block"><p class="eyebrow">CASO-15 · PRÁCTICA GRUPAL SEMANA 15</p><h3>VetCard Huancayo · Historia clínica veterinaria digital y recordatorio de vacunas</h3>
<p>El proyecto final del ciclo tomó como caso de estudio la <strong>Clínica Veterinaria Suricat's</strong> (Jr. Moquegua 650, Huancayo), una clínica real que coordinaba sus historiales y recordatorios de vacunas solo por teléfono y WhatsApp. La solución construida, <strong>VetCard Huancayo</strong>, digitaliza la historia clínica de cada mascota y automatiza los recordatorios de refuerzos.</p>
<h3>Equipo</h3>
<ul>
<li>Chahuayo Martinez, Juan Carlos — modelos, migraciones, serializadores, vistas y endpoints de la API; pruebas automatizadas.</li>
<li>Vivanco Solano, Jackeline — plantillas y JavaScript del frontend; calendario y cartilla pública; datos de demostración; redacción del caso de estudio.</li>
</ul>
<h3>Arquitectura y tecnología</h3>
<div class="theory-table"><table><thead><tr><th>Capa</th><th>Tecnología</th><th>Función</th></tr></thead><tbody>
<tr><td>Backend</td><td>Django 5.2 LTS + Django REST Framework 3.16</td><td>ORM, administración, API REST (8 ViewSets, 13 endpoints principales)</td></tr>
<tr><td>Base de datos</td><td>SQLite (desarrollo) / PostgreSQL (producción)</td><td>Persistencia de las 9 entidades del modelo</td></tr>
<tr><td>Frontend</td><td>HTML + CSS + JavaScript (Fetch API, sin CDN)</td><td>Panel de alertas, ficha integral, calendario, agenda, cartilla pública</td></tr>
</tbody></table></div>
<h3>Modelo de datos — 9 entidades</h3>
<p>El diseño central gira en torno a <code>AplicacionVacuna</code>: una sola tabla funciona como recordatorio (estado <em>programada</em>) e historial (estado <em>aplicada</em>), y alimenta simultáneamente la ficha, la cartilla, las alertas y el calendario.</p>
<div class="theory-table"><table><thead><tr><th>Entidad</th><th>Descripción</th></tr></thead><tbody>
<tr><td>Propietario</td><td>Nombre, DNI (8 dígitos), celular, dirección.</td></tr>
<tr><td>Mascota</td><td>Especie, raza, peso, alergias; código de cartilla VC-AAAA-NNNN generado automáticamente.</td></tr>
<tr><td>Veterinario</td><td>CMVP, especialidad, usuario Django opcional.</td></tr>
<tr><td>Consulta + Receta</td><td>Signos vitales, diagnóstico, tratamiento y medicamentos en una sola transacción atómica.</td></tr>
<tr><td>Vacuna</td><td>Catálogo por especie con intervalo de refuerzo configurable.</td></tr>
<tr><td>AplicacionVacuna</td><td>Dosis concreta: programada → aplicada (con lote) → genera refuerzo automático.</td></tr>
<tr><td>Desparasitacion</td><td>Tipo, producto y fecha de próxima aplicación.</td></tr>
<tr><td>Cita</td><td>Agenda por veterinario; valida cruces de horario.</td></tr>
</tbody></table></div>
<h3>Funciones principales implementadas</h3>
<ul>
<li><strong>Alertas de refuerzos:</strong> tablero y calendario con colores por estado — vencida (rojo), próxima ≤ 7 días (ámbar), programada (azul).</li>
<li><strong>Refuerzo automático:</strong> al aplicar una dosis se crea la siguiente (<code>fecha_aplicada + intervalo</code>).</li>
<li><strong>Validaciones:</strong> vacuna por especie, temperatura 35–43 °C, DNI de 8 dígitos, sin cruces de agenda.</li>
<li><strong>Cartilla digital pública:</strong> el propietario consulta su historial con código y DNI, sin crear cuenta, sin exponer datos sensibles (Ley N.° 29733).</li>
<li><strong>Exportación CSV, código QR y receta imprimible.</strong></li>
<li><strong>Recordatorio WhatsApp:</strong> enlace pre-llenado desde el tablero de alertas.</li>
<li><strong>23 pruebas automatizadas</strong> (seguridad, mascotas, consultas, vacunas, agenda, cartilla, funciones complementarias).</li>
</ul>
<h3>Presentación del proyecto (6 de diciembre de 2026)</h3>
<p>La exposición grupal siguió el guion de demostración en vivo: registrar una consulta clínica, programar la siguiente vacuna y visualizarla en el calendario de alertas, demostrando el flujo completo del sistema ante el docente.</p>
<div class="actions">
<a class="primary" href="assets/semana15-vetcard-informe.pdf" target="_blank" rel="noopener">Abrir informe final PDF ↗</a>
<a class="lesson-repo" href="assets/semana15-vetcard-presentacion.pdf" target="_blank" rel="noopener">Ver presentación PDF ↗</a>
</div>
</section>
</div>`;

weeks[14].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>El desarrollo del CASO-15 "VetCard Huancayo" nos permitió aplicar de forma práctica lo aprendido durante el curso de Desarrollo de Aplicaciones Web, llevando un problema cotidiano y real —la pérdida de cartillas físicas de vacunación y la falta de seguimiento de refuerzos en clínicas veterinarias— a una solución tecnológica concreta: una historia clínica digital con recordatorios automáticos.</p><h3>¿Cómo lo aprendí?</h3><p>Mi aporte dentro del equipo se centró en la interfaz de usuario: la plantilla base, el panel de alertas, la ficha integral de pacientes, el calendario, la cartilla pública y la carga de datos de demostración. Coordiné la integración de mi parte con el backend desarrollado por mi compañero mediante Git, trabajando con ramas separadas y un historial de commits ordenado que documentara el progreso de cada uno. Esto reforzó no solo mis conocimientos técnicos en Django y consumo de APIs REST, sino también la importancia de un buen control de versiones y de la comunicación constante en un trabajo en equipo.</p><p>En conjunto, el proyecto nos deja claro que una buena solución no depende solo del código, sino también de entender bien el problema del usuario final —en este caso, dueños de mascotas y personal veterinario— y de comunicar ese trabajo de forma clara y concreta.</p>`;
weeks[14].reflectionConfirmed = true;

