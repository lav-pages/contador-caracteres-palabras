# Plan: Contador de caracteres y palabras

## Objetivo
Permitir pegar o escribir texto y ver al instante:
- Número de caracteres (con y sin espacios)
- Número de palabras
- Número de líneas

## Alcance MVP (una sola página)
- Un área de texto principal.
- Tarjetas de métricas en tiempo real.
- Botón para limpiar contenido.
- Diseño responsive básico.

## Flujo de usuario (1 paso)
1. El usuario pega/escribe texto.
2. Ve métricas actualizadas automáticamente.

## Requisitos funcionales
- Conteo en tiempo real sin recarga.
- Soporte para texto largo.
- Manejo correcto de múltiples espacios y saltos de línea.

## Requisitos no funcionales
- Respuesta visual inmediata (<100ms en textos comunes).
- Sin dependencias pesadas.
- Accesibilidad básica (labels y contraste).

## Implementación sugerida
- HTML + CSS + JavaScript vanilla.
- Lógica:
  - `charsConEspacios = texto.length`
  - `charsSinEspacios = texto.replace(/\s/g, '').length`
  - `palabras = texto.trim() ? texto.trim().split(/\s+/).length : 0`
  - `lineas = texto.length ? texto.split(/\r\n|\r|\n/).length : 0`

## Criterios de aceptación
- Al pegar un párrafo, todas las métricas cambian de inmediato.
- Si el texto está vacío, todos los contadores muestran `0`.
- Funciona correctamente en móvil y escritorio.

## Tareas de ejecución
1. Maquetar layout de una sola página.
2. Implementar cálculo de métricas.
3. Conectar eventos de `input`.
4. Agregar botón de limpiar.
5. Probar casos límite (vacío, espacios, saltos de línea, texto largo).
