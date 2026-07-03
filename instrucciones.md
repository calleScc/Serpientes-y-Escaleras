En esta página web ya desarrollada utilizando HTML, CSS y JavaScript puro. NO quiero que rediseñes la página ni cambies la estructura visual existente. Mantén todos los colores, estilos, animaciones, tipografías, imágenes y el diseño exactamente igual.

Tu única tarea es añadir funciones de accesibilidad para personas con discapacidad visual, procurando que el código sea limpio, organizado y bien comentado.

Implementa exactamente las siguientes funcionalidades:

1. Mensaje de bienvenida por voz al abrir la página

Cuando el usuario ingrese por primera vez al sitio, el navegador debe reproducir automáticamente un mensaje utilizando la API SpeechSynthesis.

El mensaje debe decir:

"Bienvenido al proyecto Serpiente Sonora. Esta página presenta un juego educativo diseñado para personas con discapacidad visual. Puedes navegar utilizando el teclado o el mouse."

Debe ejecutarse únicamente una vez al cargar la página.

El idioma de la voz debe ser español.

Si el navegador bloquea la reproducción automática, espera a la primera interacción del usuario (clic o tecla) para reproducir el mensaje.

2. Botón "Escuchar la página"

Agregar un botón visible con un ícono de audio y el texto:

🔊 Escuchar la página

Al presionarlo, debe leerse todo el contenido importante de la página mediante SpeechSynthesis.

Debe leer únicamente la información relevante:

título principal
descripción
objetivo del proyecto
reglas
instrucciones
información importante

No debe leer código, menús internos, clases CSS ni contenido oculto.

Mientras la lectura esté en curso:

deshabilitar el botón
mostrar visualmente que está leyendo

Al finalizar, volver al estado normal.

Si el usuario vuelve a presionar el botón, la lectura debe reiniciarse desde el inicio.

3. Cada botón debe hablar

Todos los elementos interactivos deben anunciarse por voz cuando:

reciben foco mediante TAB
el usuario hace clic
el usuario los activa con ENTER

Ejemplos:

Si el botón dice:

Inicio

la voz debe decir:

"Botón Inicio."

Si dice:

Reglas

debe decir:

"Botón Reglas."

Si dice:

Proyecto

debe decir:

"Botón Proyecto."

Esto debe funcionar para:

botones
enlaces
tarjetas clicables
iconos interactivos
menús
cualquier elemento navegable

No repetir varias veces la misma voz si el foco permanece en el mismo elemento.

4. Sonidos de interacción

Agregar efectos de sonido suaves y profesionales.

Eventos:

Click:
reproducir un sonido corto.

Moverse entre botones con TAB:
otro sonido corto.

Acción correcta:
un sonido positivo.

Error:
un sonido de advertencia.

No usar sonidos fuertes.

Permitir silenciarlos fácilmente desde una variable o configuración.

Los sonidos no deben superponerse.

5. Navegación completa mediante teclado

Toda la página debe ser completamente navegable usando únicamente el teclado.

Implementar correctamente:

TAB

SHIFT + TAB

ENTER

ESPACIO

Las flechas únicamente donde tenga sentido.

Todos los elementos interactivos deben mostrar un indicador visible de foco.

El orden del TAB debe ser lógico de arriba hacia abajo.

Agregar atributos de accesibilidad como:

aria-label

role

tabindex

cuando sean necesarios.

No romper la navegación existente.

6. Mini juego sonoro

Agregar una nueva sección llamada:

"Juego Sonoro"

Debe contener un botón:

"Iniciar juego"

Cuando se presione:

La voz dice:

"Encuentra la dirección correcta utilizando las flechas del teclado."

Luego escoger aleatoriamente una dirección:

Arriba

Abajo

Izquierda

Derecha

La voz dirá únicamente una.

Ejemplo:

"La dirección correcta es izquierda."

El usuario deberá presionar la flecha correspondiente.

Si acierta:

reproducir un sonido positivo

y decir:

"Correcto."

Después generar otra dirección.

Si falla:

reproducir sonido de error

y decir:

"Incorrecto. Inténtalo nuevamente."

Mostrar además un contador:

Aciertos

Errores

Intentos

Agregar un botón:

"Reiniciar juego"

Todo debe hacerse únicamente con JavaScript.

No utilizar librerías externas.

7. Código limpio

Separar el código en funciones.

Evitar duplicación.

Usar nombres descriptivos.

Comentar las funciones importantes.

Mantener un código fácil de mantener.

8. Compatibilidad

Debe funcionar correctamente en:

Google Chrome

Microsoft Edge

Opera

Firefox (si alguna API no es compatible, degradar elegantemente).

9. Restricciones importantes

NO cambiar el diseño existente.

NO eliminar ninguna sección.

NO modificar colores.

NO modificar tipografías.

NO modificar animaciones.

NO mover elementos.

NO cambiar nombres de clases.

NO cambiar IDs existentes.

NO romper el CSS.

NO instalar frameworks.

NO usar React.

NO usar Vue.

NO usar Angular.

NO usar Bootstrap.

NO usar dependencias externas.

Todo debe realizarse únicamente con:

HTML
CSS
JavaScript puro
10. Resultado esperado

Quiero que la página conserve exactamente el mismo aspecto visual, pero ahora sea accesible para personas con discapacidad visual mediante voz, sonidos, navegación por teclado y un pequeño juego sonoro interactivo.

Antes de modificar cualquier archivo, analiza la estructura existente para integrar estas funcionalidades sin afectar el funcionamiento actual de la página. Si necesitas agregar archivos, utiliza nombres claros como accessibility.js y sounds.js, manteniendo el proyecto organizado.