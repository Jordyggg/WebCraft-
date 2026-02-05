# Contribuir a WebCraft

¡Gracias por tu interés en contribuir a WebCraft! Este documento te guiará a través del proceso.

## Cómo Contribuir

### Reportar Bugs

Si encuentras un bug, por favor abre un issue con:
- Descripción clara del problema
- Pasos para reproducirlo
- Comportamiento esperado vs. actual
- Screenshots si es aplicable
- Tu entorno (navegador, OS)

### Sugerir Nuevas Características

Para sugerir una nueva característica:
1. Revisa los issues existentes para evitar duplicados
2. Abre un nuevo issue describiendo:
   - El problema que resuelve
   - Cómo debería funcionar
   - Alternativas que consideraste

### Pull Requests

1. **Fork el repositorio**
2. **Crea una rama** para tu característica:
   ```bash
   git checkout -b feature/nombre-caracteristica
   ```
3. **Haz tus cambios** siguiendo las guías de estilo
4. **Prueba tus cambios** exhaustivamente
5. **Commit con mensajes claros**:
   ```bash
   git commit -m "Add: nueva característica X"
   ```
6. **Push a tu fork**:
   ```bash
   git push origin feature/nombre-caracteristica
   ```
7. **Abre un Pull Request** con:
   - Descripción clara de los cambios
   - Referencias a issues relacionados
   - Screenshots si aplica

## Guías de Estilo

### JavaScript
- Usa ES6+ features
- Nombres de variables descriptivos en camelCase
- Funciones documentadas con JSDoc cuando sea necesario
- Mantén funciones pequeñas y enfocadas

### CSS
- Usa CSS custom properties (variables)
- Nombres de clases en kebab-case
- Prefija clases de componentes con `wc-`
- Agrupa propiedades relacionadas

### HTML
- Markup semántico
- Atributos en orden alfabético
- Indentación consistente (2 espacios)

### Commits
Usa prefijos descriptivos:
- `Add:` para nuevas características
- `Fix:` para correcciones de bugs
- `Update:` para mejoras
- `Refactor:` para refactorización
- `Docs:` para documentación
- `Style:` para cambios de formato

## Proceso de Revisión

1. Un mantenedor revisará tu PR
2. Puede solicitar cambios o aclaraciones
3. Una vez aprobado, se hará merge
4. Tu contribución será reconocida en el README

## Código de Conducta

- Sé respetuoso y profesional
- Acepta críticas constructivas
- Enfócate en lo mejor para el proyecto
- Ayuda a crear un ambiente acogedor

## Preguntas

Si tienes preguntas, abre un issue con la etiqueta `question`.

¡Gracias por contribuir! 🎉
