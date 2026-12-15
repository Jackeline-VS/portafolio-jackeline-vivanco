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

// Ayudante genérico de figuras para las prácticas de las semanas 9–15.
const figW = (f, n, texto, cls) => `<figure class="practice-evidence${cls ? ' ' + cls : ''}"><a href="assets/${f}.png" target="_blank"><img src="assets/${f}.png" alt="${texto}" loading="lazy"></a><figcaption><b>Figura ${n}.</b> ${texto}</figcaption></figure>`;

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
weeks[8].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Arquitectura de aplicaciones web</h3><p>Una aplicación web se organiza en tres capas: cliente, servidor y datos. Cada capa tiene una responsabilidad clara y se comunican entre sí mediante protocolos estándar.</p><p class="diagram-label">Diagrama · Capas de una aplicación web</p><div class="hook-flow"><span><b>Cliente</b><br>navegador · app móvil</span><i>→</i><span><b>Servidor web</b><br>Apache · Nginx · Tomcat</span><i>→</i><span><b>Aplicación backend</b><br>PHP · JSP · Node</span><i>→</i><span><b>Datos</b><br>MySQL · PostgreSQL</span></div>
<div class="theory-table"><table><thead><tr><th>Capa</th><th>Componentes</th></tr></thead><tbody><tr><td>Cliente</td><td>Navegador · App móvil · Cliente de escritorio</td></tr><tr><td>Servidor (backend)</td><td>Servidor web (Apache, Nginx) · App server (PHP, Node, Tomcat) · Caché (Redis, Memcached)</td></tr><tr><td>Datos</td><td>MySQL / PostgreSQL · MongoDB · Sistema de archivos</td></tr></tbody></table></div></section>
<section class="lesson-block"><h3>Servidores web</h3><p>El servidor web recibe las peticiones HTTP del cliente, las procesa y devuelve una respuesta. Dependiendo del stack, el servidor puede ser solo un proxy o también ejecutar la lógica de la aplicación.</p><p class="diagram-label">Diagrama · Servidores usados en el laboratorio</p><div class="hook-cards two"><div><b>Apache + PHP (XAMPP)</b><span>Puerto 8080. <code>mod_php</code> interpreta cada script en cada petición.</span></div><div><b>Apache Tomcat + JSP</b><span>Puerto 8081. Traduce el JSP a servlet y lo mantiene cargado en la JVM.</span></div></div>
<div class="theory-table"><table><thead><tr><th>Servidor</th><th>Se usa con</th><th>Características</th></tr></thead><tbody><tr><td>Apache HTTP Server</td><td>PHP · WordPress · LAMP stack</td><td>Servidor web open source más usado históricamente. Procesamiento por procesos/hilos. El módulo <code>mod_php</code> integra PHP directamente.</td></tr><tr><td>Nginx</td><td>Node.js · Proxy · Microservicios</td><td>Basado en eventos asíncronos. Alto rendimiento con muchas conexiones simultáneas. Muy usado como proxy inverso.</td></tr><tr><td>Apache Tomcat</td><td>JSP · Servlets · Java EE</td><td>Servidor de aplicaciones Java. Implementa las especificaciones Servlet y JSP. Contenedor para aplicaciones Java EE.</td></tr><tr><td>Node.js (http)</td><td>Express · REST APIs · WebSockets</td><td>No es un servidor tradicional: es un runtime que actúa como servidor. Arquitectura no bloqueante orientada a eventos.</td></tr></tbody></table></div></section>
<section class="lesson-block"><h3>Funcionamiento del server side</h3><p>En el modelo server-side, el servidor genera el HTML completo antes de enviarlo al cliente. El navegador solo recibe y muestra el resultado final.</p><p class="diagram-label">Diagrama · Ciclo solicitud–respuesta HTTP</p><div class="hook-flow"><span>GET /productos</span><i>→</i><span>Servidor web</span><i>→</i><span>Lógica backend</span><i>→</i><span>Consulta SQL</span><i>→</i><span>HTML generado</span></div>
<ol><li>El cliente envía la petición, por ejemplo <code>GET /productos</code>.</li><li>El servidor web recibe la petición.</li><li>La aplicación backend ejecuta la lógica.</li><li>La base de datos responde a la consulta SQL.</li><li>El HTML generado se devuelve al cliente.</li></ol>
<div class="theory-table"><table><thead><tr><th>Ventajas del SSR</th><th>Desventajas del SSR</th></tr></thead><tbody><tr><td>SEO excelente: HTML completo</td><td>Mayor carga en el servidor</td></tr><tr><td>Primer render más rápido</td><td>Página completa en cada request</td></tr><tr><td>Funciona sin JavaScript en el cliente</td><td>Interactividad limitada sin JS</td></tr></tbody></table></div></section>
<section class="lesson-block"><h3>Lenguajes y frameworks backend</h3><p>Cada lenguaje tiene su ecosistema de frameworks que agilizan el desarrollo de APIs, el manejo de rutas, el acceso a bases de datos y la autenticación.</p>
<div class="theory-table"><table><thead><tr><th>Lenguaje</th><th>Frameworks</th><th>Uso habitual</th></tr></thead><tbody><tr><td>PHP</td><td>Laravel · Symfony · CodeIgniter</td><td>Web dinámico, CMS, APIs REST</td></tr><tr><td>Java</td><td>Spring Boot · Jakarta EE</td><td>Sistemas empresariales, microservicios</td></tr><tr><td>Python</td><td>Django · FastAPI · Flask</td><td>APIs, data science, scripting</td></tr><tr><td>Node.js</td><td>Express · Fastify · NestJS</td><td>APIs REST, tiempo real, microservicios</td></tr><tr><td>Ruby</td><td>Ruby on Rails</td><td>Prototipado rápido, startups</td></tr><tr><td>C# / .NET</td><td>ASP.NET Core</td><td>Aplicaciones empresariales Microsoft</td></tr></tbody></table></div></section>
<section class="lesson-block"><h3>Aplicaciones web con PHP</h3><p>PHP es un lenguaje de scripting del lado del servidor que se incrusta directamente en HTML. Es el más usado históricamente para aplicaciones web dinámicas.</p>
<h4>Sintaxis básica</h4><pre><code>&lt;?php
  $nombre = "Jackeline";
  $edad = 21;
  echo "Hola, $nombre";

  // Array
  $items = ["HTML", "CSS", "JS"];

  // Función
  function saludar($n) {
    return "Hola $n";
  }
?&gt;</code></pre>
<h4>PHP en HTML</h4><pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;?php foreach ($items as $item): ?&gt;
  &lt;li&gt;&lt;?= $item ?&gt;&lt;/li&gt;
&lt;?php endforeach; ?&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<div class="theory-table"><table><thead><tr><th>Elemento</th><th>Ejemplos</th></tr></thead><tbody><tr><td>Variables</td><td><code>$nombre</code>, <code>$edad</code></td></tr><tr><td>Superglobales</td><td><code>$_GET</code>, <code>$_POST</code>, <code>$_SESSION</code></td></tr><tr><td>Conexión a base de datos</td><td>PDO · MySQLi</td></tr></tbody></table></div></section>
<section class="lesson-block"><h3>Aplicaciones web con JSP</h3><p>JSP (JavaServer Pages) permite incrustar código Java en HTML. Corre sobre Apache Tomcat y forma parte del ecosistema Java EE para aplicaciones empresariales.</p>
<h4>¿Qué es JSP?</h4><p>Tecnología Java para crear páginas web dinámicas. El archivo <code>.jsp</code> es compilado por Tomcat a un Servlet Java la primera vez que se solicita; luego se ejecuta en el servidor y devuelve HTML.</p>
<h4>Sintaxis JSP</h4><pre><code>&lt;%@ page language="java"
   contentType="text/html" %&gt;
&lt;html&gt;
&lt;body&gt;
&lt;%
  String nombre = "Jackeline";
  int year = 2025;
%&gt;
&lt;h1&gt;Hola, &lt;%= nombre %&gt;&lt;/h1&gt;
&lt;p&gt;Año: &lt;%= year %&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<div class="theory-table"><table><thead><tr><th>Etiqueta</th><th>Tipo</th></tr></thead><tbody><tr><td><code>&lt;% ... %&gt;</code></td><td>Scriptlet: código Java</td></tr><tr><td><code>&lt;%= ... %&gt;</code></td><td>Expresión: imprime un valor</td></tr><tr><td><code>&lt;%@ ... %&gt;</code></td><td>Directiva: configuración</td></tr></tbody></table></div></section>
</div>`;

weeks[8].labHtml = `<div class="week9-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 09 · INFORMES</p><h3>PHP y JSP: despliegue, sesiones y códigos HTTP</h3><p>Dos prácticas sobre tecnología backend: la misma aplicación desplegada en local con PHP (Apache/XAMPP, puerto 8080) y con JSP (Apache Tomcat, puerto 8081), validando datos en el servidor, guardando el estado en la sesión y comprobando los códigos de estado HTTP.</p>
<p class="diagram-label">Diagrama · Entorno de trabajo</p><div class="hook-grid">
<div><code>XAMPP 8.2.12</code><span>Apache + MariaDB + PHP 8.2.12 en localhost:8080</span></div>
<div><code>Tomcat 10.1.61</code><span>Contenedor de servlets en localhost:8081</span></div>
<div><code>JDK 25.0.4 LTS</code><span>Eclipse Temurin: compila y ejecuta los JSP</span></div>
<div><code>Chrome DevTools</code><span>Pestaña Red para códigos y cabeceras</span></div>
<div><code>mklink /J</code><span>Una carpeta del repositorio enlazada a cada servidor</span></div></div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA 1</p><h3>Registro de estudiantes (PHP y JSP)</h3><p>Fecha: 28/10/2026. Se implementó el mismo formulario en ambas tecnologías para comparar su arquitectura y su ciclo de vida.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana09-php-jsp-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab09-php-jsp">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Iniciar los servidores</h3><p>Apache y Tomcat usaban el puerto 8080 por defecto. Se dejó Apache en 8080 y se cambió el conector de Tomcat a 8081 en <code>server.xml</code>. Las carpetas del repositorio se enlazaron con <code>mklink /J</code> para editar en un solo lugar y desplegar en ambos servidores.</p>
${figW('semana09-a-fig01', '1.1', 'Unión de la carpeta php del repositorio con htdocs\\lab09 de XAMPP.')}
${figW('semana09-a-fig02', '1.2', 'Panel de XAMPP: Apache y MySQL en ejecución. El puerto 80 está ocupado por el sistema, por eso Apache usa 8080 (HTTP) y 444 (HTTPS).')}
${figW('semana09-a-fig03', '1.3', 'Conflicto de puertos: el conector HTTP de Tomcat cambia a 8081 en server.xml.')}
${figW('semana09-a-fig04', '1.4', 'JAVA_HOME ubicado con where java y definido con setx; arranque con startup.bat.')}
${figW('semana09-a-fig05', '1.5', 'Log de arranque: manejador http-nio-8081, Apache Tomcat/10.1.61 y Server startup in [7154] milliseconds. Los avisos «restricted method» son propios de JDK 25 y no afectan.')}
${figW('semana09-a-fig06', '1.6', 'Tomcat 10.1.61 respondiendo en localhost:8081.')}
${figW('semana09-a-fig07', '1.6b', 'XAMPP respondiendo en localhost:8080.')}</section>

<section class="lesson-block"><h3>Paso 2: Estructura PHP</h3><p>La aplicación recibe el formulario por POST, valida con <code>filter_input()</code>, escapa la salida con <code>htmlspecialchars()</code> y responde 200, 302 o 405. Archivos: <code>config.php</code> (configuración central y <code>session_start()</code>), <code>index.html</code> (formulario) y <code>procesar.php</code> (lógica).</p>
${figW('semana09-a-fig08', '2.1', 'Estructura de archivos en php/: config.php, index.html y procesar.php.', 'narrow')}
${figW('semana09-a-fig09', '2.2', 'config.php: constante CURSOS_VALIDOS, errores solo en desarrollo, Content-Type UTF-8 y session_start().')}
<p>Ciclo de vida PHP por petición: parse → execute → output. <code>procesar.php</code> (1) rechaza métodos distintos de POST con 405 y <code>Allow: POST</code>; (2) lee los datos con <code>filter_input()</code>; (3) si hay errores redirige con 302; (4) cuenta los envíos en <code>$_SESSION</code>, porque HTTP no guarda estado.</p>
<pre><code>if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('405 - Método no permitido');
}
$correo = filter_input(INPUT_POST, 'correo', FILTER_VALIDATE_EMAIL);
if ($errores) {
    header('Location: index.html?error=1', true, 302);
    exit;
}</code></pre>
${figW('semana09-a-fig10', '2.3', 'procesar.php con validación, redirección 302, método 405 y sesión; commit del Paso 2.')}
${figW('semana09-a-fig11', '2.4', 'Formulario en localhost:8080/lab09/ con action="procesar.php" y method="POST".')}
${figW('semana09-a-fig12', '2.5', 'Envío correcto → 200 OK: se muestran los datos y el contador de sesión en 1.')}
${figW('semana09-a-fig13', '2.6', 'Persistencia de sesión: en el segundo envío el contador sube a 2 gracias a la cookie PHPSESSID.')}
${figW('semana09-a-fig14', '2.7', 'Prueba XSS: el nombre &lt;script&gt;alert(1)&lt;/script&gt; se muestra como texto porque htmlspecialchars() convierte los símbolos; además aparece un 304 en index.html (caché).')}
${figW('semana09-a-fig15', '2.8', 'Método no permitido → 405 al abrir procesar.php por GET.')}
${figW('semana09-a-fig16', '2.9', 'Redirección → 302 a index.html?error=1 al enviar el correo «abc» tras cambiar el input a type="text" desde DevTools.')}
<div class="notice"><b>Dos capas de validación.</b> La validación HTML5 del navegador se salta fácilmente desde DevTools; solo la del servidor es confiable.</div></section>

<section class="lesson-block"><h3>Paso 3: Estructura JSP</h3><p>La versión JSP replica la lógica en Tomcat con la directiva <code>&lt;%@ page %&gt;</code>, <code>request.getParameter()</code>, <code>session.setAttribute()</code> y EL (<code>\${...}</code>). <code>C:\\tomcat\\webapps\\lab09</code> se enlazó con la carpeta jsp y Tomcat la despliega solo (autoDeploy).</p>
<div class="theory-table"><table><thead><tr><th>Elemento JSP</th><th>Uso en procesar.jsp</th></tr></thead><tbody>
<tr><td>Declaración <code>&lt;%! %&gt;</code></td><td>Método <code>esc()</code>, miembro de la clase servlet generada (se crea una sola vez)</td></tr>
<tr><td>Scriptlet <code>&lt;% %&gt;</code></td><td>Código Java que corre en cada petición: valida método (405), parámetros (302) y suma el contador de sesión</td></tr>
<tr><td>EL <code>\${nombre}</code>, <code>\${sessionScope.visitas}</code></td><td>Muestra los datos; EL no escapa HTML, por eso se pasan valores ya escapados con <code>esc()</code></td></tr>
</tbody></table></div>
<pre><code>request.setCharacterEncoding("UTF-8");
if (!"POST".equals(request.getMethod())) {
    response.setHeader("Allow", "POST");
    response.sendError(405, "Método no permitido");
    return;
}
if (!valido) { response.sendRedirect("index.jsp?error=1"); return; }
Integer visitas = (Integer) session.getAttribute("visitas");
session.setAttribute("visitas", visitas == null ? 1 : visitas + 1);</code></pre>
<div class="notice"><b>Ciclo de vida medido.</b> La petición a <code>procesar.jsp</code> hecha justo después de modificarlo tardó 528 ms (traducción JSP → .java, compilación a .class, instanciación y <code>jspInit()</code>), frente a 15–25 ms de las demás, que solo ejecutan <code>_jspService()</code>. Una primera versión guardada incompleta solo mostraba el nombre; al completarla, Tomcat la recompiló solo.</div></section>

<section class="lesson-block"><h3>Paso 4: Despliegue, pruebas y cabeceras HTTP</h3>
<div class="theory-table"><table><thead><tr><th>Código</th><th>Significado</th><th>Cuándo apareció</th></tr></thead><tbody>
<tr><td>200 OK</td><td>Petición atendida</td><td>Envío POST válido a procesar.php y procesar.jsp</td></tr>
<tr><td>302 Found</td><td>Redirección</td><td>Datos inválidos → index.html?error=1</td></tr>
<tr><td>304 Not Modified</td><td>Usar copia en caché</td><td>Recarga de index.html sin cambios</td></tr>
<tr><td>405 Method Not Allowed</td><td>Método no aceptado</td><td>GET directo a procesar.php</td></tr>
</tbody></table></div>
<p>La respuesta 405 confirma <code>Allow: POST</code> (enviada por el código) y <code>Content-Type: text/html; charset=UTF-8</code> (de config.php). <code>session_start()</code> agrega <code>Cache-Control: no-store, no-cache, must-revalidate</code> y <code>Expires</code> de 1981 para que las páginas con sesión no se guarden en caché.</p>
<div class="theory-table"><table><thead><tr><th>Servidor</th><th>Archivo de log</th><th>Contenido</th></tr></thead><tbody>
<tr><td>Apache</td><td><code>apache\\logs\\access.log</code></td><td>Cada petición con método, ruta y código</td></tr>
<tr><td>Apache</td><td><code>apache\\logs\\error.log</code></td><td>Errores y avisos de Apache/PHP</td></tr>
<tr><td>Tomcat</td><td><code>logs\\catalina.AAAA-MM-DD.log</code></td><td>Arranque y despliegue (equivalente a catalina.out)</td></tr>
<tr><td>Tomcat</td><td><code>logs\\localhost_access_log…txt</code></td><td>Peticiones HTTP atendidas</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Paso 5: Comparación de arquitecturas PHP y JSP</h3><p>PHP interpreta cada script en cada petición y descarta todo al terminar; JSP se compila una vez a un servlet que permanece en memoria en la JVM y atiende muchas peticiones con hilos.</p>
<div class="theory-table"><table><thead><tr><th>Aspecto</th><th>PHP (Apache + mod_php)</th><th>JSP (Tomcat 10.1)</th></tr></thead><tbody>
<tr><td>Ciclo de vida</td><td>Por petición: parse → opcodes → execute → output → liberar memoria</td><td>Traducción → .class → instanciación → <code>jspInit()</code> → <code>_jspService()</code> por petición → <code>jspDestroy()</code></td></tr>
<tr><td>Primera petición</td><td>Mismo costo que las demás</td><td>Más lenta: 528 ms medidos frente a 15–25 ms</td></tr>
<tr><td>Memoria</td><td>Shared-nothing: nada sobrevive entre peticiones</td><td>Una instancia del servlet; las variables de <code>&lt;%! %&gt;</code> se comparten entre hilos</td></tr>
<tr><td>Concurrencia</td><td>Procesos/hilos de Apache, cada uno aislado</td><td>Pool de hilos del conector (http-nio-8081)</td></tr>
<tr><td>Estado / sesión</td><td><code>$_SESSION</code>; cookie PHPSESSID; datos en archivos</td><td><code>HttpSession</code>; cookie JSESSIONID; datos en memoria del contenedor</td></tr>
<tr><td>Lectura de datos</td><td><code>$_POST</code> / <code>filter_input()</code></td><td><code>request.getParameter()</code> y EL</td></tr>
<tr><td>Escape de salida</td><td><code>htmlspecialchars()</code></td><td><code>&lt;c:out&gt;</code> / <code>fn:escapeXml</code></td></tr>
<tr><td>Despliegue</td><td>Copiar a <code>htdocs</code>; cambio inmediato</td><td>Carpeta o .war en <code>webapps</code>; recompila al detectar cambios</td></tr>
<tr><td>Configuración</td><td>php.ini, httpd.conf</td><td>server.xml, web.xml</td></tr>
<tr><td>Patrón MVC</td><td>Incipiente: config + vista HTML + procesar.php</td><td>Incipiente: lo ideal es mover la lógica a un Servlet</td></tr>
</tbody></table></div>
<div class="notice"><b>Conclusiones de la práctica 1.</b> Ambos servidores conviven gracias a puertos distintos; HTTP no guarda estado y el contador solo persistió con la sesión; la validación en servidor es obligatoria; el escape de salida neutralizó el XSS; y la diferencia de arquitectura se midió: 528 ms en la primera petición JSP frente a 15–25 ms.</div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA 2</p><h3>Sistema de registro de contacto (PHP y JSP)</h3><p>Recibe nombre y correo, los valida y sanitiza, los guarda en la sesión del usuario y responde con una tabla de registros. PHP: <code>index.html</code>, <code>procesar.php</code>, <code>registros.php</code>, <code>funciones.php</code>, <code>.htaccess</code> y páginas de error; responde 201 al registrar, 400 si los datos no son válidos y 405 si no se usa POST, con cookie de sesión HttpOnly y SameSite. JSP: <code>index.jsp</code>, <code>procesar.jsp</code>, <code>registros.jsp</code> (tabla con JSTL <code>&lt;c:forEach&gt;</code> y <code>&lt;c:out&gt;</code>) y <code>web.xml</code> con las páginas de error.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana09-registro-contacto-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab09-registro-contacto">Consultar el código en GitHub ↗</a></div>
<p class="diagram-label">Diagrama · Flujo HTTP del sistema</p>
${figW('semana09-b-fig07', 7, 'Cliente → DNS → TCP/IP → Request → Servidor → Backend → Response → Renderizado.')}</section>

<section class="lesson-block"><h3>Despliegue y registro de contactos</h3>
${figW('semana09-b-fig01', 1, 'Enlaces de despliegue en htdocs y webapps.')}
${figW('semana09-b-fig02', 2, 'Arranque de Tomcat y despliegue de lab09-jsp.')}
${figW('semana09-b-fig03', 3, 'Formulario PHP.', 'half')}
${figW('semana09-b-fig04', 4, 'Registro guardado y tabla de la sesión (PHP).', 'half')}
${figW('semana09-b-fig05', 5, 'Formulario JSP.', 'half')}
${figW('semana09-b-fig06', 6, 'Registro guardado y tabla de la sesión (JSP).', 'half')}</section>

<section class="lesson-block"><h3>Seguridad, pruebas y logs</h3>
<div class="hook-cards">
<div><b>Escape de salida</b><span><code>htmlspecialchars()</code> en PHP y <code>&lt;c:out&gt;</code> en JSP.</span></div>
<div><b>Solo POST</b><span>Otros métodos reciben 405 con la cabecera <code>Allow</code>.</span></div>
<div><b>Archivos protegidos</b><span><code>funciones.php</code> bloqueado con 403 y <code>WEB-INF</code> inaccesible.</span></div></div>
${figW('semana09-b-fig08', 8, 'Respuesta HTTP con cabeceras: 405, Allow: POST y cookie HttpOnly/SameSite.')}
${figW('semana09-b-fig09', 9, 'Resultado de las 16 pruebas HTTP automatizadas con curl: todas devolvieron el código esperado.')}
${figW('semana09-b-fig10', 10, 'Página de error 404 personalizada (JSP).', 'half')}
${figW('semana09-b-fig11', 11, 'Logs de acceso de Apache (arriba) y Tomcat (abajo).')}
${figW('semana09-b-fig12', 12, 'Estructura de carpetas de php-app y jsp-app.', 'half')}</section>

<section class="lesson-block"><h3>Problemas, IA y conclusión</h3>
<div class="theory-table"><table><thead><tr><th>Problema</th><th>Solución manual</th></tr></thead><tbody>
<tr><td>Apache y Tomcat usaban el puerto 8080</td><td>Conector de Tomcat cambiado a 8081 en <code>server.xml</code></td></tr>
<tr><td><code>move</code> no copiaba Tomcat de D: a C: (acceso denegado)</td><td><code>move</code> no mueve carpetas entre discos; se usó <code>robocopy /E</code></td></tr>
<tr><td><code>localhost:8080/lab09/</code> salía en blanco</td><td>Los archivos existían pero estaban vacíos; se escribió y guardó el código</td></tr>
<tr><td><code>procesar.jsp</code> solo mostraba el nombre</td><td>El archivo se guardó incompleto; al completarlo Tomcat lo recompiló (528 ms)</td></tr>
</tbody></table></div>
<div class="notice"><b>Conclusión.</b> Formularios, sesiones y códigos de estado quedan como base para el desarrollo fullstack y el consumo de APIs de las semanas siguientes. La IA se usó como guía para configurar el entorno y verificar la comparación con documentación oficial; el código se escribió y probó manualmente.</div></section>
</div>`;

weeks[8].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana cambié de perspectiva, pasé del frontend al backend. Entender cómo el servidor recibe una petición, ejecuta lógica, consulta la base de datos y genera HTML me ayudó a cerrar el ciclo completo de una aplicación web. PHP y JSP son tecnologías distintas pero con el mismo objetivo: generar respuestas dinámicas en el servidor.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de despliegue fue clave. Configurar Apache para PHP y Tomcat para JSP me enseñó que el entorno de ejecución importa tanto como el código. Sin el servidor correcto, nada funciona.</p>`;
weeks[8].reflectionConfirmed = true;


// Semana 10: Lenguaje Python.
weeks[9].title = 'Lenguaje Python';
weeks[9].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Introducción a Python</h3><p>Python es un lenguaje de propósito general, interpretado y de tipado dinámico. Su filosofía prioriza la legibilidad del código. La indentación no es opcional: define los bloques de código.</p><p class="diagram-label">Diagrama · Python en una vista</p><div class="hook-cards"><div><b>Interpretado</b><span>Se ejecuta línea a línea, sin compilar antes.</span></div><div><b>Tipado dinámico</b><span>El tipo depende del valor asignado.</span></div><div><b>Indentación</b><span>Los 4 espacios definen cada bloque de código.</span></div></div>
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
    print("Menor de edad")</code></pre></section>
<section class="lesson-block"><h3>Tipos de datos</h3><p>Python tiene tipado dinámico: el tipo se asigna automáticamente según el valor. La función <code>type()</code> permite verificar el tipo de cualquier variable.</p>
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
</tbody></table></div></section>
<section class="lesson-block"><h3>Listas, tuplas y diccionarios</h3><p>Las colecciones son estructuras fundamentales de Python. La diferencia clave: las listas son mutables, las tuplas son inmutables y los diccionarios son pares clave-valor.</p><p class="diagram-label">Diagrama · Colecciones</p><div class="hook-grid"><div><code>list [ ]</code><span>Ordenada y mutable; admite duplicados</span></div><div><code>tuple ( )</code><span>Ordenada e inmutable</span></div><div><code>dict { }</code><span>Pares clave–valor para búsqueda rápida</span></div></div>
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
persona.items()              # pares (clave, valor)</code></pre></section>
<section class="lesson-block"><h3>Condicionales y estructuras de control</h3>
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
    # continue    # salta a la siguiente</code></pre></section>
<section class="lesson-block"><h3>Funciones</h3><p>Las funciones en Python son de primera clase. Soportan parámetros por defecto, argumentos variables (<code>*args</code>, <code>**kwargs</code>) y pueden retornar múltiples valores como tupla.</p>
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
# minimo = 1, maximo = 7</code></pre></section>
<section class="lesson-block"><h3>Programación orientada a objetos</h3>
<h4>Clases, atributos e instancias</h4><p>Una clase es el molde; la instancia es el objeto creado a partir de ese molde. <code>__init__</code> es el constructor y <code>self</code> referencia a la instancia.</p><p class="diagram-label">Diagrama · Pilares de la POO</p><div class="hook-grid"><div><code>Clase</code><span>Molde con atributos y métodos</span></div><div><code>Herencia</code><span>La subclase reutiliza a la clase base (simple o múltiple)</span></div><div><code>Encapsulamiento</code><span>Atributos protegidos con <code>@property</code> y validación</span></div><div><code>Polimorfismo</code><span>Mismo método, comportamiento según la clase</span></div></div>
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
    print(a.hablar())   # cada uno responde a su manera</code></pre></section>
<section class="lesson-block"><h3>Excepciones y módulos</h3><p>Las excepciones manejan errores en tiempo de ejecución con <code>try/except/finally</code>. Los módulos permiten organizar y reutilizar código separándolo en archivos.</p><p class="diagram-label">Diagrama · Flujo de try / except</p><div class="hook-flow"><span><b>try</b><br>código riesgoso</span><i>→</i><span><b>except</b><br>captura el error</span><i>→</i><span><b>else</b><br>si no hubo error</span><i>→</i><span><b>finally</b><br>siempre se ejecuta</span></div>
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
from utils import formatear_fecha</code></pre></section>
</div>`;

weeks[9].labHtml = `<div class="week10-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 10 · INFORMES</p><h3>Python y API REST con Node.js</h3><p>Dos prácticas individuales: un sistema de gestión de productos por línea de comandos en Python (POO, excepciones y módulos) y una API RESTful de productos con Node.js, Express y MySQL.</p>
<p class="diagram-label">Diagrama · Las dos prácticas</p><div class="hook-cards two">
<div><b>Práctica 1 · Python CLI</b><span>Python 3.13 · herencia simple y múltiple · @property · polimorfismo · excepciones propias · unittest · Black · Pylint.</span></div>
<div><b>Práctica 2 · API REST</b><span>Node.js v24 · Express · mysql2/promise (pool) · dotenv · cors · nodemon · MySQL (XAMPP) · REST Client.</span></div></div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA 1</p><h3>Sistema de gestión de productos (CLI en Python)</h3><p>Se refactorizó el código base de la guía para aplicar POO, excepciones personalizadas y organización modular.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana10-sistema-productos-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab10-sistema-productos">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Entorno y repositorio</h3><p>Se instaló Python 3.13 (la guía exige 3.11 o superior), Black 26.10 y Pylint 4.1 con pip, y se creó la estructura del proyecto con un repositorio Git enlazado a GitHub.</p>
${figW('semana10-a-fig01', 1, 'Instalación de Black y Pylint con pip.')}
${figW('semana10-a-fig02', 2, 'Primer commit con la estructura del proyecto y push a GitHub.')}
<pre><code>lab10-sistema-productos/
├── main.py                 # Orquestador CLI
├── models/
│   ├── __init__.py
│   └── producto.py         # Producto, Electronico, Libro, DescuentoMixin
├── utils/
│   ├── exceptions.py       # ProductoError, ValidationError, NotFoundError
│   ├── validators.py       # Validación y sanitización
│   └── formatters.py       # Formato de moneda y títulos
├── tests/test_productos.py # 13 pruebas unitarias
└── requirements.txt        # python&gt;=3.11</code></pre></section>

<section class="lesson-block"><h3>Paso 2: Diseño orientado a objetos</h3>
<p class="diagram-label">Diagrama · Jerarquía de clases</p><div class="hook-flow"><span><b>Producto</b><br>_nombre · _precio_base · _stock</span><i>→</i><span><b>Electronico</b><br>garantía · IGV 18 %</span><i>+</i><span><b>DescuentoMixin</b><br>_descuento_pct</span><i>→</i><span><b>ElectronicoOferta</b></span></div>
<div class="hook-flow"><span><b>Producto</b></span><i>→</i><span><b>Libro</b><br>__autor privado · _es_texto</span><i>+</i><span><b>DescuentoMixin</b></span><i>→</i><span><b>LibroOferta</b></span></div>
<div class="theory-table"><table><thead><tr><th>Clase</th><th>Responsabilidad</th></tr></thead><tbody>
<tr><td><code>Producto</code></td><td>Clase base; valida en los setters; <code>calcular_precio_final()</code> lanza <code>NotImplementedError</code></td></tr>
<tr><td><code>Electronico</code></td><td>Precio + IGV 18 %; −5 % si el stock supera 50</td></tr>
<tr><td><code>Libro</code></td><td>Precio base; −10 % si es libro de texto</td></tr>
<tr><td><code>DescuentoMixin</code></td><td>Aplica un % de oferta (0–50) sobre el precio de la siguiente clase del MRO</td></tr>
<tr><td><code>ElectronicoOferta</code> / <code>LibroOferta</code></td><td>Herencia múltiple: Mixin + clase concreta</td></tr>
</tbody></table></div>
<p><strong>Encapsulamiento.</strong> Atributos protegidos (<code>_attr</code>), autor privado (<code>__autor</code> → <code>_Libro__autor</code>) y acceso con <code>@property</code>; cada setter valida el rango y, si es inválido, lanza <code>ValidationError</code> sin cambiar el estado.</p>
<div class="theory-table"><table><thead><tr><th>Atributo</th><th>Regla</th></tr></thead><tbody>
<tr><td>nombre</td><td>2 a 60 caracteres, espacios normalizados</td></tr>
<tr><td>precio_base</td><td>0.01 a 100 000</td></tr>
<tr><td>stock</td><td>Entero de 0 a 10 000</td></tr>
<tr><td>garantia_meses</td><td>Entero de 0 a 60</td></tr>
<tr><td>autor</td><td>Mínimo 3 letras, sin números (se capitaliza)</td></tr>
<tr><td>descuento_pct</td><td>0 a 50 %</td></tr>
</tbody></table></div>
<p><strong>Polimorfismo y MRO.</strong> <code>calcular_precio_final()</code> se sobrescribe en cada subclase y el menú lo llama sin conocer el tipo. Para <code>ElectronicoOferta</code> el orden es ElectronicoOferta → DescuentoMixin → Electronico → Producto → object (linealización C3): <code>super()</code> en el Mixin apunta a la siguiente clase del MRO, que calcula el precio con IGV y lo devuelve para aplicar la oferta. Los constructores son cooperativos con <code>super().__init__(**kwargs)</code>.</p>
${figW('semana10-a-fig03', 3, 'Prueba de modelos: polimorfismo, MRO, ValidationError y __del__.')}
<div class="notice"><b>Herencia frente a composición.</b> Se eligió herencia porque Electronico y Libro «son» productos y solo difieren en el precio; el descuento es un Mixin para mostrar herencia múltiple. Si un producto pudiera combinar o cambiar promociones en ejecución, la composición sería más flexible.</div></section>

<section class="lesson-block"><h3>Paso 3: Validaciones y excepciones</h3><p>Jerarquía propia: <code>ProductoError</code> hereda de <code>Exception</code>, y de ella <code>ValidationError</code> y <code>NotFoundError</code>. <code>utils/validators.py</code> sanitiza la entrada y lanza <code>ValidationError</code> ante datos inválidos.</p>
<div class="theory-table"><table><thead><tr><th>Bloque en main.py</th><th>Función</th></tr></thead><tbody>
<tr><td><code>try</code></td><td>Ejecuta la opción del menú</td></tr>
<tr><td><code>except ValidationError</code> / <code>NotFoundError</code></td><td>Muestra el aviso y registra en <code>app.log</code></td></tr>
<tr><td><code>except KeyboardInterrupt/EOFError</code></td><td>Cierre limpio con Ctrl+C</td></tr>
<tr><td><code>except Exception</code></td><td>Registra el traceback en <code>app.log</code> (no se silencia)</td></tr>
<tr><td><code>else</code> · <code>finally</code></td><td>Registra la operación exitosa · cuenta cada operación</td></tr>
</tbody></table></div>
${figW('semana10-a-fig04', 4, 'Prueba de los validadores y commit del paquete utils.')}</section>

<section class="lesson-block"><h3>Paso 4: Ejecución del sistema</h3>
${figW('semana10-a-fig05', 5, 'Menú principal del sistema.')}
${figW('semana10-a-fig06', 6, 'Registro de un libro de texto con oferta (LibroOferta).')}
${figW('semana10-a-fig07', 7, 'Registro de un electrónico con oferta (ElectronicoOferta).')}
${figW('semana10-a-fig08', 8, 'Registro de un libro general (Libro).')}
${figW('semana10-a-fig09', 9, 'Listado del inventario con representación uniforme (__str__).')}
${figW('semana10-a-fig10', 10, 'Precio final del libro: 200 × 0.90 × 0.90 = S/ 162.00, con su MRO.')}
${figW('semana10-a-fig11', 11, 'Precio final del electrónico: 2000 × 1.18 × 0.80 = S/ 1,888.00, con su MRO.')}
<div class="notice"><b>Excepción 1 · ValidationError.</b> Se ingresó «n» en la garantía: el sistema captura el error y vuelve al menú.</div>
${figW('semana10-a-fig12', 12, 'Se ingresó «n» en la garantía; el sistema captura ValidationError y vuelve al menú.')}
<div class="notice"><b>Excepción 2 · NotFoundError.</b> Búsqueda del ID 99, inexistente.</div>
${figW('semana10-a-fig13', 13, 'Búsqueda del ID 99 inexistente; el sistema captura NotFoundError.')}
${figW('semana10-a-fig14', 14, 'Salida del sistema y ejecución de __del__ en cada instancia.')}</section>

<section class="lesson-block"><h3>Paso 5: Pruebas y control de calidad</h3><p>13 pruebas con <code>unittest</code>: 6 de ruta feliz (IGV, descuento por stock, libro de texto, Mixin y MRO, polimorfismo y validadores) y 7 de error (precio negativo, garantía fuera de rango, autor con números, formato numérico, categoría inválida, ID inexistente y setter que protege el estado).</p>
${figW('semana10-a-fig15', 15, 'Ejecución de las 13 pruebas unitarias: OK.')}
${figW('semana10-a-fig16', 16, 'Formateo del código con Black según PEP 8.')}
${figW('semana10-a-fig17', 17, 'Pylint con calificación 10.00/10 y pruebas en OK.')}
<div class="notice"><b>Mejoras al código base.</b> Respaldo de <code>typing.override</code> para Python 3.11; parámetro <code>es_texto</code> en Libro; <code>validar_numero</code> captura también TypeError y encadena la excepción; <code>except Exception</code> ya no se silencia; se usa <code>else</code> y <code>finally</code>; <code>__del__</code> solo informa.</div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA 2</p><h3>API RESTful de productos (Node.js, Express y MySQL)</h3><p>Servidor backend con arquitectura MVC (<code>config</code>, <code>controllers</code> y <code>routes</code>) conectado a la base <code>db_lab10</code> mediante un pool de <code>mysql2/promise</code>.</p>
<p class="diagram-label">Diagrama · Flujo de datos</p><div class="hook-flow"><span>REST Client<br>petición HTTP</span><i>→</i><span>Rutas<br>productosRoutes</span><i>→</i><span>Controlador<br>productosController</span><i>→</i><span>Pool mysql2<br>execute( ? )</span><i>→</i><span>MySQL<br>db_lab10</span></div>
<div class="actions"><a class="lesson-repo" href="assets/semana10-api-productos-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab10-api-productos">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Setup del proyecto y estructura MVC</h3><p>Se inicializó con <code>npm init</code>, se instalaron express, mysql2, cors y dotenv (nodemon como dependencia de desarrollo) y se crearon <code>src/config</code>, <code>src/controllers</code> y <code>src/routes</code>. Las credenciales están en <code>.env</code>, excluido junto con <code>node_modules</code> mediante <code>.gitignore</code>.</p>
<pre><code>npm init -y
npm install express mysql2 cors dotenv
npm install -D nodemon</code></pre>
${figW('semana10-b-fig01', 1, 'Inicialización con npm init e instalación de dependencias.')}
${figW('semana10-b-fig02', 2, 'git status: .env y node_modules quedan excluidos por .gitignore.')}
${figW('semana10-b-fig03', 3, 'Estructura del proyecto en VS Code y push al repositorio.')}</section>

<section class="lesson-block"><h3>Paso 2: Base de datos y pool de conexiones</h3><p>Con MySQL iniciado en XAMPP se ejecutó en phpMyAdmin <code>database/db_lab10.sql</code>, que crea la base, la tabla <code>productos</code> (con <code>CHECK</code> en precio y stock y la columna <code>activo</code> para eliminación lógica) y 3 registros de prueba.</p>
<pre><code>const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});</code></pre>
<p>El pool mantiene hasta 10 conexiones abiertas y las reutiliza. Al iniciar, el servidor verifica la conexión con <code>ping()</code> y solo entonces empieza a escuchar.</p>
${figW('semana10-b-fig04', 4, 'Ejecución del script: base, tabla y 3 registros insertados.')}
${figW('semana10-b-fig05', 5, 'Servidor activo: el endpoint /api/health responde en JSON.', 'half')}</section>

<section class="lesson-block"><h3>Pasos 3 y 4: Endpoints RESTful y manejo de errores</h3>
<div class="theory-table"><table><thead><tr><th>Método</th><th>Ruta</th><th>Propósito</th><th>Éxito</th><th>Errores</th></tr></thead><tbody>
<tr><td>GET</td><td><code>/api/productos</code></td><td>Listar productos activos</td><td>200</td><td>500</td></tr>
<tr><td>GET</td><td><code>/api/productos/:id</code></td><td>Obtener un producto</td><td>200</td><td>400, 404, 500</td></tr>
<tr><td>POST</td><td><code>/api/productos</code></td><td>Crear producto</td><td>201</td><td>400, 500</td></tr>
<tr><td>PUT</td><td><code>/api/productos/:id</code></td><td>Actualizar</td><td>200</td><td>400, 404, 500</td></tr>
<tr><td>DELETE</td><td><code>/api/productos/:id</code></td><td>Eliminación lógica (<code>?tipo=fisica</code> borra la fila)</td><td>200</td><td>400, 404, 500</td></tr>
</tbody></table></div>
<div class="notice"><b>Prevención de inyección SQL.</b> Todas las consultas usan <code>pool.execute()</code> con placeholders <code>?</code>: los valores viajan separados de la sentencia, así un id como «1 OR 1=1» es un dato y no código. Con <code>query()</code> y concatenación el ataque sería posible.</div>
<p>Cada controlador usa <code>try/catch</code> y responde con <code>res.status(codigo).json({ error })</code>. Los errores 500 se registran en la consola, pero al cliente solo llega un mensaje genérico, sin stack trace; un middleware global devuelve 400 si el body no es JSON válido y 404 para rutas inexistentes.</p>
<pre><code>async function obtenerProducto(req, res) {
  try {
    const { id } = req.params;
    if (!idValido(id)) {
      return res.status(400).json({ error: 'El id debe ser un número entero positivo' });
    }
    const [filas] = await pool.execute(
      'SELECT ... FROM productos WHERE id = ? AND activo = 1', [id]);
    if (filas.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(filas[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
}</code></pre></section>

<section class="lesson-block"><h3>Paso 5: Pruebas con REST Client</h3><p><code>pruebas.http</code> reúne 8 peticiones documentadas que cubren los cuatro verbos y los casos de error. En todas el encabezado es <code>Content-Type: application/json; charset=utf-8</code>.</p>
<div class="theory-table"><table><thead><tr><th>#</th><th>Petición</th><th>Esperado</th><th>Obtenido</th></tr></thead><tbody>
<tr><td>1</td><td>GET /api/productos</td><td>200</td><td>200 OK</td></tr>
<tr><td>2</td><td>GET /api/productos/1</td><td>200</td><td>200 OK</td></tr>
<tr><td>3</td><td>POST /api/productos</td><td>201</td><td>201 Created</td></tr>
<tr><td>4</td><td>PUT /api/productos/4</td><td>200</td><td>200 OK</td></tr>
<tr><td>5</td><td>DELETE /api/productos/4</td><td>200</td><td>200 OK</td></tr>
<tr><td>6</td><td>GET /api/productos/999</td><td>404</td><td>404 Not Found</td></tr>
<tr><td>7</td><td>POST con datos inválidos</td><td>400</td><td>400 Bad Request</td></tr>
<tr><td>8</td><td>GET con MySQL detenido</td><td>500</td><td>500 Internal Server Error</td></tr>
</tbody></table></div>
${figW('semana10-b-fig06', 6, 'GET /api/productos → 200 OK con Content-Type application/json.', 'half')}
${figW('semana10-b-fig07', 7, 'GET /api/productos/1 → 200 OK.', 'half')}
${figW('semana10-b-fig08', 8, 'POST /api/productos → 201 Created (id 4).', 'half')}
${figW('semana10-b-fig09', 9, 'PUT /api/productos/4 → 200 OK, producto actualizado.', 'half')}
${figW('semana10-b-fig10', 10, 'DELETE /api/productos/4 → 200 OK, eliminación lógica.', 'half')}
${figW('semana10-b-fig11', 11, 'GET /api/productos/999 → 404 Not Found.', 'half')}
${figW('semana10-b-fig12', 12, 'POST con datos inválidos → 400 Bad Request.', 'half')}
${figW('semana10-b-fig13', 13, 'GET con MySQL detenido → 500 Internal Server Error, sin stack trace.', 'half')}
<div class="notice"><b>Conclusión.</b> La práctica 1 mostró cómo herencia, encapsulamiento y polimorfismo mantienen objetos válidos, y cómo Black, Pylint (10/10) y las pruebas aseguran calidad. La práctica 2 cerró el flujo cliente → API → base de datos con prepared statements y respuestas de error controladas. La IA se usó solo para estructura base y consultas de configuración, marcadas con comentarios <code>// IA:</code>.</div></section>
</div>`;

weeks[9].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Python me resultó más accesible que JavaScript por su sintaxis limpia. La indentación obligatoria que al principio parecía una restricción terminó siendo una ventaja: el código queda visualmente organizado sin esfuerzo extra. La POO en Python se siente más directa que en otros lenguajes gracias a la claridad de self y los métodos especiales.</p><h3>¿Cómo lo aprendí?</h3><p>Practicando los conceptos uno por uno: primero tipos y colecciones, luego funciones y finalmente clases. Ver cómo el polimorfismo permite tratar objetos distintos de forma uniforme fue el momento en que la orientación a objetos terminó de tener sentido para mí.</p>`;
weeks[9].reflectionConfirmed = true;


// Semana 11: Django — MTV, URLs, Vistas, Plantillas y Modelos.
weeks[10].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Introducción a Django: el patrón MTV</h3><p>Django es un framework web de Python «con baterías incluidas». Sigue el patrón MTV (Model-Template-View), una variante del MVC clásico: el URL dispatcher actúa como controlador y dirige cada petición a la vista correcta.</p>
<p class="diagram-label">Diagrama · MTV frente a MVC</p><div class="hook-grid"><div><code>Model</code><span>models.py · ORM: define y consulta la base de datos (MVC: Modelo)</span></div><div><code>Template</code><span>templates/*.html · presentación con etiquetas y filtros (MVC: Vista)</span></div><div><code>View</code><span>views.py · lógica de petición y respuesta (MVC: Controlador)</span></div><div><code>URLs</code><span>urls.py · URL dispatcher: asocia rutas con vistas</span></div></div>
<p class="diagram-label">Diagrama · Recorrido de una petición</p><div class="hook-flow"><span>Request</span><i>→</i><span>urls.py</span><i>→</i><span>View</span><i>→</i><span>Model (ORM)</span><i>→</i><span>Template</span><i>→</i><span>Response</span></div>
<div class="notice"><b>Idea clave.</b> En Django la <em>View</em> equivale al controlador de MVC; lo que en MVC se llama «vista» (la presentación) es el <em>Template</em>.</div></section>

<section class="lesson-block"><h3>Instalación y estructura del proyecto (CLI)</h3><p>Django organiza el código en un proyecto principal y múltiples aplicaciones independientes. Cada app tiene sus propios modelos, vistas, URLs y plantillas. <code>manage.py</code> es el orquestador de todos los comandos.</p>
<p class="diagram-label">Diagrama · Comandos del CLI</p><div class="hook-grid"><div><code>pip install django</code><span>Instala Django en el entorno virtual</span></div><div><code>django-admin startproject</code><span>Crea el proyecto principal</span></div><div><code>manage.py startapp blog</code><span>Crea una aplicación dentro del proyecto</span></div><div><code>manage.py runserver</code><span>Inicia el servidor de desarrollo</span></div><div><code>manage.py makemigrations</code><span>Genera los archivos de migración</span></div><div><code>manage.py migrate</code><span>Aplica las migraciones a la base de datos</span></div></div>
<p class="diagram-label">Diagrama · Estructura de carpetas</p><pre><code>miproyecto/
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
    └── templates/      ← Plantillas HTML</code></pre>
<div class="notice"><b>Registrar la app.</b> Una app recién creada no se usa hasta añadirla a <code>INSTALLED_APPS</code> en settings.py.</div></section>

<section class="lesson-block"><h3>URLs y vistas: FBV y CBV</h3><p>Las URLs se definen en <code>urls.py</code> y apuntan a vistas. Cada ruta recibe un <code>name</code> para referenciarla con <code>{% url %}</code> sin escribir rutas literales; <code>include()</code> delega las rutas de una app.</p>
<p class="diagram-label">Diagrama · FBV frente a CBV</p><div class="hook-cards two">
<div><b>FBV · vista basada en función</b><span>Páginas simples, lógica directa, control total del flujo.</span><pre><code>def inicio(request):
    posts = Post.objects.all()
    return render(request, "blog/inicio.html",
                  {"posts": posts})</code></pre></div>
<div><b>CBV · vista basada en clase</b><span>Listados, formularios y CRUD: reduce código repetitivo.</span><pre><code>class PostListView(ListView):
    model = Post
    template_name = "blog/lista.html"
    context_object_name = "posts"</code></pre></div></div>
<pre><code># urls.py
from django.urls import path, include
from . import views

urlpatterns = [
    path("", views.inicio, name="inicio"),
    path("blog/", include("blog.urls")),
    path("post/&lt;int:pk&gt;/", views.detalle, name="detalle"),
]

# Personalizar una CBV
def get_queryset(self):
    return Post.objects.filter(publicado=True)

def get_context_data(self, **kwargs):
    context = super().get_context_data(**kwargs)
    context["categorias"] = Categoria.objects.all()
    return context</code></pre>
<div class="notice"><b>Cuándo usar cada una.</b> FBV para lo directo; CBV cuando el patrón se repite (listar, detallar, crear) y basta con sobrescribir <code>get_queryset()</code> o <code>get_context_data()</code>.</div></section>

<section class="lesson-block"><h3>Plantillas: bloques, herencia, etiquetas y filtros</h3><p>El motor de plantillas genera HTML dinámico con herencia de bloques, etiquetas de control y filtros para dar formato a los datos.</p>
<p class="diagram-label">Diagrama · Herencia de plantillas</p><div class="hook-cards two">
<div><b>base.html · plantilla madre</b><pre><code>&lt;title&gt;{% block title %}Sitio{% endblock %}&lt;/title&gt;
&lt;main&gt;
  {% block content %}{% endblock %}
&lt;/main&gt;</code></pre></div>
<div><b>blog.html · plantilla hija</b><pre><code>{% extends "base.html" %}
{% block title %}Blog{% endblock %}
{% block content %}
  ...
{% endblock %}</code></pre></div></div>
<pre><code>{% for post in posts %}
  &lt;h2&gt;{{ post.titulo }}&lt;/h2&gt;
  &lt;p&gt;{{ post.contenido|truncatewords:20 }}&lt;/p&gt;
  {% if post.publicado %}&lt;span&gt;Publicado&lt;/span&gt;{% endif %}
{% empty %}
  &lt;p&gt;No hay entradas.&lt;/p&gt;
{% endfor %}</code></pre>
<p class="diagram-label">Diagrama · Etiquetas y filtros</p><div class="hook-grid"><div><code>{% extends %} / {% block %}</code><span>Las hijas rellenan los bloques de la madre</span></div><div><code>{% url 'nombre' %}</code><span>Genera la URL de una ruta por su name</span></div><div><code>{% for %} / {% empty %}</code><span>Recorre una colección; empty si está vacía</span></div><div><code>{% if %} / {% elif %}</code><span>Condicionales para mostrar contenido</span></div><div><code>|upper · |truncatewords:20</code><span>Mayúsculas · acorta a 20 palabras</span></div><div><code>|date:"d/m/Y" · |floatformat:2</code><span>Formatea fecha · redondea a 2 decimales</span></div></div></section>

<section class="lesson-block"><h3>Modelos y API de base de datos (ORM)</h3><p>Los modelos definen la estructura de la base de datos como clases Python. Django genera el SQL y expone una API de consultas (QuerySet) sin escribir SQL directamente.</p>
<pre><code>class Post(models.Model):
    titulo    = models.CharField(max_length=200)
    contenido = models.TextField()
    fecha     = models.DateTimeField(auto_now_add=True)
    publicado = models.BooleanField(default=False)
    autor     = models.ForeignKey("auth.User", on_delete=models.CASCADE)

    class Meta:
        ordering = ["-fecha"]

    def __str__(self):
        return self.titulo</code></pre>
<p class="diagram-label">Diagrama · Tipos de campo</p><div class="hook-grid"><div><code>CharField(max_length=N)</code><span>Texto corto con límite</span></div><div><code>TextField()</code><span>Texto largo sin límite</span></div><div><code>DecimalField(...)</code><span>Decimal de precisión fija</span></div><div><code>DateTimeField(auto_now_add=True)</code><span>Fecha y hora asignadas al crear</span></div><div><code>BooleanField(default=False)</code><span>Verdadero / Falso</span></div><div><code>ForeignKey(Modelo, on_delete=...)</code><span>Relación muchos a uno</span></div></div>
<p class="diagram-label">Diagrama · Consultas con el ORM</p><pre><code>Post.objects.all()                           # todos los registros
Post.objects.filter(publicado=True)          # filtrar
Post.objects.get(pk=1)                       # uno exacto
Post.objects.order_by("-fecha")              # ordenar descendente
Post.objects.filter(titulo__icontains="py")  # búsqueda parcial
Post.objects.count()                         # contar

p = Post.objects.create(titulo="Nuevo", contenido="...")
p.titulo = "Actualizado"; p.save()
p.delete()</code></pre>
<div class="notice"><b>Lazy evaluation.</b> Los QuerySets son perezosos: la consulta solo se ejecuta cuando se evalúan (al recorrer con <code>for</code>, al usar <code>len()</code> o al mostrarse en la plantilla). Los filtros encadenados producen una sola consulta SQL.</div></section>
</div>`;

weeks[10].labHtml = `<div class="week11-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 11 · INFORME INDIVIDUAL</p><h3>TechStore — Catálogo de productos con Django MTV</h3><p>Aplicación Django 5.2 que muestra un catálogo de productos electrónicos guardados en SQLite y permite filtrarlos por categoría. Aplica el patrón MTV y valida el ciclo solicitud-respuesta. Herramientas: Python 3.13, Django 5.2.19, SQLite, Bootstrap 5.3 (CDN), Visual Studio Code, Git y GitHub. Cada paso quedó registrado como commit (7 en total).</p>
<div class="theory-table"><table><thead><tr><th>Capa</th><th>Archivo</th><th>Responsabilidad en TechStore</th></tr></thead><tbody>
<tr><td><strong>Model</strong></td><td><code>catalogo/models.py</code></td><td>Define la tabla Producto y se consulta con el ORM</td></tr>
<tr><td><strong>Template</strong></td><td><code>catalogo/templates/catalogo/*.html</code></td><td>Presenta los datos con herencia, bloques, tags y filtros</td></tr>
<tr><td><strong>View</strong></td><td><code>catalogo/views.py</code></td><td>Recibe la solicitud, consulta el modelo y envía el contexto</td></tr>
<tr><td><strong>URLs</strong></td><td><code>tienda/urls.py</code> y <code>catalogo/urls.py</code></td><td>Asocian cada ruta con su vista</td></tr>
</tbody></table></div>
<div class="actions"><a class="lesson-repo" href="assets/semana11-django-mtv-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab11-django-catalogo">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Entorno virtual, Django, proyecto y app</h3><p>Antes de escribir código se creó la carpeta, se inicializó Git con la rama main y se conectó al repositorio remoto; el <code>.gitignore</code> excluye venv, <code>__pycache__</code>, <code>db.sqlite3</code> y <code>.env</code>. Luego se creó un entorno virtual, se instaló Django 5.2 y se generaron el proyecto <code>tienda</code> y la app <code>catalogo</code>, registrada en <code>INSTALLED_APPS</code>.</p>
<pre><code>python -m venv venv
venv\Scripts\activate
pip install "django&gt;=5.2,&lt;6"
django-admin startproject tienda .
python manage.py startapp catalogo</code></pre>
<p><code>python manage.py check</code> no reportó incidencias y <code>runserver</code> levantó el servidor de desarrollo.</p>
${figW('semana11-a-fig03', 3, 'Verificación del proyecto y servidor de desarrollo con Django 5.2.19.')}
${figW('semana11-a-fig04', 4, 'Página de bienvenida de Django en http://127.0.0.1:8000.')}
${figW('semana11-a-fig05', 5, 'Estructura de carpetas: proyecto tienda, app catalogo y entorno virtual.', 'narrow')}</section>

<section class="lesson-block"><h3>Paso 2: Configuración de rutas</h3><p>La app tiene su propio <code>urls.py</code> y el proyecto lo incorpora con <code>include()</code>, de modo que la app queda desacoplada. Cada ruta tiene <code>name</code> y la app define <code>app_name = 'catalogo'</code>, lo que permite generar las URLs con <code>{% url 'catalogo:home' %}</code>.</p>
<pre><code># tienda/urls.py
urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('catalogo.urls')),
]

# catalogo/urls.py
app_name = 'catalogo'
urlpatterns = [
    path('', views.home, name='home'),
    path('productos/', views.ProductoListView.as_view(), name='lista'),
]</code></pre>
<p>Para validar el enrutamiento, primero cada ruta devolvió un <code>HttpResponse</code> simple.</p>
<div class="evidence-gallery">${figW('semana11-a-fig06', 6, 'Ruta raíz (/) resuelta por la vista home.')}${figW('semana11-a-fig07', 7, 'Ruta /productos/ resuelta correctamente.')}</div></section>

<section class="lesson-block"><h3>Paso 3: Vistas FBV y CBV</h3><p>Se implementaron dos vistas que siguen el ciclo solicitud-respuesta: reciben el request, consultan el modelo y devuelven la plantilla con <code>render()</code>.</p>
<div class="theory-table"><table><thead><tr><th>Vista</th><th>Tipo</th><th>Ruta</th><th>Qué hace</th></tr></thead><tbody>
<tr><td><code>home</code></td><td>FBV</td><td><code>/</code></td><td>Cuenta los productos registrados y los agotados</td></tr>
<tr><td><code>ProductoListView</code></td><td>CBV (ListView)</td><td><code>/productos/</code></td><td>Lista los productos y filtra por categoría</td></tr>
</tbody></table></div>
<pre><code>def home(request):
    contexto = {
        'total': Producto.objects.count(),
        'agotados': Producto.objects.filter(stock=0).count(),
    }
    return render(request, 'catalogo/home.html', contexto)

class ProductoListView(ListView):
    model = Producto
    template_name = 'catalogo/catalogo.html'
    context_object_name = 'productos'

    def get_queryset(self):
        qs = super().get_queryset()
        categoria = self.request.GET.get('categoria')
        if categoria:
            qs = qs.filter(categoria=categoria)
        return qs</code></pre>
${figW('semana11-a-fig08', 8, 'Página de inicio generada por la FBV home, con el total de productos y los agotados.')}</section>

<section class="lesson-block"><h3>Paso 4: Plantillas con herencia, bloques, tags y filtros</h3><p><code>base.html</code> es la plantilla padre: define la barra de navegación con Bootstrap, el contenido y el pie de página, y los bloques que completan las hijas (<code>home.html</code> y <code>catalogo.html</code>). Todas las URLs se generan con <code>{% url %}</code>.</p>
<ul><li>El filtro <code>title</code> convierte «laptop hp pavilion» en «Laptop Hp Pavilion».</li><li>El filtro <code>date</code> muestra la fecha con formato 11/11/2026 19:00.</li><li><code>{% if %}</code> muestra una etiqueta verde con el stock o una roja de «Agotado».</li><li><code>{% empty %}</code> avisa cuando no hay productos en la categoría.</li></ul>
${figW('semana11-a-fig09', 9, 'Catálogo renderizado por la ListView con herencia de base.html, tags y filtros.')}
${figW('semana11-a-fig10', 10, 'Filtro por categoría (?categoria=laptops) aplicado con filter() en get_queryset().')}</section>

<section class="lesson-block"><h3>Paso 5: Modelo Producto, migraciones y consultas ORM</h3><p>El modelo <code>Producto</code> define <code>nombre</code>, <code>categoria</code> (choices), <code>precio</code>, <code>stock</code> y <code>fecha_registro</code>, con <code>__str__</code> y orden por nombre. Tras <code>manage.py check</code>, <code>makemigrations</code> generó <code>0001_initial.py</code> y <code>migrate</code> creó las tablas en SQLite.</p>
${figW('semana11-a-fig11', 11, 'Verificación, generación y aplicación de migraciones.')}
<p>Desde <code>manage.py shell</code> se registraron 6 productos y se probaron consultas con el ORM (QuerySets perezosos).</p>
<div class="theory-table"><table><thead><tr><th>Consulta</th><th>Resultado</th></tr></thead><tbody>
<tr><td><code>Producto.objects.all()</code></td><td>Los 6 productos, ordenados por nombre</td></tr>
<tr><td><code>Producto.objects.filter(categoria="laptops")</code></td><td>2 laptops</td></tr>
<tr><td><code>Producto.objects.filter(precio__lt=1000)</code></td><td>2 productos de menos de S/ 1000</td></tr>
<tr><td><code>Producto.objects.filter(stock=0)</code></td><td>2 productos agotados</td></tr>
</tbody></table></div>
${figW('semana11-a-fig12', 12, 'Registro de productos y consultas all() y filter() en la shell de Django.')}
<div class="notice"><b>Conclusión.</b> El patrón MTV separa datos, presentación y lógica; las rutas con <code>include()</code>, <code>app_name</code> y <code>name</code> desacoplan la app; la CBV <code>ListView</code> reduce código en listados y la herencia de plantillas evita repetir estructura. La estructura queda lista para formularios, admin y sesiones de la Semana 12.</div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 11 · INFORME GRUPAL</p><h3>TechZone — Catálogo de productos tecnológicos</h3><p>Aplicación Django 6.1 con arquitectura MTV completa: proyecto <code>config</code>, app <code>catalogo</code>, plantillas globales en <code>templates/</code> y estilos propios con CSS Grid responsive. La guía propone equipos de dos con cuatro roles (Arquitecto Django, Desarrollador de Vistas, Ingeniero de Plantillas, QA &amp; ORM Validator); como la práctica se desarrolló de forma individual, asumí los cuatro roles. Herramientas: Python 3.13.17, Django 6.1.3, SQLite, VS Code, Git y GitHub.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana11-catalogo-mtv-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab11-catalogo-mtv">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Proyecto, configuración y flujo MTV</h3><p>Se creó el entorno virtual, se inicializó Git y se generaron el proyecto <code>config</code> (con el punto final, para que <code>manage.py</code> quede en la raíz) y la app <code>catalogo</code>. En <code>settings.py</code> se registraron la app y <code>django.contrib.humanize</code>, se indicó <code>templates/</code> como directorio global y se configuró <code>es-pe</code> y <code>America/Lima</code>.</p>
<pre><code>django-admin startproject config .
python manage.py startapp catalogo
mkdir templates

LANGUAGE_CODE = 'es-pe'
TIME_ZONE = 'America/Lima'
'DIRS': [BASE_DIR / 'templates'],</code></pre>
<p class="diagram-label">Diagrama · Recorrido de una petición en TechZone</p><div class="hook-flow"><span>Request</span><i>→</i><span>config/urls.py</span><i>→</i><span>catalogo/urls.py</span><i>→</i><span>View</span><i>→</i><span>Model · SQLite</span><i>→</i><span>Template</span><i>→</i><span>Response</span></div>
${figW('semana11-b-fig01', 1, 'Estructura de carpetas del proyecto (config/, catalogo/, templates/, docs/).', 'narrow')}</section>

<section class="lesson-block"><h3>Paso 2: Modelo Producto, ORM y datos de prueba</h3><p>El modelo <code>Producto</code> tiene cinco campos (nombre, precio, categoría, stock y fecha de creación), orden por defecto <code>-creado_en</code> y un <code>__str__</code> legible; además se registró en el admin. Como <code>db.sqlite3</code> no se versiona, los datos se cargaron desde una fixture JSON con ocho productos (dos con stock 0 para probar «Agotado»).</p>
<pre><code>python manage.py makemigrations     # Create model Producto
python manage.py migrate
python manage.py loaddata productos # Installed 8 object(s)

qs = Producto.objects.filter(stock=0)   # no consulta la BD
print(qs.query)                          # muestra el SQL
len(qs)                                  # aquí se ejecuta -> 2</code></pre>
${figW('semana11-b-fig02', 2, 'Pruebas del ORM en el shell: count(), filter(), order_by() y la consulta SQL generada (lazy evaluation).')}</section>

<section class="lesson-block"><h3>Paso 3: Vistas (FBV y CBV) y QuerySets</h3><p><code>home</code> (FBV) arma el contexto con total, disponibles y agotados. <code>ProductoListView</code> (CBV) encadena tres QuerySets en <code>get_queryset()</code> y agrega en <code>get_context_data()</code> las categorías y los agotados.</p>
<div class="theory-table"><table><thead><tr><th>QuerySet</th><th>Resultado</th></tr></thead><tbody>
<tr><td><code>filter(stock__gt=0).order_by("precio")</code></td><td>Productos con stock, de menor a mayor precio (6 de 8)</td></tr>
<tr><td><code>filter(categoria__iexact=categoria)</code></td><td>Filtra por <code>?categoria=</code></td></tr>
<tr><td><code>filter(nombre__icontains=q)</code></td><td>Búsqueda por nombre con <code>?q=</code></td></tr>
<tr><td><code>count()</code> y <code>filter(stock=0).count()</code></td><td>Contadores de la bienvenida (8 y 2)</td></tr>
</tbody></table></div>
<div class="notice"><b>Lazy evaluation.</b> Los tres <code>filter()</code> encadenados producen una sola consulta SQL, que se ejecuta cuando la plantilla recorre <code>productos</code>. El <code>order_by("precio")</code> reemplaza el orden por defecto del modelo.</div></section>

<section class="lesson-block"><h3>Paso 4: Plantillas con herencia, tags y filtros</h3><p><code>base.html</code> define header con navegación, bloque <code>content</code> y footer; <code>home.html</code> y <code>catalogo.html</code> heredan con <code>{% extends "base.html" %}</code>. El catálogo usa <code>{% for %}</code>/<code>{% empty %}</code>, <code>{% if %}/{% elif %}/{% else %}</code> para la etiqueta de stock (Agotado, ¡Últimas unidades! ≤ 5, Stock: N) y los filtros <code>title</code>, <code>upper</code>, <code>floatformat:2</code> y <code>naturaltime</code>.</p></section>

<section class="lesson-block"><h3>Paso 5: Validación y resultados</h3><p>Se verificó con <code>manage.py check</code> (sin problemas) y <code>runserver</code>, y se probaron las rutas:</p>
<div class="theory-table"><table><thead><tr><th>Prueba</th><th>Resultado</th></tr></thead><tbody>
<tr><td><code>GET /</code></td><td>200 — bienvenida con contadores 8 / 6 / 2</td></tr>
<tr><td><code>GET /catalogo/</code></td><td>200 — 6 productos ordenados por precio y sección de agotados</td></tr>
<tr><td><code>GET /catalogo/?q=samsung</code></td><td>200 — 1 resultado (Samsung Galaxy A55)</td></tr>
<tr><td><code>GET /catalogo/?q=xyz</code></td><td>200 — «No hay productos disponibles» ({% empty %})</td></tr>
</tbody></table></div>
${figW('semana11-b-fig05', 5, 'Página de inicio (FBV home) con los contadores del catálogo.')}
${figW('semana11-b-fig06', 6, 'Catálogo (/catalogo/, CBV ListView): productos con stock ordenados por precio, filtros por categoría y buscador.')}
${figW('semana11-b-fig07', 7, 'Búsqueda por nombre (/catalogo/?q=samsung) y sección de productos agotados.')}</section>

<section class="lesson-block"><h3>Dificultades y soluciones</h3><div class="theory-table"><table><thead><tr><th>Problema</th><th>Causa</th><th>Solución</th></tr></thead><tbody>
<tr><td><code>TemplateDoesNotExist: base.html</code></td><td>Archivo guardado en <code>template</code> (sin «s»)</td><td>Se movió a <code>templates/</code> y se eliminó la carpeta sobrante</td></tr>
<tr><td>Error al importar <code>catalogo.urls</code></td><td>Indentación incorrecta en views.py al pegar el buscador</td><td>Se reescribió views.py con la indentación correcta</td></tr>
<tr><td><code>TemplateSyntaxError: Unclosed tag 'if'</code></td><td>Final de catalogo.html truncado al pegar</td><td>Se reemplazó el archivo y cada etiqueta quedó en su línea</td></tr>
<tr><td>La búsqueda no devolvía resultados</td><td>Error de tipeo («samsumg»)</td><td>Se corrigió; sirvió para comprobar <code>{% empty %}</code></td></tr>
</tbody></table></div>
<div class="notice"><b>Conclusión.</b> ListView, con <code>get_queryset()</code> y <code>get_context_data()</code>, permite filtros y datos adicionales sin perder reutilización. Versionar los datos de prueba como fixture y excluir <code>db.sqlite3</code>, <code>venv</code> y <code>.env</code> permite que cualquiera reproduzca el proyecto de forma segura.</div></section>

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
weeks[11].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Formularios en Django</h3><p>Django ofrece dos clases base: <strong>Form</strong>, para formularios independientes no ligados a un modelo, y <strong>ModelForm</strong>, que genera el formulario desde un modelo y guarda con <code>.save()</code>.</p>
<p class="diagram-label">Diagrama · Form frente a ModelForm</p><div class="hook-cards two">
<div><b>Form</b><span>Formulario libre; control total sobre los campos.</span><pre><code>class BusquedaForm(forms.Form):
    termino = forms.CharField(
        max_length=100, label="Buscar")</code></pre></div>
<div><b>ModelForm</b><span>Basado en un modelo ORM; genera campos y guarda.</span><pre><code>class ProductoForm(forms.ModelForm):
    class Meta:
        model = Producto
        fields = ["nombre", "precio", "stock"]</code></pre></div></div>
<p class="diagram-label">Diagrama · Ciclo de un formulario POST</p><div class="hook-flow"><span>GET: formulario vacío</span><i>→</i><span>POST con datos</span><i>→</i><span>is_valid()</span><i>→</i><span>save() + redirect</span></div>
<pre><code># views.py
def crear(request):
    form = ProductoForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect("lista")
    return render(request, "crear.html", {"form": form})

# crear.html
&lt;form method="post"&gt;
  {% csrf_token %}
  {{ form.as_p }}
  &lt;button type="submit"&gt;Guardar&lt;/button&gt;
&lt;/form&gt;</code></pre>
<div class="notice"><b>CSRF.</b> <code>{% csrf_token %}</code> es obligatorio en todo formulario POST: genera un campo oculto con un token que Django verifica para prevenir ataques CSRF.</div></section>

<section class="lesson-block"><h3>Validación y sanitización</h3><p>Django valida al llamar a <code>form.is_valid()</code>; los datos limpios quedan en <code>form.cleaned_data</code>. Se añaden reglas con validadores o métodos <code>clean_&lt;campo&gt;</code>.</p>
<p class="diagram-label">Diagrama · Niveles de validación</p><div class="hook-flow"><span><b>validators=[…]</b><br>un campo, reutilizable</span><i>→</i><span><b>clean_&lt;campo&gt;()</b><br>un campo, avanzada</span><i>→</i><span><b>clean()</b><br>cruzada entre campos</span></div>
<pre><code>def solo_positivo(value):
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
        precio, stock = datos.get("precio"), datos.get("stock")
        if precio and stock and precio &gt; 1000 and stock &lt; 5:
            raise ValidationError("Precio alto con stock insuficiente.")
        return datos</code></pre>
<div class="notice"><b>Sanitizar.</b> Validar rechaza lo incorrecto; sanitizar limpia lo recibido (quitar etiquetas HTML, recortar espacios) antes de guardarlo.</div></section>

<section class="lesson-block"><h3>Django Admin</h3><p>El panel de administración gestiona los modelos desde una interfaz web sin escribir vistas. Se activa con <code>@admin.register</code> y la clase <code>ModelAdmin</code> controla el listado y la edición.</p>
<p class="diagram-label">Diagrama · Personalización de ModelAdmin</p><div class="hook-grid"><div><code>list_display</code><span>Columnas visibles en el listado</span></div><div><code>list_filter</code><span>Panel lateral de filtros rápidos</span></div><div><code>search_fields</code><span>Barra de búsqueda por los campos indicados</span></div><div><code>ordering</code><span>Orden predeterminado de las filas</span></div><div><code>@admin.display</code><span>Campo calculado (método del ModelAdmin)</span></div></div>
<pre><code>@admin.register(Producto)
class ProductoAdmin(admin.ModelAdmin):
    list_display  = ("nombre", "categoria", "precio", "stock", "estado_stock")
    list_filter   = ("categoria",)
    search_fields = ("nombre",)
    ordering      = ("nombre",)

    @admin.display(description="Estado", boolean=True)
    def estado_stock(self, obj):
        return obj.stock &gt; 0</code></pre></section>

<section class="lesson-block"><h3>Middleware</h3><p>El middleware es una capa que envuelve cada petición y respuesta. Se aplica en el orden de <code>MIDDLEWARE</code> en settings.py: entrada en orden, salida en orden inverso. Sirve para logging, autenticación, compresión o auditoría.</p>
<p class="diagram-label">Diagrama · Capas del middleware</p><div class="hook-flow"><span>Request</span><i>→</i><span>Middleware 1</span><i>→</i><span>Middleware 2</span><i>→</i><span>Vista</span><i>→</i><span>Middleware 2</span><i>→</i><span>Middleware 1</span><i>→</i><span>Response</span></div>
<pre><code>class AuditoriaMiddleware:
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
<div class="notice"><b>Patrón.</b> Procesar antes, llamar a <code>get_response</code> (la vista o el siguiente middleware) y procesar la respuesta.</div></section>

<section class="lesson-block"><h3>Sesiones, autenticación y autorización</h3><p>Django ofrece sesiones del lado del servidor, autenticación de usuarios y autorización por permisos o grupos.</p>
<p class="diagram-label">Diagrama · API de identidad</p><div class="hook-grid"><div><code>request.session[...]</code><span>Sesión: guardar, leer con .get() y cerrar con .flush()</span></div><div><code>authenticate()</code><span>Verifica credenciales → User o None</span></div><div><code>login() / logout()</code><span>Inicia y cierra la sesión</span></div><div><code>@login_required</code><span>Redirige a login si no hay sesión</span></div><div><code>@permission_required</code><span>Exige un permiso: "app.permiso"</span></div></div>
<pre><code>def vista_login(request):
    if request.method == "POST":
        user = authenticate(request,
                            username=request.POST["username"],
                            password=request.POST["password"])
        if user:
            login(request, user)
            return redirect("dashboard")
    return render(request, "login.html")

@login_required
def dashboard(request):
    visitas = request.session.get("visitas", 0) + 1
    request.session["visitas"] = visitas
    return render(request, "dashboard.html", {"visitas": visitas})

@permission_required("catalogo.add_producto", raise_exception=True)
def crear_producto(request):
    ...</code></pre>
<div class="notice"><b>Autenticación y autorización.</b> Autenticar responde «¿quién eres?»; autorizar responde «¿qué puedes hacer?». Sin permiso, Django responde 403.</div></section>
</div>`;

weeks[11].labHtml = `<div class="week12-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 12 · INFORME INDIVIDUAL</p><h3>Sistema de seguridad Django — 5 fases</h3><p>Proyecto Django (Python 3.13, Django 5.2.19, SQLite, Bootstrap 5.3.3) que cubre de forma incremental los temas de la semana: formularios, validación y sanitización, panel Admin, middleware, sesiones y autenticación con autorización. Cada fase quedó registrada en commits del repositorio.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana12-django-seguridad-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-django-seguridad">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Fase 1: Modelo, formularios y plantilla con CSRF</h3><p>Modelo <code>Producto</code>, <code>ProductoForm</code> (ModelForm) y <code>ContactoForm</code> (formulario clásico). La vista solo ejecuta <code>form.save()</code> después de <code>is_valid()</code> y la plantilla incluye <code>{% csrf_token %}</code>.</p>
${figW('semana12-a-fig01', 1, 'Formulario Nuevo producto con diseño Bootstrap.')}</section>

<section class="lesson-block"><h3>Fase 2: Validación y sanitización en tres niveles</h3><p>Validadores con expresión regular en el campo, <code>clean_&lt;campo&gt;()</code> y <code>clean()</code> para reglas cruzadas; <code>sanitize_input()</code> elimina etiquetas HTML y colapsa espacios.</p>
<div class="theory-table"><table><thead><tr><th>Prueba</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Nombre <code>mous$e</code></td><td>Rechazado por la expresión regular</td></tr>
<tr><td>Precio 0</td><td>Rechazado por el validador de precio</td></tr>
<tr><td>Precio 1500 con stock 200</td><td>Error general (<code>__all__</code>) de <code>clean()</code></td></tr>
<tr><td>Nombre <code>admin</code></td><td>Rechazado con <code>add_error</code> (nombre reservado)</td></tr>
</tbody></table></div>
${figW('semana12-a-fig02', 2, 'Errores de validación por campo (regex y precio).')}</section>

<section class="lesson-block"><h3>Fase 3: Django Admin personalizado</h3><p><code>ProductoAdmin</code> con <code>list_display</code>, <code>list_filter</code> por fecha, <code>search_fields</code> por nombre, campo de solo lectura <code>creado</code> y el campo calculado <code>valor_inventario</code> (precio × stock) con <code>@admin.display</code>. Incluye la acción masiva «Reponer stock (+10)» con <code>F('stock') + 10</code>.</p>
${figW('semana12-a-fig03', 3, 'Acceso al panel de administración con admin_lab12.')}
${figW('semana12-a-fig04', 4, 'Lista de productos con columna Valor inventario, buscador y filtro.')}
${figW('semana12-a-fig05', 5, 'Acción masiva aplicada: stock de 10 a 20 y valor de 350 a 700.')}</section>

<section class="lesson-block"><h3>Fase 4: Middleware, sesiones, login y permisos</h3><p><code>AuditoriaMiddleware</code> (con <code>__init__</code> y <code>__call__</code>) registra método, ruta, usuario y estado, y añade la cabecera <code>X-Auditoria</code>; se ubicó al final de <code>MIDDLEWARE</code>, después de <code>AuthenticationMiddleware</code>. Las sesiones se guardan en base de datos con vigencia de 1800 s y <code>SESSION_COOKIE_HTTPONLY = True</code>; las cookies <code>Secure</code> se activan cuando <code>DEBUG</code> es falso. Login y logout usan <code>django.contrib.auth.urls</code>, el registro usa <code>UserCreationForm</code>, la creación de productos exige <code>@login_required</code> y el listado usa <code>PermissionRequiredMixin</code> (<code>tienda.view_producto</code>), que responde 403 sin permiso.</p>
${figW('semana12-a-fig06', 6, 'Pantalla de inicio de sesión.')}
${figW('semana12-a-fig07', 7, 'Lista de productos con usuario autenticado, buscador y contador.')}
${figW('semana12-a-fig08', 8, 'Validadores de contraseña en el registro de usuarios.')}
${figW('semana12-a-fig09', 9, 'Cookies: sessionid (HttpOnly, SameSite Lax) y csrftoken (SameSite Lax).')}</section>

<section class="lesson-block"><h3>Fase 5: Revisión de seguridad y despliegue</h3><p><code>manage.py check --deploy</code> reportó 7 advertencias (W016, W018, W020…). Quedan pendientes para producción: <code>DEBUG = False</code>, <code>ALLOWED_HOSTS</code>, HSTS/HTTPS, cookies <code>Secure</code> y rotar <code>SECRET_KEY</code> con una variable de entorno.</p>
${figW('semana12-a-fig12', 12, 'Resultado de check --deploy.')}
<p><b>Problemas resueltos.</b> Un 403 por CSRF al iniciar sesión con varias pestañas (el token rota al autenticarse; se resolvió recargando el formulario), un <code>AttributeError</code> en <code>ProductoListView</code> (la vista no estaba guardada) y una página en blanco en el login (<code>base.html</code> vacío).</p>
${figW('semana12-a-fig11', 11, 'Error CSRF (403) al iniciar sesión con varias pestañas: el token rota al autenticarse.')}
<div class="notice"><b>Conclusión.</b> La validación en tres niveles, el Admin personalizado, el middleware de auditoría y la autorización por permisos forman capas complementarias; <code>check --deploy</code> deja claro qué falta antes de producción.</div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 12 · INFORME GRUPAL · CASO 1</p><h3>Préstamos de equipos de laboratorio</h3><p>Sistema donde el docente solicita equipos, el asistente registra las devoluciones y el administrador cuida el inventario. El trabajo se repartió en dos ramas, <code>dev/integrante-1</code> (modelos, formularios, admin y plantillas) y <code>dev/integrante-2</code> (seguridad, sesiones, middleware, vistas y datos de prueba), cada una unida a <code>main</code> mediante Pull Request. Como la práctica se hizo de forma individual, asumí ambos roles.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana12-practica-grupal-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-caso1-prestamos-laboratorio">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Control de versiones con ramas y Pull Requests</h3><p>Cada integrante trabajó en su rama con commits pequeños y los unió a <code>main</code> por Pull Request, incluida la migración inicial.</p>
${figW('semana12-b-fig01', 1, 'Repositorio en GitHub con los Pull Requests ya unidos a main.')}
${figW('semana12-b-fig03', 3, 'Pull Request de la migración inicial, listo para unirse.')}</section>

<section class="lesson-block"><h3>Paso 2: Inicio de sesión, roles y sesiones</h3><p>Usuarios de prueba (clave <code>Uncp2026*</code>): <code>admin1</code>, <code>doc1</code>–<code>doc3</code> y <code>asist1</code>. Cada rol ve solo los menús que le corresponden; el administrador ve además Auditoría y Admin. Las sesiones expiran a los 30 minutos sin actividad y las cookies son seguras.</p>
${figW('semana12-b-fig04', 4, 'Pantalla de inicio de sesión.')}
${figW('semana12-b-fig05', 5, 'El administrador ve además los menús Auditoría y Admin.')}
${figW('semana12-b-fig06', 6, 'Configuración de sesiones: expiran a los 30 minutos sin actividad y las cookies son seguras.')}</section>

<section class="lesson-block"><h3>Paso 3: Reglas de negocio en el préstamo</h3><p>Solo se prestan equipos operativos con stock, el préstamo dura máximo 90 días, un docente puede tener hasta 3 préstamos activos, solo el asistente registra devoluciones y solo el administrador elimina equipos.</p>
${figW('semana12-b-fig08', 8, 'El formulario no deja prestar si el docente ya tiene 3 préstamos activos.')}
${figW('semana12-b-fig09', 9, 'Préstamo registrado correctamente.')}
${figW('semana12-b-fig10', 10, 'Devolución registrada por el asistente.')}
${figW('semana12-b-fig11', 11, 'No se puede eliminar un equipo que ya tiene préstamos.')}</section>

<section class="lesson-block"><h3>Paso 4: Django Admin con acciones propias</h3><p>La lista de equipos muestra el estado en colores, el stock y los días desde el último mantenimiento; se añadieron las acciones «marcar en mantenimiento» y «enviar recordatorio de devolución», y los préstamos se filtran por estado con los días de retraso. Al iniciar sesión, el docente recibe un aviso si tiene préstamos vencidos.</p>
${figW('semana12-b-fig12', 12, 'Lista de equipos con estado en colores, stock y días desde el último mantenimiento.')}
${figW('semana12-b-fig13', 13, 'Acción propia: marcar equipos como «en mantenimiento».')}
${figW('semana12-b-fig14', 14, 'Préstamos filtrados por estado, con los días de retraso.')}
${figW('semana12-b-fig15', 15, 'Acción propia: enviar recordatorio de devolución.')}
${figW('semana12-b-fig16', 16, 'Al iniciar sesión, el docente recibe un aviso si tiene préstamos vencidos.')}</section>

<section class="lesson-block"><h3>Paso 5: Middleware de auditoría y control de acceso</h3><p>El asistente que intenta abrir Auditoría recibe un 403 y el intento queda registrado con usuario, IP y ruta; el administrador consulta el registro de auditoría.</p>
${figW('semana12-b-fig17', 17, 'El asistente intenta entrar a Auditoría y recibe el error 403.')}
${figW('semana12-b-fig18', 18, 'El intento queda registrado en la consola con usuario, IP y ruta.')}
${figW('semana12-b-fig19', 19, 'Registro de auditoría que ve el administrador.')}</section>

<section class="lesson-block"><h3>Tropiezos y cómo los resolví</h3><div class="theory-table"><table><thead><tr><th>Problema</th><th>Causa / solución</th></tr></thead><tbody>
<tr><td><code>TemplateDoesNotExist</code></td><td>Las plantillas estaban en una rama sin subir; se integró la rama</td></tr>
<tr><td>«no such table»</td><td>La migración no estaba aplicada; se ejecutó <code>migrate</code></td></tr>
<tr><td>Cookie con «Expires: Sesión»</td><td>Es lo esperado: la sesión también se cierra al cerrar el navegador</td></tr>
</tbody></table></div>
${figW('semana12-b-fig20', 20, 'El error que apareció al probar.')}
<div class="notice"><b>Conclusión.</b> Trabajar con ramas y Pull Requests ordena la integración; las reglas de negocio viven en formularios y vistas, y el middleware con permisos por rol deja trazabilidad de los accesos denegados.</div></section>

<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 12 · INFORME GRUPAL · CASO 2</p><h3>Consultas médicas</h3><p>Plataforma para agendar y atender citas con cuatro roles: administradores, médicos, recepcionistas y pacientes. El historial clínico es de solo lectura (el médico solo agrega notas y cada apertura queda registrada). El trabajo se integró con tres Pull Requests, incluida la migración.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana12-practica-grupal-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab12-caso2-consultas-medicas">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Ramas, Pull Requests y datos de prueba</h3><p>Se aplicaron las migraciones y se cargaron los datos de prueba (clave <code>Uncp2026*</code>): <code>admin1</code>, <code>rec1</code>, <code>med1</code>–<code>med8</code> y <code>pac1</code>–<code>pac3</code>. Tropiezo: al inicio se trabajó sobre una copia antigua (4 commits, sin remoto), detectada con <code>git log</code>.</p>
${figW('semana12-b-fig21', 21, 'Ramas del repositorio.')}
${figW('semana12-b-fig22', 22, 'Los tres Pull Requests ya unidos a main.')}
${figW('semana12-b-fig23', 23, 'Historial de commits en forma de grafo, con los merges.')}
${figW('semana12-b-fig24', 24, 'Migraciones aplicadas y datos de prueba cargados sin errores.')}</section>

<section class="lesson-block"><h3>Paso 2: Menús y vistas por rol</h3><p>Cada rol ve únicamente lo que le corresponde: la recepcionista, su grupo y sus menús; el médico, solo sus citas, que puede atender.</p>
${figW('semana12-b-fig25', 25, 'Inicio de la recepcionista: muestra su grupo y solo los menús que le corresponden.')}
${figW('semana12-b-fig26', 26, 'El médico solo ve sus citas y puede atenderlas.', 'half')}</section>

<section class="lesson-block"><h3>Paso 3: Reglas de agendamiento y middleware de horario</h3><p>La cita debe ser en fecha futura, el médico debe pertenecer a la especialidad, el horario es de lunes a viernes de 8:00 a 18:00 y sábados de 8:00 a 13:00, las citas duran 30 minutos sin cruzarse, el DNI tiene 8 dígitos y los estudiantes usan correo <code>@uncp.edu.pe</code>. El middleware bloquea el agendamiento fuera del horario de atención.</p>
${figW('semana12-b-fig27', 27, 'El formulario avisa, debajo del campo, que no se puede agendar en una fecha pasada.')}
${figW('semana12-b-fig28', 28, 'Intento de agendar fuera del horario de atención: el middleware lo bloquea y avisa.')}
${figW('semana12-b-fig29', 29, 'Cita agendada correctamente.')}</section>

<section class="lesson-block"><h3>Paso 4: Historial clínico, permisos y auditoría</h3><p>El historial clínico de un paciente solo lo ven el médico y el propio paciente. Las sesiones se cierran a los 20 minutos sin actividad. Si un médico abre Reportes recibe un 403 y el intento queda registrado; el Admin muestra la agenda con filtros por fecha, estado y médico.</p>
${figW('semana12-b-fig30', 30, 'Historial clínico de un paciente, visible solo para el médico y el propio paciente.')}
${figW('semana12-b-fig31', 31, 'El médico intenta abrir Reportes, para lo que no tiene permiso, y recibe el error 403.')}
${figW('semana12-b-fig32', 32, 'El intento queda registrado en la consola.')}
<div class="notice"><b>Conclusión.</b> Los permisos por rol, la validación de horarios en middleware y el historial de solo lectura con registro de accesos resuelven un caso con datos sensibles sin depender de la buena fe del usuario.</div></section>
</div>`;

weeks[11].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana conecté tres aspectos críticos de cualquier aplicación real: formularios con validación, un panel de administración y seguridad de sesiones. El middleware me aclaró cómo Django procesa internamente cada petición. No es magia, es una cadena de capas bien definida.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de sistema web backend me obligó a usar formularios, admin y autenticación juntos. Ver cómo <code>@login_required</code> redirige automáticamente al login y cómo <code>cleaned_data</code> garantiza datos seguros fue la parte más práctica y útil.</p>`;
weeks[11].reflectionConfirmed = true;


// Semana 13: APIs RESTful con Django REST Framework.
weeks[12].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Introducción a REST y HATEOAS</h3><p>REST (Representational State Transfer) es un estilo arquitectónico para diseñar servicios web. Una API RESTful expone recursos mediante URLs y usa métodos HTTP para operar sobre ellos. Sus seis principios guían el diseño de APIs escalables e interoperables.</p>
<p class="diagram-label">Diagrama · Los seis principios de REST</p><div class="hook-grid"><div><code>Stateless</code><span>Cada petición lleva toda la información; el servidor no guarda estado del cliente</span></div><div><code>Client-Server</code><span>Cliente (UI) y servidor (datos/lógica) evolucionan por separado</span></div><div><code>Uniform Interface</code><span>Recursos con URL, representaciones JSON/XML y métodos HTTP estándar</span></div><div><code>Cacheable</code><span>Las respuestas indican si pueden cachearse</span></div><div><code>Layered System</code><span>El cliente no sabe si habla con el servidor o con proxies y balanceadores</span></div><div><code>HATEOAS</code><span>Las respuestas incluyen hipervínculos; el cliente descubre la API navegando</span></div></div></section>

<section class="lesson-block"><h3>Diseño de endpoints RESTful</h3><p>Los recursos se nombran en plural y en minúsculas. Las acciones se expresan con métodos HTTP, no con verbos en la URL.</p>
<p class="diagram-label">Diagrama · Métodos HTTP sobre un recurso</p><div class="theory-table"><table><thead><tr><th>Método</th><th>URL</th><th>Acción</th><th>Código</th></tr></thead><tbody>
<tr><td><code>GET</code></td><td><code>/api/posts/</code></td><td>Listar todos los posts</td><td>200 OK</td></tr>
<tr><td><code>POST</code></td><td><code>/api/posts/</code></td><td>Crear un nuevo post</td><td>201 Created</td></tr>
<tr><td><code>GET</code></td><td><code>/api/posts/{id}/</code></td><td>Obtener un post específico</td><td>200 OK</td></tr>
<tr><td><code>PUT</code></td><td><code>/api/posts/{id}/</code></td><td>Reemplazar el post completo</td><td>200 OK</td></tr>
<tr><td><code>PATCH</code></td><td><code>/api/posts/{id}/</code></td><td>Actualizar campos parciales</td><td>200 OK</td></tr>
<tr><td><code>DELETE</code></td><td><code>/api/posts/{id}/</code></td><td>Eliminar el post</td><td>204 No Content</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Serialización con Django REST Framework</h3><p>La serialización convierte objetos Python a JSON y viceversa. <code>ModelSerializer</code> genera los campos desde el modelo.</p>
<p class="diagram-label">Diagrama · Serializar y deserializar</p><div class="hook-flow"><span>Modelo / objeto Python</span><i>→</i><span>Serializer.data</span><i>→</i><span>JSON (Response)</span></div><div class="hook-flow"><span>JSON (request.data)</span><i>→</i><span>is_valid()</span><i>→</i><span>save() → Modelo</span></div>
<pre><code>class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["id", "titulo", "contenido", "fecha"]

s = PostSerializer(post)            # objeto → JSON
s.data                              # {"id": 1, "titulo": "..."}

s = PostSerializer(data=request.data)   # JSON → objeto
if s.is_valid():
    s.save()</code></pre>
<p class="diagram-label">Diagrama · Serializadores avanzados</p><div class="hook-grid"><div><code>HyperlinkedModelSerializer</code><span>Expone <code>url</code> y relaciones como hipervínculos</span></div><div><code>ReadOnlyField(source=…)</code><span>Campo de solo lectura que sigue una relación</span></div><div><code>SerializerMethodField()</code><span>Campo calculado con <code>get_&lt;campo&gt;(self, obj)</code></span></div><div><code>validate_&lt;campo&gt;()</code><span>Validación por campo</span></div><div><code>validate(self, data)</code><span>Validación cruzada entre campos</span></div></div></section>

<section class="lesson-block"><h3>Filtrado, paginación y límites de uso (throttling)</h3><p>DRF filtra por query params, pagina resultados y limita el uso por usuario o IP. Configurando <code>REST_FRAMEWORK</code> en settings.py se aplica a toda la API sin repetir código en las vistas.</p>
<p class="diagram-label">Diagrama · Una petición con filtros</p><div class="hook-flow"><span>?search=laptop</span><i>→</i><span>filtro + orden</span><i>→</i><span>paginación</span><i>→</i><span>throttling</span><i>→</i><span>JSON paginado</span></div>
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

# {"count": 100, "next": "/api/posts/?page=2",
#  "previous": null, "results": [...]}</code></pre>
<div class="notice"><b>429 Too Many Requests.</b> Al superar el límite la API responde 429 con la cabecera <code>Retry-After</code>; los anónimos tienen un límite más restrictivo que los autenticados.</div></section>

<section class="lesson-block"><h3>ViewSets y routers</h3><p><code>ModelViewSet</code> genera las operaciones CRUD y <code>DefaultRouter</code> registra todas las URLs con una línea. El decorador <code>@action</code> añade endpoints personalizados sin romper esa estructura.</p>
<p class="diagram-label">Diagrama · De ViewSet a rutas</p><div class="hook-flow"><span>PostViewSet</span><i>→</i><span>router.register("posts")</span><i>→</i><span>/api/posts/ y /api/posts/{id}/</span></div>
<pre><code>class PostViewSet(ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    @action(detail=False, methods=["get"])
    def publicados(self, request):   # GET /api/posts/publicados/
        qs = self.get_queryset().filter(publicado=True)
        return Response(PostSerializer(qs, many=True).data)

router = DefaultRouter()
router.register("posts", PostViewSet)
urlpatterns = [path("api/", include(router.urls))]</code></pre></section>

<section class="lesson-block"><h3>AJAX, CSRF y CORS</h3><p>Al consumir la API desde el navegador hay que manejar la protección CSRF de Django y configurar CORS para peticiones desde otros dominios.</p>
<p class="diagram-label">Diagrama · Tres conceptos del navegador</p><div class="hook-grid"><div><code>AJAX</code><span>Peticiones asíncronas con <code>fetch()</code>; no recargan la página</span></div><div><code>CSRF</code><span>Token secreto en peticiones mutantes (POST/PUT/PATCH/DELETE)</span></div><div><code>CORS</code><span>El navegador bloquea otro origen; <code>django-cors-headers</code> añade <code>Access-Control-Allow-*</code></span></div></div>
<pre><code>fetch("/api/posts/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"),
    },
    body: JSON.stringify(data),
})

# settings.py — pip install django-cors-headers
MIDDLEWARE = ["corsheaders.middleware.CorsMiddleware", ...]
CORS_ALLOWED_ORIGINS = ["http://localhost:3000", "https://mifrontend.com"]
CSRF_TRUSTED_ORIGINS = ["http://localhost:3000"]</code></pre>
<div class="notice"><b>Buenas prácticas.</b> No usar <code>CORS_ALLOW_ALL_ORIGINS = True</code> en producción, y colocar <code>CorsMiddleware</code> antes de <code>CommonMiddleware</code> para que el preflight OPTIONS reciba las cabeceras correctas.</div></section>
</div>`;

weeks[12].labHtml = `<div class="week13-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 13 · INFORME</p><h3>API Catálogo de Productos con Django REST Framework</h3><p>Práctica individual de cinco fases para diseñar, implementar y documentar una API RESTful con dos recursos relacionados: Categoría y Producto. Aplica los principios REST y un HATEOAS básico, con serialización avanzada, ViewSets con Router, filtrado, paginación, throttling, CORS/CSRF y documentación OpenAPI con drf-spectacular.</p>
<div class="theory-table"><table><thead><tr><th>Herramienta</th><th>Versión</th><th>Uso</th></tr></thead><tbody>
<tr><td>Python / Django</td><td>3.13 / 6.1.3</td><td>Lenguaje y framework web</td></tr>
<tr><td>djangorestframework</td><td>3.18.3</td><td>Construcción de la API REST</td></tr>
<tr><td>django-filter</td><td>26.2</td><td>Filtrado por query params</td></tr>
<tr><td>django-cors-headers</td><td>4.9.0</td><td>Middleware CORS</td></tr>
<tr><td>drf-spectacular</td><td>0.30.0</td><td>Esquema OpenAPI 3 y Swagger UI</td></tr>
</tbody></table></div>
<div class="actions"><a class="lesson-repo" href="assets/semana13-api-drf-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab13-api-drf">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 0: Entorno y repositorio</h3><p>Se creó el entorno virtual, se instalaron las dependencias y se generó <code>requirements.txt</code>. El <code>.gitignore</code> excluye <code>venv/</code>, <code>__pycache__/</code>, <code>db.sqlite3</code> y <code>.env</code>, y se hizo el primer commit y push al repositorio.</p>
<pre><code>python -m venv venv
venv\Scripts\activate
pip install django djangorestframework django-cors-headers drf-spectacular django-filter
pip freeze &gt; requirements.txt</code></pre>
${figW('semana13-fig01', 1, 'Instalación de Django, DRF, django-filter, django-cors-headers y drf-spectacular en el entorno virtual.')}
${figW('semana13-fig02', 2, 'Primer commit (estructura inicial) y push a la rama main del repositorio lab13-api-drf.')}</section>

<section class="lesson-block"><h3>Paso 1 · Fase 1: Setup y configuración de DRF</h3><p>Se creó el proyecto <code>config</code> y la app <code>productos</code>. Para no escribir permisos en las vistas, toda la política de la API se centralizó en el diccionario <code>REST_FRAMEWORK</code> de settings.py: autenticación (session + basic), permiso global <code>IsAuthenticatedOrReadOnly</code>, paginación (<code>PAGE_SIZE</code> 5), filtros, throttling (anónimos 20/min, usuarios 100/min) y esquema OpenAPI. También se registraron las apps, se colocó <code>CorsMiddleware</code> al inicio de <code>MIDDLEWARE</code> y se configuraron <code>CORS_ALLOWED_ORIGINS</code>, <code>CSRF_TRUSTED_ORIGINS</code> y <code>SPECTACULAR_SETTINGS</code>.</p>
${figW('semana13-fig03', 3, 'Configuración global REST_FRAMEWORK en settings.py y verificación con manage.py check (0 issues).')}</section>

<section class="lesson-block"><h3>Paso 2 · Fase 2: Modelos y serialización avanzada</h3><p><code>Producto</code> se relaciona con <code>Categoria</code> mediante <code>ForeignKey</code> (<code>related_name="productos"</code>), tiene un campo <code>estado</code> activo/inactivo, campos de auditoría y índices en <code>estado</code> y <code>creado</code>, los más usados al filtrar y ordenar.</p>
<ul><li><b>HyperlinkedModelSerializer:</b> cada recurso expone su <code>url</code> y la categoría como hipervínculo.</li><li><b>Solo lectura:</b> <code>categoria_nombre</code> (<code>ReadOnlyField</code>), <code>creado</code> y <code>actualizado</code>.</li><li><b>SerializerMethodField:</b> <code>precio_con_igv</code> (precio × 1.18), <code>total_productos</code> y <code>links</code>.</li><li><b>HATEOAS básico:</b> <code>links</code> devuelve <code>self</code>, <code>categoria</code> y <code>coleccion</code>.</li><li><b>Validación en el serializador:</b> <code>validate_precio</code> (&gt; 0), <code>validate_nombre</code> (mínimo 3 caracteres) y <code>validate()</code> para «un producto activo no puede tener stock 0».</li><li><b>Sin datos sensibles:</b> tupla <code>fields</code> explícita en lugar de <code>"__all__"</code>.</li></ul>
<pre><code>class ProductoSerializer(serializers.HyperlinkedModelSerializer):
    categoria = serializers.HyperlinkedRelatedField(
        view_name='categoria-detail', queryset=Categoria.objects.all())
    categoria_nombre = serializers.ReadOnlyField(source='categoria.nombre')
    precio_con_igv = serializers.SerializerMethodField()
    links = serializers.SerializerMethodField()

    def validate(self, data):
        estado = data.get('estado', getattr(self.instance, 'estado', 'activo'))
        stock = data.get('stock', getattr(self.instance, 'stock', 0))
        if estado == 'activo' and stock == 0:
            raise serializers.ValidationError(
                {'stock': 'Un producto activo debe tener stock mayor a 0.'})
        return data</code></pre>
<p>Un fixture cargó 3 categorías y 12 productos (9 activos y 3 inactivos), y los modelos se registraron en el Admin.</p>
${figW('semana13-fig04', 4, 'Generación y aplicación de migraciones de los modelos Categoria y Producto.')}
${figW('semana13-fig05', 5, 'Carga de datos iniciales con loaddata (15 objetos instalados).')}
${figW('semana13-fig06', 6, 'Listado de los 12 productos en el Django Admin con filtros por estado y categoría.')}</section>

<section class="lesson-block"><h3>Paso 3 · Fase 3: ViewSets y Routers</h3><p><code>ModelViewSet</code> mapea los métodos HTTP a acciones (GET → list/retrieve, POST → create, PUT/PATCH → update, DELETE → destroy). Las vistas quedan delgadas y usan <code>select_related("categoria")</code> para evitar el problema de N+1 consultas. Los endpoints personalizados usan <code>@action</code>:</p>
<div class="theory-table"><table><thead><tr><th>Endpoint</th><th>Tipo</th></tr></thead><tbody>
<tr><td><code>GET /api/productos/activos/</code></td><td>Acción de colección (<code>detail=False</code>)</td></tr>
<tr><td><code>POST /api/productos/{id}/desactivar/</code></td><td>Acción de detalle (<code>detail=True</code>)</td></tr>
<tr><td><code>GET /api/categorias/{id}/productos/</code></td><td>Productos de una categoría (<code>detail=True</code>)</td></tr>
</tbody></table></div>
<pre><code>router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'productos', ProductoViewSet)

urlpatterns = [path('', include(router.urls))]</code></pre>
${figW('semana13-fig07', 7, 'Api Root generado por el DefaultRouter con los recursos categorias y productos.')}
${figW('semana13-fig08', 8, 'GET /api/productos/: respuesta paginada (count 12, next, previous) con url y categoría hipervinculadas.')}
${figW('semana13-fig09', 9, 'GET /api/productos/1/: detalle con precio_con_igv y enlaces HATEOAS (self, categoria, coleccion).')}
${figW('semana13-fig10', 10, 'Acción personalizada GET /api/productos/activos/ (detail=False): 9 productos activos.')}
${figW('semana13-fig11', 11, 'Acción personalizada GET /api/categorias/1/productos/ (detail=True): productos de la categoría Laptops.')}</section>

<section class="lesson-block"><h3>Paso 4 · Fase 4: Filtrado, paginación y throttling</h3><p>El filtrado se resuelve sobre el QuerySet (evaluación perezosa), sin convertir los resultados a listas en memoria. Se definió <code>ProductoFilter</code> con <code>precio_min</code>/<code>precio_max</code> (<code>gte</code>/<code>lte</code>) y <code>categoria_nombre</code> (<code>icontains</code>), más <code>search_fields</code>, <code>ordering_fields</code> y una paginación propia (<code>page_size</code> 5, máximo 20 con <code>?page_size</code>).</p>
<div class="theory-table"><table><thead><tr><th>Petición</th><th>count</th><th>Comprobación</th></tr></thead><tbody>
<tr><td><code>?estado=activo&amp;page=2&amp;ordering=-creado</code></td><td>9</td><td>Filtro + paginación + orden</td></tr>
<tr><td><code>?search=laptop</code></td><td>4</td><td>SearchFilter</td></tr>
<tr><td><code>?precio_min=500&amp;precio_max=2000&amp;ordering=precio</code></td><td>4</td><td>Rango de precio ascendente</td></tr>
<tr><td><code>?categoria=2&amp;ordering=-precio</code></td><td>4</td><td>Celulares del más caro al más barato</td></tr>
<tr><td><code>?page_size=10</code></td><td>12</td><td>10 resultados por página</td></tr>
</tbody></table></div>
${figW('semana13-fig12', 12, 'Ejemplo de la guía: ?estado=activo&page=2&ordering=-creado (count 9, página 2).')}
${figW('semana13-fig13', 13, 'Búsqueda con SearchFilter: ?search=laptop (4 resultados).')}
${figW('semana13-fig14', 14, 'Filtro por rango de precio con orden ascendente: ?precio_min=500&precio_max=2000&ordering=precio.')}
${figW('semana13-fig15', 15, 'Filtro por categoría con orden descendente de precio: ?categoria=2&ordering=-precio.')}
${figW('semana13-fig16', 16, 'Paginación configurable por el cliente: ?page_size=10.')}
${figW('semana13-fig17', 17, 'Formulario de filtros generado automáticamente por DjangoFilterBackend, SearchFilter y OrderingFilter.')}
<div class="notice"><b>Throttling.</b> Con <code>AnonRateThrottle</code> en 20 peticiones por minuto, al superar el límite como anónimo (ventana de incógnito) la API responde 429 con <code>Retry-After</code>. No es un error del servidor: es la protección contra scraping y abuso; los usuarios autenticados tienen 100 por minuto.</div>
${figW('semana13-fig18', 18, 'Throttling activo: HTTP 429 Too Many Requests con Retry-After para un cliente anónimo.')}</section>

<section class="lesson-block"><h3>Paso 5 · Fase 5: Documentación, CORS y CSRF</h3><p>drf-spectacular publica el esquema en <code>/api/schema/</code>, Swagger UI en <code>/api/docs/</code> y ReDoc en <code>/api/redoc/</code>. Para que infiera los tipos de los <code>SerializerMethodField</code> se añadieron anotaciones de retorno (<code>-&gt; int</code>, <code>-&gt; Decimal</code>, <code>-&gt; dict</code>); <code>schema.yml</code> se generó con <code>manage.py spectacular</code>, sin editarlo a mano.</p>
${figW('semana13-fig19', 19, 'manage.py check sin errores y generación de schema.yml con manage.py spectacular, sin warnings.')}
${figW('semana13-fig20', 20, 'Swagger UI en /api/docs/: API Catálogo de Productos v1.0.0 (OAS 3.0).')}
${figW('semana13-fig21', 21, 'Parámetros de GET /api/productos/ documentados automáticamente (filtros, ordering, page y page_size).')}
<p><b>CORS.</b> El navegador envía una petición preflight OPTIONS antes de un POST de origen cruzado; <code>django-cors-headers</code> solo responde con <code>Access-Control-Allow-*</code> si el origen está en <code>CORS_ALLOWED_ORIGINS</code>. No se usó <code>CORS_ALLOW_ALL_ORIGINS</code>.</p>
<pre><code>curl -i -X OPTIONS http://127.0.0.1:8000/api/productos/ -H "Origin: http://localhost:5173" -H "Access-Control-Request-Method: POST"</code></pre>
${figW('semana13-fig22', 22, 'Preflight desde un origen permitido: se devuelven access-control-allow-origin, -methods y -headers (incluye x-csrftoken).')}
${figW('semana13-fig23', 23, 'Preflight desde un origen no permitido: no se devuelven cabeceras Access-Control-*, por lo que el navegador bloquea la petición.')}
<p><b>CSRF y permisos.</b> <code>SessionAuthentication</code> exige el token en <code>X-CSRFToken</code> con el origen del frontend en <code>CSRF_TRUSTED_ORIGINS</code>; para clientes externos (cURL, Postman) se usa <code>BasicAuthentication</code>. No se usó <code>@csrf_exempt</code>. <code>IsAuthenticatedOrReadOnly</code> permite lecturas públicas y restringe las escrituras.</p>
${figW('semana13-fig24', 24, 'POST anónimo rechazado con 403 Forbidden: «Las credenciales de autenticación no se proveyeron».')}
${figW('semana13-fig25', 25, 'POST autenticado: 201 Created, cabecera Location y respuesta con enlaces HATEOAS.')}
<p><b>Validación.</b> Con datos inválidos el serializador devuelve 400 con mensajes por campo; DRF ejecuta primero las validaciones de cada campo y solo si pasan ejecuta <code>validate()</code>, por eso aún no aparece el error de stock.</p>
${figW('semana13-fig26', 26, 'Validación en el serializador: 400 Bad Request con errores en nombre y precio.')}
${figW('semana13-fig27', 27, 'Acción personalizada POST /api/productos/14/desactivar/: 200 OK y estado cambiado a «inactivo».')}</section>

<section class="lesson-block"><h3>Control de versiones y conclusiones</h3><p>Se hizo un commit por fase con Conventional Commits (estructura inicial, <code>feat(fase1)</code> … <code>feat(fase5)</code>). Los puntos donde se recurrió a IA (CORS, CSRF y documentación) quedaron registrados en el código con el formato <code># IA: [problema] → Solución manual: [explicación]</code>, y los códigos 403 y 429 se analizaron hasta su causa raíz.</p>
<div class="notice"><b>Conclusión.</b> Centralizar la configuración en <code>REST_FRAMEWORK</code> mantiene las vistas delgadas; <code>HyperlinkedModelSerializer</code> y el campo <code>links</code> dan un HATEOAS básico; validar en el serializador concentra la lógica y produce 400 claros por campo; <code>ModelViewSet</code> con <code>DefaultRouter</code> genera el CRUD y <code>@action</code> lo extiende; filtrar sobre el QuerySet, los índices y el throttling cuidan el rendimiento; y CORS explícito, CSRF activo y OpenAPI dejan la API lista para un frontend desacoplado y para la Semana 14 (microservicios).</div></section>
</div>`;

weeks[12].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana entendí la diferencia entre construir vistas HTML y construir una API. Con DRF el servidor ya no devuelve HTML sino datos que cualquier cliente puede consumir. El concepto de serialización como puente entre el modelo y el JSON fue el más importante de la semana.</p><h3>¿Cómo lo aprendí?</h3><p>El laboratorio de sistema web backend me mostró el flujo completo: modelo → serializer → viewset → router → endpoint listo para consumir. Ver cómo ViewSet + Router generan seis endpoints en pocas líneas dejó claro por qué DRF es el estándar para APIs con Django.</p>`;
weeks[12].reflectionConfirmed = true;


// Semana 14: Microservicios, Docker y Contenedorización.
weeks[13].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Introducción a los microservicios: monolito frente a microservicios</h3><p>Una arquitectura <strong>monolítica</strong> agrupa toda la lógica (UI, autenticación, productos, pedidos, pagos) en un único proyecto y deploy. Los <strong>microservicios</strong> dividen esa lógica en servicios pequeños e independientes, cada uno con su responsabilidad, base de datos y ciclo de deploy.</p>
<p class="diagram-label">Diagrama · Monolito frente a microservicios</p><div class="hook-cards two">
<div><b>Monolito</b><span>Un único deploy de todo · se escala toda la app · un bug puede tirar todo · un solo stack · complejidad baja al inicio · llamadas en memoria.</span></div>
<div><b>Microservicios</b><span>Deploy independiente por servicio · se escala solo lo necesario · el fallo queda aislado · stack a elección · complejidad alta (red, consistencia, infraestructura) · llamadas HTTP o mensajes.</span></div></div></section>

<section class="lesson-block"><h3>Arquitectura con API Gateway</h3><p>El <strong>API Gateway</strong> es el punto de entrada único: enruta cada petición al microservicio correcto y centraliza autenticación, logging y rate limiting. Cada servicio tiene su propia base de datos (<em>Database per Service</em>), lo que garantiza autonomía e independencia de deploy.</p>
<p class="diagram-label">Diagrama · Arquitectura de referencia</p><div class="hook-flow"><span>Cliente<br>React / Mobile</span><i>→</i><span><b>API Gateway</b><br>autentica · enruta · registra</span><i>→</i><span>Auth :8001<br>Product :8002<br>Order :8003<br>Notification :8004</span></div>
<div class="hook-grid"><div><code>Auth Service</code><span>Usuarios, tokens JWT y permisos</span></div><div><code>Product Service</code><span>CRUD de productos con su propia DB</span></div><div><code>Order Service</code><span>Pedidos; consulta stock al Product Service</span></div><div><code>Notification Service</code><span>Correos y notificaciones asíncronas</span></div></div></section>

<section class="lesson-block"><h3>Comunicación entre servicios</h3><p>Los servicios se comunican de forma <strong>síncrona</strong> (REST/HTTP: espera respuesta inmediata) o <strong>asíncrona</strong> (mensajes con RabbitMQ/Kafka: desacoplada y más resiliente).</p>
<p class="diagram-label">Diagrama · Síncrona frente a asíncrona</p><div class="hook-cards two">
<div><b>Síncrona · REST / HTTP</b><span>Simple y con respuesta inmediata; hay acoplamiento: si falla el destino, falla el origen.</span></div>
<div><b>Asíncrona · RabbitMQ / Kafka</b><span>Desacoplada y resiliente; consistencia eventual y más difícil de depurar.</span></div></div>
<pre><code># Síncrona — Order Service llama a Product Service
import requests

def verificar_stock(product_id):
    resp = requests.get(
        f"http://product-service:8002"
        f"/api/products/{product_id}/"
    )
    return resp.json()["stock"] &gt; 0

# Si Product Service cae, Order Service también falla → acoplamiento</code></pre></section>

<section class="lesson-block"><h3>Contenedores con Docker</h3><p>Docker empaqueta cada microservicio con sus dependencias en una <strong>imagen reproducible</strong>; <code>docker compose</code> levanta todos los servicios con un solo comando.</p>
<p class="diagram-label">Diagrama · Dockerfile multi-stage</p><div class="hook-flow"><span><b>builder</b><br>compila wheels</span><i>→</i><span><b>runtime</b><br>instala wheels, usuario app</span><i>→</i><span>gunicorn :8000</span></div>
<pre><code>FROM python:3.11-slim AS builder
COPY requirements.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

FROM python:3.11-slim AS runtime
RUN groupadd --system app &amp;&amp; useradd --system --gid app app
COPY --from=builder /wheels /wheels
RUN pip install --no-cache /wheels/*
COPY --chown=app:app . /app
WORKDIR /app
USER app              # nunca correr como root
EXPOSE 8000
CMD ["gunicorn", "product_service.wsgi:application", "--bind", "0.0.0.0:8000"]</code></pre>
<pre><code># docker-compose.yml
services:
  db:
    image: postgres:15-alpine
    env_file: .env
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $$\${POSTGRES_USER}"]
  web:
    build: .
    env_file: .env
    ports: ["8000-8001:8000"]
    depends_on:
      db:
        condition: service_healthy</code></pre>
<p class="diagram-label">Diagrama · Comandos de Docker Compose</p><div class="hook-grid"><div><code>docker compose up -d --build</code><span>Construye imágenes y levanta los servicios</span></div><div><code>docker compose ps</code><span>Lista servicios y estado (healthy / starting)</span></div><div><code>docker compose exec web …</code><span>Ejecuta un comando dentro del contenedor web</span></div><div><code>up -d --scale web=2</code><span>Escala el servicio web a 2 réplicas</span></div><div><code>docker stats --no-stream</code><span>CPU y memoria de los contenedores</span></div></div></section>

<section class="lesson-block"><h3>Orquestación con Kubernetes</h3><p>Kubernetes administra contenedores en producción mediante archivos YAML declarativos.</p>
<p class="diagram-label">Diagrama · Recursos de Kubernetes</p><div class="hook-grid"><div><code>Pod</code><span>Unidad mínima: uno o más contenedores con recursos compartidos</span></div><div><code>Deployment</code><span>Cuántas réplicas de un Pod deben correr</span></div><div><code>Service</code><span>IP estable para comunicación interna o externa</span></div><div><code>HPA</code><span>Escala réplicas automáticamente según la carga</span></div></div>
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

<section class="lesson-block"><h3>Seguridad, monitoreo y escalado</h3><p>En producción cada microservicio debe protegerse, publicar métricas y poder escalar según la demanda.</p>
<p class="diagram-label">Diagrama · Tres áreas de operación</p><div class="hook-cards">
<div><b>Seguridad</b><span>JWT (autenticación sin estado) · API Keys (identificar al cliente) · rate limiting (por IP o usuario) · HTTPS/TLS entre servicios.</span></div>
<div><b>Monitoreo</b><span>Prometheus (métricas) · Grafana (dashboards) · ELK (logs centralizados) · endpoint <code>/health</code> para Docker y K8s.</span></div>
<div><b>Escalado</b><span>Horizontal (más réplicas) · vertical (más CPU/RAM) · auto-scaling con HPA · load balancer entre réplicas.</span></div></div></section>
</div>`;

weeks[13].labHtml = `<div class="week14-lab">
<section class="lesson-block"><p class="eyebrow">PRÁCTICA SEMANA 14 · INFORME</p><h3>Contenedorización de aplicaciones Django con Docker</h3><p>Práctica individual de cinco pasos: contenerizar una API Django (<code>product_service</code>, app <code>api</code>) con Docker, Docker Compose, buenas prácticas de seguridad y despliegue local con escalado a dos réplicas, sobre PostgreSQL 15.</p>
<div class="actions"><a class="lesson-repo" href="assets/semana14-docker-django-informe.pdf" target="_blank">Ver informe completo (PDF) ↗</a><a class="lesson-repo" target="_blank" rel="noopener" href="https://github.com/Jackeline-VS/lab14-docker-django">Consultar el código en GitHub ↗</a></div></section>

<section class="lesson-block"><h3>Paso 1: Proyecto Django con API REST</h3><p>El modelo <code>Product</code> tiene nombre, precio, stock, categoría y fecha de creación; <code>ProductSerializer</code> valida que el precio sea mayor que 0 y <code>ProductViewSet</code> ofrece el CRUD en <code>/api/products/</code>. En settings.py la base de datos se elige por variables de entorno: PostgreSQL si existe <code>POSTGRES_DB</code>, SQLite solo para la prueba local. Se aplicaron las migraciones, se cargaron 5 productos con <code>loaddata</code> y se verificó la API con <code>runserver</code>.</p>
${figW('semana14-fig01', 1, 'Estructura del proyecto en VS Code y servidor de desarrollo en ejecución.')}
${figW('semana14-fig02', 2, 'GET /api/products/ responde HTTP 200 OK con los productos en JSON.')}</section>

<section class="lesson-block"><h3>Paso 2: Dockerfile optimizado</h3><p>Dos etapas sobre <code>python:3.11-slim</code>: <code>builder</code> copia solo <code>requirements.txt</code> y compila las dependencias como wheels (un cambio en el código no repite la instalación); <code>runtime</code> instala los wheels, copia el código con <code>--chown=app:app</code> y corre como el usuario sin privilegios <code>app</code>. Expone el puerto 8000; el <code>HEALTHCHECK</code> consulta <code>/health/</code> con Python (la imagen slim no trae <code>curl</code>) y el <code>CMD</code> levanta gunicorn con 2 workers y <code>--graceful-timeout 30</code>. El <code>.dockerignore</code> excluye <code>venv/</code>, <code>__pycache__/</code>, <code>.git/</code>, <code>.env</code> y <code>db.sqlite3</code>.</p>
${figW('semana14-fig03', 3, 'Etapas builder y runtime y creación del usuario no-root.')}
${figW('semana14-fig04', 4, 'USER app, HEALTHCHECK y CMD con gunicorn.')}</section>

<section class="lesson-block"><h3>Paso 3: Docker Compose</h3><p><code>docker-compose.yml</code> define dos servicios en la red interna <code>backend</code>. Las credenciales se leen de <code>.env</code> (fuera de Git); <code>.env.example</code> sirve de plantilla.</p>
<div class="theory-table"><table><thead><tr><th>Servicio</th><th>Imagen</th><th>Configuración clave</th></tr></thead><tbody>
<tr><td><code>db</code></td><td><code>postgres:15-alpine</code></td><td>Credenciales desde <code>.env</code>; volumen <code>pgdata</code>; sin puertos expuestos al host; healthcheck con <code>pg_isready</code></td></tr>
<tr><td><code>web</code></td><td>Construida desde el Dockerfile</td><td><code>DB_HOST=db</code>; puertos <code>8000-8001:8000</code>; espera a <code>db</code> con <code>depends_on: condition: service_healthy</code></td></tr>
</tbody></table></div>
${figW('semana14-fig05', 5, 'docker-compose.yml con los servicios web y db.')}</section>

<section class="lesson-block"><h3>Pasos 4 y 5: Health check, despliegue y validación</h3><p>El endpoint <code>/health/</code> ejecuta <code>SELECT 1</code>: responde 200 con <code>status: ok</code> si la BD responde y 503 si no, e informa motor, contenedor y tiempo de respuesta. Despliegue:</p>
<pre><code>copy .env.example .env
docker compose up -d --build
docker compose exec web python manage.py migrate
docker compose exec web python manage.py loaddata products
docker compose ps
docker compose up -d --scale web=2
docker stats --no-stream
docker compose logs web</code></pre>
<div class="theory-table"><table><thead><tr><th>Validación</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Build y arranque</td><td>Imagen construida, volumen y red creados, <code>db</code> Healthy y <code>web</code> Started</td></tr>
<tr><td><code>docker compose ps</code></td><td><code>db</code> y <code>web</code> healthy; la BD solo muestra <code>5432/tcp</code>, sin publicarse</td></tr>
<tr><td><code>GET /health/</code> (8000)</td><td>200: status ok, database up, engine postgresql</td></tr>
<tr><td><code>GET /api/products/</code></td><td>200 OK con los 5 productos leídos de PostgreSQL</td></tr>
<tr><td>Escalado <code>--scale web=2</code></td><td>El puerto 8001 responde desde otro contenedor con la misma BD</td></tr>
<tr><td><code>docker stats</code></td><td>web-1 92,3 MiB, web-2 89,0 MiB, db 41,0 MiB; CPU por debajo de 0,1 %</td></tr>
</tbody></table></div>
${figW('semana14-fig07', 7, 'docker compose up -d --build: imagen construida y servicios iniciados.')}
${figW('semana14-fig08', 8, 'Migraciones, carga de datos y docker compose ps con ambos servicios healthy.')}
${figW('semana14-fig09', 9, '/health/ en el puerto 8000 con la BD PostgreSQL activa.')}
${figW('semana14-fig10', 10, 'GET /api/products/ desde el contenedor.')}
${figW('semana14-fig11', 11, '/health/ en el puerto 8001, atendido por la segunda réplica.')}
${figW('semana14-fig11b', '11b', 'Dockerfile con workers gthread y docker compose ps tras --scale web=2: web-1 (8000), web-2 (8001) y db, los tres healthy.')}
${figW('semana14-fig12', 12, 'docker stats y docker compose logs web.')}
<div class="notice"><b>Problema de estáticos.</b> En la primera prueba la interfaz navegable de DRF salió sin estilos y los logs mostraban 404 en <code>/static/</code>: con <code>DEBUG=False</code> gunicorn no sirve archivos estáticos. Se resolvió con WhiteNoise (middleware y <code>collectstatic</code> en el Dockerfile).</div>
${figW('semana14-fig11e', '11e', 'Interfaz de DRF servida desde el contenedor con estilos, tras agregar WhiteNoise.')}
${figW('semana14-fig12b', '12b', 'Logs finales con docker compose logs web --tail 25, tras aplicar WhiteNoise y workers gthread: los estáticos responden 200 y no hay errores ni timeouts.')}</section>

<section class="lesson-block"><h3>Pruebas con cliente HTTP</h3><p>Las peticiones están en <code>api.http</code> del repositorio y se ejecutan con la extensión REST Client de VS Code (también se pueden importar en Postman); además se probó con <code>curl</code>.</p>
${figW('semana14-fig11c', '11c', 'GET /api/products/ con curl: HTTP/1.1 200 OK servido por gunicorn, con cabeceras de seguridad (X-Frame-Options: DENY, X-Content-Type-Options: nosniff).')}
${figW('semana14-fig11d', '11d', 'POST /api/products/ con curl: 201 Created; el nuevo producto se guarda en PostgreSQL con id 6.')}
${figW('semana14-fig13', 13, 'GET /api/products/ desde REST Client: 200 OK con la lista de productos.')}
${figW('semana14-fig14', 14, 'POST /api/products/ desde REST Client: 201 Created; la webcam se registra con id 7.')}
${figW('semana14-fig15', 15, 'Validación del serializer: un producto con precio 0 se rechaza con 400 Bad Request y el mensaje «El precio debe ser mayor que 0.»')}</section>

<section class="lesson-block"><h3>Prueba de fallo de la base de datos</h3><p>Para comprobar que el health check depende realmente de la BD se detuvo el servicio con <code>docker compose stop db</code>: <code>/health/</code> respondió 503 con <code>"database": "down"</code>. Al reiniciarlo con <code>docker compose start db</code> volvió a responder 200, sin reiniciar el contenedor web.</p>
${figW('semana14-fig16', 16, '/health/ responde 503 cuando PostgreSQL está detenido.')}
${figW('semana14-fig17', 17, 'Tras docker compose start db, /health/ vuelve a responder 200 OK con "database": "up".')}</section>

<section class="lesson-block"><h3>Repositorio, decisiones técnicas y problemas</h3><p>El código está en la rama <code>main</code>; el <code>.gitignore</code> excluye <code>.env</code>, <code>venv/</code>, <code>__pycache__/</code>, <code>db.sqlite3</code> y <code>staticfiles/</code>. El README incluye instalación, despliegue, diagrama de arquitectura, endpoints y decisiones técnicas.</p>
${figW('semana14-fig06', 6, 'Primer git push a GitHub (27 objetos, rama main).')}
${figW('semana14-fig06b', '6b', 'Historial de commits en GitHub: Paso 1 (proyecto Django con DRF), workers gthread y validación de endpoints, y WhiteNoise para estáticos.')}
<div class="theory-table"><table><thead><tr><th>Decisión</th><th>Motivo</th></tr></thead><tbody>
<tr><td>Multi-stage build</td><td>La imagen final no lleva herramientas de compilación ni cachés de pip</td></tr>
<tr><td><code>python:3.11-slim</code></td><td>Menor tamaño y menor superficie de ataque</td></tr>
<tr><td>Usuario no-root <code>app</code></td><td>Si el proceso es comprometido, no tiene privilegios de root</td></tr>
<tr><td><code>requirements.txt</code> antes del código</td><td>Aprovecha la caché de capas de Docker</td></tr>
<tr><td>gunicorn en lugar de <code>runserver</code></td><td>Servidor WSGI apto para producción, con apagado ordenado</td></tr>
<tr><td>Credenciales en <code>.env</code></td><td>No quedan contraseñas en el código ni en el repositorio</td></tr>
<tr><td>BD sin puerto expuesto · volumen <code>pgdata</code></td><td>PostgreSQL solo accesible desde la red <code>backend</code>; los datos persisten</td></tr>
<tr><td>Healthchecks · puertos 8000-8001</td><td><code>web</code> arranca cuando la BD está lista; permite 2 réplicas sin conflicto de puertos</td></tr>
</tbody></table></div>
<div class="theory-table"><table><thead><tr><th>Problema</th><th>Solución</th></tr></thead><tbody>
<tr><td>Docker Desktop desde Microsoft Store falló (0x00000001)</td><td>Instalación con <code>winget install Docker.DockerDesktop</code></td></tr>
<tr><td>«WSL not installed»</td><td><code>wsl --install --no-distribution</code> y reinicio</td></tr>
<tr><td><code>pip install</code> no encontraba <code>requirements.txt</code></td><td>Abrir la carpeta interna que contiene <code>manage.py</code> (carpeta doble al descomprimir)</td></tr>
<tr><td>Django no conectaba con <code>localhost</code></td><td>En Compose cada servicio se resuelve por su nombre: <code>DB_HOST=db</code></td></tr>
<tr><td><code>web</code> arrancaba antes que PostgreSQL</td><td>Healthcheck <code>pg_isready</code> y <code>depends_on: service_healthy</code></td></tr>
<tr><td><code>--scale web=2</code> chocaba con el puerto 8000</td><td>Rango <code>8000-8001:8000</code></td></tr>
<tr><td>El <code>HEALTHCHECK</code> con <code>curl</code> no funciona</td><td>La imagen slim no incluye curl; se usó Python con <code>urllib</code></td></tr>
<tr><td><code>WORKER TIMEOUT</code> en los logs de web-2</td><td>Chrome abre una conexión de precarga sin petición y el worker síncrono la corta a los 30 s; se usaron workers <code>gthread</code></td></tr>
</tbody></table></div>
<div class="notice"><b>Conclusión.</b> El multi-stage build y el usuario no-root dan una imagen más ligera y segura; los healthchecks ordenan el arranque y detectan caídas; el escalado a 2 réplicas funcionó con cerca de 90 MiB por réplica y la misma base de datos. Separar servicios independientes en una red interna es la base de la arquitectura de microservicios de la práctica grupal.</div></section>
</div>`;

weeks[13].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>Esta semana pasé del concepto de API a entender cómo una aplicación real se fragmenta en servicios autónomos. La diferencia más clara entre monolito y microservicios no es técnica sino organizacional: cada servicio puede ser mantenido, desplegado y escalado por un equipo diferente.</p><h3>¿Cómo lo aprendí?</h3><p>Construir el docker-compose.yml con varios servicios conectados fue lo más revelador. Ver que un cambio en el Order Service no requiere reiniciar el Auth Service hizo tangible la ventaja del aislamiento.</p>`;
weeks[13].reflectionConfirmed = true;

// Semana 15: Exposición del Proyecto de Investigación.
weeks[14].theory = `<div class="hooks-theory">
<section class="lesson-block"><h3>Exposición del proyecto de investigación y responsabilidad social universitaria (RSU)</h3><p>La semana 15 se dedicó a la <strong>exposición del proyecto de investigación</strong>. No se introdujeron temas técnicos nuevos: el foco fue comunicar resultados, sustentar en equipo y reflexionar sobre el valor social de la solución. Cierra la Unidad II (Desarrollo Web Fullstack) y prepara la revisión de la semana 16.</p>
<p class="diagram-label">Diagrama · Tres dimensiones de la exposición</p><div class="hook-cards">
<div><b>Comunicación de resultados</b><span>Objetivos, metodología, hallazgos y conclusiones expuestos con claridad ante docente y compañeros.</span></div>
<div><b>Trabajo colaborativo</b><span>Aporte individual integrado en el producto grupal; sustentación conjunta de las decisiones técnicas.</span></div>
<div><b>Impacto social (RSU)</b><span>Valor que la solución aporta al contexto real para el que fue diseñada.</span></div></div></section>

<section class="lesson-block"><h3>De un problema real a una solución web</h3><p>El proyecto partió de un problema local verificable y siguió el ciclo completo del curso.</p>
<p class="diagram-label">Diagrama · Ruta del proyecto</p><div class="hook-flow"><span>Caso real<br>clínica en Huancayo</span><i>→</i><span>Requerimientos<br>14 RF · 7 RNF</span><i>→</i><span>Diseño<br>modelo y API REST</span><i>→</i><span>Implementación<br>Django + DRF</span><i>→</i><span>Pruebas<br>23 automatizadas</span><i>→</i><span>Exposición en vivo</span></div>
<div class="notice"><b>Criterio de la evaluación en vivo.</b> Registrar una consulta clínica, programar la siguiente vacuna y visualizarla en el calendario de alertas, en 10 minutos.</div></section>

<section class="lesson-block"><h3>Conceptos del curso que sustentan el proyecto</h3>
<p class="diagram-label">Diagrama · Del curso al proyecto</p><div class="hook-grid">
<div><code>Modelos y ORM</code><span>Nueve entidades con validadores (DNI, celular, fechas)</span></div>
<div><code>Serializadores DRF</code><span>Validan la entrada y definen el JSON; consulta y recetas anidadas</span></div>
<div><code>ViewSets y routers</code><span>CRUD por recurso y acciones personalizadas (aplicar, historial, agenda)</span></div>
<div><code>Autenticación y CSRF</code><span>Sesión + token; IsAuthenticated por defecto; token CSRF en el cliente</span></div>
<div><code>Throttling</code><span>Cartilla pública limitada a 20 consultas por minuto</span></div>
<div><code>Admin de Django</code><span>Catálogo de vacunas y acción masiva «marcar como aplicadas»</span></div></div></section>

<section class="lesson-block"><h3>Tecnología con propósito social</h3><p>La RSU conecta lo aprendido con una necesidad concreta: ayudar a los propietarios a conservar la cartilla de sus mascotas y a las clínicas a no perder refuerzos. Eso también implica proteger los datos personales (Ley N.° 29733) y distinguir los datos verificados de los supuestos del equipo.</p>
<div class="notice"><b>Idea clave.</b> Una buena solución no depende solo del código: depende de entender bien al usuario final y de comunicar el trabajo de forma clara.</div></section>
</div>`;

weeks[14].labHtml = `<div class="week15-lab">
<section class="lesson-block"><p class="eyebrow">CASO-15 · PRÁCTICA GRUPAL SEMANA 15</p><h3>VetCard Huancayo · Historia clínica veterinaria digital y recordatorio de vacunas</h3>
<p>Caso de estudio: <strong>Clínica Veterinaria Suricat's</strong> (Jr. Moquegua 650, Huancayo), que coordina historiales y recordatorios solo por teléfono y WhatsApp y declara más de 1500 mascotas atendidas. La clínica no participó: lo que no es público se modeló como supuesto del equipo y los datos de prueba son ficticios.</p>
<div class="actions"><a class="primary" href="assets/semana15-vetcard-informe.pdf" target="_blank" rel="noopener">Abrir informe final PDF ↗</a><a class="lesson-repo" href="assets/semana15-vetcard-presentacion.pdf" target="_blank" rel="noopener">Ver presentación PDF ↗</a></div></section>

<section class="lesson-block"><h3>Equipo y presentación</h3>
<div class="theory-table"><table><thead><tr><th>Integrante</th><th>Responsabilidades</th></tr></thead><tbody>
<tr><td>Chahuayo Martinez, Juan Carlos</td><td>Modelos, migraciones, serializadores, vistas y endpoints de la API; pruebas automatizadas; repositorio en GitHub</td></tr>
<tr><td>Vivanco Solano, Jackeline</td><td>Plantillas y JavaScript del frontend; calendario y cartilla pública; datos de demostración; redacción del caso de estudio</td></tr>
</tbody></table></div>
<p>La exposición grupal (6 de diciembre de 2026) siguió el guion de 10 minutos: problema y clínica del caso, tablero, nueva consulta con receta, programar vacuna, calendario, cartilla del propietario y cierre con la API.</p></section>

<section class="lesson-block"><h3>Problemática y requerimientos</h3>
<p class="diagram-label">Diagrama · Problema por actor</p><div class="hook-cards">
<div><b>Propietario</b><span>Pierde la cartilla física, no sabe cuándo toca la próxima dosis y no puede presentar el historial en otra clínica.</span></div>
<div><b>Clínica</b><span>Historia dispersa, sin lista diaria de refuerzos vencidos y agenda sin control de cruces.</span></div>
<div><b>Salud pública</b><span>Los refuerzos omitidos reducen la protección frente a parvovirus, moquillo y rabia.</span></div></div>
<p>Se definieron 14 requerimientos funcionales (RF01–RF14) y 7 no funcionales: seguridad, privacidad, integridad, usabilidad, rendimiento, mantenibilidad y portabilidad.</p>
<div class="theory-table"><table><thead><tr><th>Supuesto</th><th>Detalle</th></tr></thead><tbody>
<tr><td>S2</td><td>Atienden dos médicos veterinarios con agendas independientes (datos ficticios)</td></tr>
<tr><td>S3</td><td>Intervalos de refuerzo de demostración: 21 días en la serie de cachorro y 365 en el resto (configurables)</td></tr>
<tr><td>S4</td><td>Una dosis pasa a «próxima» cuando faltan 7 días o menos (<code>DIAS_ALERTA_PROXIMA</code>)</td></tr>
</tbody></table></div></section>

<section class="lesson-block"><h3>Diseño de la solución</h3>
<p class="diagram-label">Diagrama · Arquitectura en capas</p><div class="hook-flow"><span>Navegador<br>fetch + sesión</span><i>→</i><span>URLs</span><i>→</i><span>ViewSets</span><i>→</i><span>Serializadores</span><i>→</i><span>ORM / SQLite</span></div>
${figW('semana15-fig01', 1, 'Arquitectura de VetCard Huancayo.')}
<p>El modelo gira en torno a <code>Mascota</code>. <code>AplicacionVacuna</code> es una dosis concreta: mientras está «programada» funciona como recordatorio y, al aplicarse, se vuelve historial y genera la siguiente; así una sola tabla sirve a la ficha, la cartilla, las alertas y el calendario.</p>
${figW('semana15-fig02', 2, 'Modelo entidad-relación del sistema.')}
<div class="theory-table"><table><thead><tr><th>Regla de negocio</th><th>Implementación</th></tr></thead><tbody>
<tr><td>Estado de alerta: vencida, próxima (≤ 7 días) o programada</td><td><code>estado_alerta()</code> en models.py</td></tr>
<tr><td>Refuerzo automático: fecha aplicada + intervalo de la vacuna</td><td><code>AplicacionVacuna.aplicar()</code></td></tr>
<tr><td>Vacuna acorde a la especie de la mascota</td><td><code>AplicacionVacunaSerializer.validate()</code></td></tr>
<tr><td>Sin cruces de agenda por veterinario</td><td><code>Cita.clean()</code> invocado desde la API</td></tr>
<tr><td>El peso de la consulta actualiza la ficha</td><td><code>ConsultaSerializer.create()</code></td></tr>
<tr><td>Código de cartilla VC-AAAA-NNNN</td><td><code>Mascota.save()</code></td></tr>
<tr><td>Cartilla pública sin diagnósticos ni contacto</td><td><code>CartillaPublicaSerializer</code></td></tr>
</tbody></table></div>
<div class="theory-table"><table><thead><tr><th>Método</th><th>Ruta</th><th>Descripción</th></tr></thead><tbody>
<tr><td>GET, POST</td><td><code>/api/mascotas/?search=</code></td><td>Lista y registra mascotas; busca por nombre, código, DNI o apellido</td></tr>
<tr><td>GET</td><td><code>/api/mascotas/{id}/historial/</code></td><td>Ficha integral con consultas, recetas, vacunas y desparasitaciones</td></tr>
<tr><td>POST</td><td><code>/api/consultas/</code></td><td>Registra una consulta con recetas anidadas</td></tr>
<tr><td>POST</td><td><code>/api/aplicaciones/</code></td><td>Programa una vacuna</td></tr>
<tr><td>POST</td><td><code>/api/aplicaciones/{id}/aplicar/</code></td><td>Marca la dosis como aplicada y devuelve el refuerzo generado</td></tr>
<tr><td>GET</td><td><code>/api/alertas/?dias=30</code></td><td>Refuerzos pendientes con resumen por estado</td></tr>
<tr><td>GET</td><td><code>/api/calendario/?desde=&amp;hasta=</code></td><td>Eventos de vacunas, desparasitaciones y citas</td></tr>
<tr><td>GET, POST</td><td><code>/api/citas/</code></td><td>Agenda; rechaza cruces de horario</td></tr>
<tr><td>GET</td><td><code>/api/cartilla/{codigo}/?dni=</code></td><td>Cartilla digital pública (sin autenticación)</td></tr>
</tbody></table></div>
<div class="notice"><b>Herramientas.</b> Python 3.11+, Django 5.2 LTS, Django REST Framework 3.16, SQLite en desarrollo, HTML/CSS/JavaScript sin frameworks ni CDN, VS Code, Git y GitHub (rama main).</div></section>

<section class="lesson-block"><h3>Guía de implementación (11 pasos)</h3>
<p class="diagram-label">Diagrama · De cero a la entrega</p><div class="hook-grid">
<div><code>Paso 1</code><span>Entorno virtual, dependencias, proyecto <code>config</code> y app <code>clinica</code></span></div>
<div><code>Paso 2</code><span>settings.py: zona horaria de Lima, DRF con sesión y token, IsAuthenticated, throttle 20/min</span></div>
<div><code>Paso 3</code><span>Nueve modelos con validadores; <code>estado_alerta()</code>, <code>aplicar()</code> y <code>Cita.clean()</code></span></div>
<div><code>Paso 4</code><span>Migraciones y admin con filtros, recetas en línea y acción masiva</span></div>
<div><code>Paso 5</code><span>Serializadores; consulta con recetas anidadas en transacción</span></div>
<div><code>Paso 6</code><span>ViewSets, acciones <code>@action</code> y vistas <code>@api_view</code> (alertas, calendario, resumen)</span></div>
<div><code>Paso 7</code><span>DefaultRouter y rutas manuales de vistas y páginas</span></div>
<div><code>Paso 8</code><span>Comando <code>cargar_demo</code> con fechas relativas al día de ejecución</span></div>
<div><code>Paso 9</code><span>Plantillas Django + JavaScript (<code>api.js</code> con CSRF, <code>ui.js</code> con modales y toasts)</span></div>
<div><code>Paso 10</code><span>23 pruebas con <code>python manage.py test clinica</code></span></div>
<div><code>Paso 11</code><span>runserver, Git y GitHub (<code>.env.example</code>, .gitignore)</span></div></div>
<pre><code>python -m venv venv
venv\\Scripts\\activate
pip install "Django&gt;=5.2,&lt;5.3" "djangorestframework&gt;=3.16" "segno&gt;=1.6"
django-admin startproject config .
python manage.py startapp clinica
python manage.py makemigrations clinica
python manage.py migrate
python manage.py cargar_demo --reset
python manage.py runserver</code></pre>
<pre><code>def estado_alerta(fecha):
    hoy = timezone.localdate()
    if fecha &lt; hoy:
        return "vencida"
    if fecha &lt;= hoy + timedelta(days=settings.DIAS_ALERTA_PROXIMA):
        return "proxima"
    return "programada"

def aplicar(self, fecha=None, lote="", veterinario=None):
    self.estado = self.Estado.APLICADA
    self.fecha_aplicada = fecha or timezone.localdate()
    self.save()
    if self.vacuna.intervalo_refuerzo_dias:
        AplicacionVacuna.objects.create(
            mascota=self.mascota, vacuna=self.vacuna,
            fecha_programada=self.fecha_aplicada
                + timedelta(days=self.vacuna.intervalo_refuerzo_dias),
            observaciones="Refuerzo generado automáticamente")</code></pre></section>

<section class="lesson-block"><h3>Resultados 1: acceso, panel y pacientes</h3><p>El personal ingresa con usuario y contraseña. El panel muestra cuatro indicadores, la tabla de refuerzos por atender con filtros, el aviso por WhatsApp y la exportación a Excel, además de las citas del día y el porcentaje de pacientes sin dosis vencidas.</p>
${figW('semana15-fig03', 3, 'Inicio de sesión del personal de la clínica.')}
${figW('semana15-fig04', 4, 'Panel con indicadores, refuerzos por atender, citas del día y cobertura de vacunación.')}
<p>El listado se filtra por especie y texto; el buscador global se abre con la tecla «/» y sugiere pacientes mientras se escribe. Al registrar un paciente, los errores aparecen debajo de cada campo.</p>
${figW('semana15-fig05', 5, 'Listado de pacientes con filtro por especie y estado de vacunación.')}
${figW('semana15-fig06', 6, 'Buscador global con sugerencias de pacientes.')}
${figW('semana15-fig07', 7, 'Registro de un nuevo paciente con validación por campo (DNI incompleto).')}</section>

<section class="lesson-block"><h3>Resultados 2: ficha, consulta y vacunas</h3><p>La ficha reúne los datos de la mascota, el código QR de su cartilla, la línea de tiempo de consultas con recetas, el gráfico de peso, los próximos refuerzos y los datos del propietario con accesos a WhatsApp y llamada.</p>
${figW('semana15-fig08', 8, 'Ficha integral con línea de tiempo de consultas, código QR y gráfico de peso.')}
<p>«Nueva consulta» abre un formulario con signos vitales, diagnóstico, tratamiento y una receta de uno o más medicamentos; «Programar vacuna» lista solo las vacunas de la especie del paciente.</p>
${figW('semana15-fig09', 9, 'Formulario de registro de consulta clínica con receta.')}
${figW('semana15-fig10', 10, 'Programación de la siguiente vacuna.')}
<p>Para registrar la dosis se usa un formulario propio con fecha, lote y veterinario que anticipa el siguiente refuerzo; las dosis programadas pueden cancelarse tras una confirmación.</p>
${figW('semana15-fig11', 11, 'Formulario para registrar la dosis aplicada con lote y veterinario.')}
${figW('semana15-fig12', 12, 'Dosis registrada y siguiente refuerzo programado automáticamente.')}
${figW('semana15-fig13', 13, 'Confirmación propia antes de cancelar una dosis programada.')}
<div class="notice"><b>Sin ventanas del navegador.</b> Formularios, avisos y confirmaciones son componentes propios (modales, toasts y confirmaciones con promesa), no <code>alert()</code>, <code>prompt()</code> ni <code>confirm()</code>.</div></section>

<section class="lesson-block"><h3>Resultados 3: receta, calendario y agenda</h3><p>Cada consulta genera una receta imprimible con datos del paciente, diagnóstico, medicamentos y línea de firma. El calendario mensual colorea los eventos: rojo vencidas, ámbar próximas, azul programadas, verde aplicadas y morado citas.</p>
${figW('semana15-fig14', 14, 'Receta imprimible generada desde la consulta.')}
${figW('semana15-fig15', 15, 'Calendario mensual con el detalle del día seleccionado.')}
<p>La agenda muestra las citas del día por veterinario; si una cita se superpone con otra, la API la rechaza y el mensaje aparece en una notificación. Las citas pueden marcarse como atendidas o canceladas con confirmación previa.</p>
${figW('semana15-fig16', 16, 'Rechazo de una cita que se cruza con otra del mismo veterinario.')}
${figW('semana15-fig17', 17, 'Confirmación para marcar una cita como atendida.')}</section>

<section class="lesson-block"><h3>Resultados 4: cartilla pública, API y pruebas</h3><p>El propietario ingresa el código de cartilla y su DNI (o escanea el QR) y ve vacunas, desparasitaciones y dosis pendientes. Si el DNI no corresponde, no se muestra ningún dato.</p>
${figW('semana15-fig18', 18, 'Cartilla digital de vacunación consultada por el propietario.')}
${figW('semana15-fig19', 19, 'Consulta de cartilla rechazada por DNI incorrecto.')}
<p>La API navegable de DRF permite probar los endpoints desde el navegador y el panel de administración mantiene el catálogo de vacunas y las acciones masivas.</p>
${figW('semana15-fig20', 20, 'Respuesta del endpoint /api/alertas/ en la API navegable.')}
${figW('semana15-fig21', 21, 'Panel de administración de aplicaciones de vacunas.')}
<div class="theory-table"><table><thead><tr><th>Grupo</th><th>N.°</th><th>Qué verifica</th></tr></thead><tbody>
<tr><td>Seguridad</td><td>2</td><td>La API exige autenticación; las páginas redirigen al inicio de sesión</td></tr>
<tr><td>Mascotas</td><td>4</td><td>Código autogenerado; rechazo de nacimiento futuro y DNI inválido; búsqueda por DNI</td></tr>
<tr><td>Consultas</td><td>3</td><td>Registro con receta y peso; temperatura fuera de rango sin guardado parcial; historial</td></tr>
<tr><td>Vacunas</td><td>4</td><td>Programación en alertas y calendario; rechazo por especie; estados; refuerzo automático</td></tr>
<tr><td>Agenda</td><td>2</td><td>Rechazo de cruces; agenda del día</td></tr>
<tr><td>Cartilla</td><td>2</td><td>Acceso con DNI correcto sin datos sensibles; rechazo con DNI incorrecto</td></tr>
<tr><td>Complementarias</td><td>6</td><td>CSV, QR, receta con sesión, cancelación, filtro de citas y carga de páginas</td></tr>
</tbody></table></div>
${figW('semana15-fig22', 22, 'Ejecución de las 23 pruebas automatizadas: todas finalizaron correctamente.')}</section>

<section class="lesson-block"><h3>Guion de la evaluación en vivo (10 minutos)</h3>
<div class="theory-table"><table><thead><tr><th>Tiempo</th><th>Acción en pantalla</th></tr></thead><tbody>
<tr><td>0:00–1:00</td><td>Portada: problema y clínica del caso</td></tr>
<tr><td>1:00–2:00</td><td>Iniciar sesión y mostrar el tablero</td></tr>
<tr><td>2:00–4:30</td><td>Pacientes → «Nueva consulta» con receta → Guardar</td></tr>
<tr><td>4:30–6:00</td><td>«Programar vacuna»: elegir vacuna y fecha</td></tr>
<tr><td>6:00–7:30</td><td>Calendario: la vacuna aparece en ámbar; detalle del día</td></tr>
<tr><td>7:30–8:30</td><td>Cartilla pública con código y DNI (o QR)</td></tr>
<tr><td>8:30–9:30</td><td>Aplicar una dosis vencida (lote y refuerzo automático) y botón WhatsApp</td></tr>
<tr><td>9:30–10:00</td><td>Cierre: beneficios, mejoras futuras y preguntas</td></tr>
</tbody></table></div>
<div class="notice"><b>Antes de exponer.</b> Ejecutar <code>cargar_demo --reset</code> el mismo día, iniciar el servidor, dejar abiertas la pestaña del tablero y la cartilla en ventana privada, usar zoom al 110 %, tener capturas o un video de respaldo y ensayar dos veces con cronómetro.</div></section>

<section class="lesson-block"><h3>Conclusiones y trabajo futuro</h3>
<ul>
<li>La información pública de la clínica permitió fundamentar el caso en una realidad local: su oferta de vacunación, su volumen de pacientes y la ausencia de seguimiento digital.</li>
<li>Modelar cada dosis como <code>AplicacionVacuna</code> hizo que una sola tabla sirviera de historial, recordatorio y fuente del calendario, la cartilla y las alertas.</li>
<li>Django REST Framework dio una API coherente con poco código: ViewSets y router para el CRUD, serializadores para las validaciones y acciones para la lógica de negocio.</li>
<li>La cartilla pública con código y DNI, limitación de solicitudes y campos mínimos equilibra comodidad y protección de datos (Ley N.° 29733).</li>
<li>Las 23 pruebas y los datos con fechas relativas hacen reproducible el flujo de la evaluación.</li>
</ul>
<div class="notice"><b>Trabajo futuro.</b> Enviar recordatorios automáticos con WhatsApp Business o SMS mediante una tarea diaria sobre <code>/api/alertas/</code>; imprimir el QR en un carné; desplegar con PostgreSQL, HTTPS y <code>DEBUG=False</code>; definir roles (veterinario, recepción) con auditoría; y validar el prototipo con personal de una clínica real.</div></section>
</div>`;

weeks[14].reflectionHtml = `<h3>¿Qué aprendí?</h3><p>El desarrollo del CASO-15 "VetCard Huancayo" nos permitió aplicar de forma práctica lo aprendido durante el curso de Desarrollo de Aplicaciones Web, llevando un problema cotidiano y real —la pérdida de cartillas físicas de vacunación y la falta de seguimiento de refuerzos en clínicas veterinarias— a una solución tecnológica concreta: una historia clínica digital con recordatorios automáticos.</p><h3>¿Cómo lo aprendí?</h3><p>Mi aporte dentro del equipo se centró en la interfaz de usuario: la plantilla base, el panel de alertas, la ficha integral de pacientes, el calendario, la cartilla pública y la carga de datos de demostración. Coordiné la integración de mi parte con el backend desarrollado por mi compañero mediante Git, trabajando con ramas separadas y un historial de commits ordenado que documentara el progreso de cada uno. Esto reforzó no solo mis conocimientos técnicos en Django y consumo de APIs REST, sino también la importancia de un buen control de versiones y de la comunicación constante en un trabajo en equipo.</p><p>En conjunto, el proyecto nos deja claro que una buena solución no depende solo del código, sino también de entender bien el problema del usuario final —en este caso, dueños de mascotas y personal veterinario— y de comunicar ese trabajo de forma clara y concreta.</p>`;
weeks[14].reflectionConfirmed = true;


weeks[7].theory = `
<div class="hooks-theory">
<section class="lesson-block">
<p class="eyebrow">Semana 8</p>
<h3>Consolidado y Retroalimentación</h3>
<p>Esta semana no se introdujeron temas nuevos. Se dedicó a la revisión de la evaluación de logro, la retroalimentación de resultados y el reforzamiento de los conceptos vistos en las semanas anteriores.</p>
<p class="diagram-label">Diagrama · Ciclo de consolidación</p>
<div class="hook-flow"><span>Evaluación de logro</span><i>→</i><span>Retroalimentación</span><i>→</i><span>Identificar puntos débiles</span><i>→</i><span>Reforzamiento</span></div>
</section>
<section class="lesson-block">
<h3>Qué se trabajó</h3>
<div class="hook-cards">
<div><strong>Revisión</strong><span>Resultados de la evaluación de logro de las semanas 1 a 7.</span></div>
<div><strong>Retroalimentación</strong><span>Correcciones y observaciones del docente sobre cada tema.</span></div>
<div><strong>Reforzamiento</strong><span>Repaso de HTML, CSS, JavaScript y diseño responsive antes de la segunda mitad.</span></div>
</div>
<div class="notice"><strong>Semana de pausa:</strong> no hay laboratorio nuevo; sirve de puente hacia la segunda mitad del curso (servidores, Python, bases de datos y arquitectura).</div>
</section>
</div>
`;
