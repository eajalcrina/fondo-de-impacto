# Traspaso del rediseño de fondodeimpacto.pe

Actualizado el 29-dic-2026 (hora de Bogotá).

## Estado

- El rediseño completo (español e inglés) está publicado en producción desde el 7-dic-2026. Se comprobó en vivo que /en sale con `lang="en"`, que /llms.txt y /og.jpg responden 200 y que una ruta inexistente responde 404.
- Último ciclo publicado: auditoría de rapidez, UX, SEO y GEO, más ajustes de celular (cifras, botones largos, formulario del buscador, titulares a 360 px y áreas táctiles de 44 px).
- QA al cierre: lint limpio, 20 pruebas pasan, contraste, alineación e imágenes para compartir sin fallas, celular a 360 y 393 px sin desbordes (solo los falsos positivos del texto oculto del menú).
- Las reglas de diseño y de texto del sitio están en `docs/reglas-diseno.md`.

## Ramas

| Rama | Estado |
|---|---|
| `main` | Producción. Cada push despliega a Vercel con `.github/workflows/deploy-production.yml`. Tiene un commit posterior a esta sesión: `c8d9e8a` (sección /preguntas, 28-dic-2026, de otra sesión). |
| `claude/friendly-thompson-fb9fwc` | Rama de trabajo de esta sesión. Contiene todo lo publicado hasta `8d6f8a2` más este archivo. No tiene todavía el commit `c8d9e8a` de main: antes de seguir, traer main con `git merge origin/main`. |
| `claude/fervent-bardeen-jdut0r` | Enlaces a lorenzoortiz.co/trayectoria. Ya está en main. |
| `rediseno-2026` | Ya está en main. |
| `claude/analyze-project-1pCKS`, `claude/fix-mobile-menu-overlay`, `claude/fix-mobile-tablet-layout-gkq0c`, `claude/redesign-existing-projects-3RXXb`, `claude/soften-stepper-line` | De abril y mayo de 2026, sobre el diseño anterior. No están en main y el rediseño las dejó obsoletas. |

## Cómo publicar

1. Trabajar en la rama de trabajo y revisar en local con `npx next build` y `npx next start`.
2. Publicar solo cuando el dueño diga «publica»: comprobar que main es ancestro de la rama y hacer `git push origin HEAD:main`.
3. Verificar en producción con un marcador que solo exista en la versión nueva. Si no aparece en 5 minutos, revisar la corrida de GitHub Actions.
4. Plan gratuito de Vercel: un despliegue por ciclo cerrado. `vercel.json` apaga las vistas previas de `main` y `claude/*`. Si sale `api-deployments-free-per-day`, no reintentar en bucle.

## Variables (solo nombres)

En Vercel (producción):

- `BREVO_API_KEY`
- `BREVO_LIST_ID`
- `EMAIL_FROM`
- `EMAIL_NOTIFY`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_SHEET_ID`
- `NEXT_PUBLIC_GTM_ID`

En GitHub Actions (entorno de despliegue, solo acepta `main`):

- Secreto `VERCEL_TOKEN`
- `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID`, escritos en el workflow

La plantilla está en `.env.example`.

## Pendientes

Decisiones del dueño:

1. Geografía de cada producto: Perú o América Latina.
2. Relación entre Redesign Ventures SAC y Redesign Lab, para nombrarla igual en el sitio.
3. Página de LinkedIn de la empresa: se quitó del `sameAs` de los datos estructurados porque no se pudo confirmar. Volver a ponerla en `lib/jsonld.ts` cuando se confirme la URL.
4. El precio anticipado del Bootcamp vence el 15-dic-2026: actualizar el bloque y `lib/site.ts` (`cohorte`, `precioUSD`).
5. Relación del fondo con cada organización de los logos.
6. Fuentes de los logros del equipo.
7. «Fondos» o «fuentes»: unificar el término en todo el sitio.

Técnicos:

- Imágenes para compartir por página (hoy hay una por idioma: `public/og.jpg` y `public/og-en.jpg`).
- Centralizar las cifras del sitio en constantes de `SITE`.
- `personaSchema` en `lib/site.ts` quedó sin uso: los datos estructurados de personas salen de `lib/jsonld.ts`.
- La página 404 devuelve en el HTML del servidor el esqueleto de error de Next 14. En el navegador se ve bien en cada idioma, con estado 404 y noindex.

## Tareas programadas

Ninguna tarea programada de la cuenta apunta a esta sesión ni a este repositorio, así que mover la sesión no rompe ninguna.

## Fuera de GitHub

Se perdieron con el cambio de contenedor y no están en el repositorio:

- El generador de las imágenes para compartir (`og.cjs`). Escribía PNG, que luego se pasaban a JPG con PIL.
- La lista de 17 rutas para el QA (`rutas2.txt`).
- Los scripts de revisión de bordes a 360 px.

Los scripts de QA están en el plugin `rediseno-web`, no en este repositorio.
