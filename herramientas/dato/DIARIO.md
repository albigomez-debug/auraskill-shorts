# Datos curiosos gritones: tanda diaria de 5 (para Claude)

> **REGLA NUEVA (Hugo, 14/12): SIN palabrotas ni tacos de ningún tipo. Esto anula cualquier mención a "tacos suaves" en el prompt de la tarea diaria.**

Hugo (habla español) quiere 5 shorts nuevos al día en YouTube, gratis y rápido. Trabaja en la rama `claude/project-thread-pedgbi` del repo albigomez-debug/auraskill-shorts.

## Pasos
1. `git pull`. Elige 5 datos curiosos REALES y verificables que NO estén en `herramientas/dato/temas_usados.txt` (temas de mucha audiencia: historia absurda, récords, animales, comida, deporte; evita muertes masivas y temas trágicos).
2. Para cada uno crea `animados/<slug>/texto.txt` (slug corto, minúsculas, sin acentos, que no exista). Formato (copia el estilo de animados/oreja/texto.txt):
   - 7-9 líneas, ~40 s. Cada línea empieza con etiqueta gritada: gancho `{+38% +16Hz !}`, resto `{+34% +12Hz !}` o `{+32% +10Hz !}`.
   - Línea 1 = gancho LIMPIO. SIN palabrotas ni tacos de ningún tipo en todo el guion (nada de joder, coño, hostia ni similares; Hugo, 14/12). Sigue gritón y gamberro, pero limpio.
   - Penúltima = bucle ("¡Por eso ...!" repitiendo el gancho). Última SIEMPRE: `{+28% +10Hz} Y si te ha gustado, dale like y suscríbete para más datos curiosos.`
   - Evita repetir la palabra clave de una toma (ver specs) antes de que empiece esa toma.
3. Commit + push, y lanza la voz de las 5 a la vez: `gh api -X POST repos/albigomez-debug/auraskill-shorts/actions/workflows/voz.yml/dispatches -f ref=claude/project-thread-pedgbi -f "inputs[carpeta]=animados/<slug>"`.
4. Mientras, escribe `herramientas/dato/specs/<slug>.py` (copia el formato de specs/oreja.py y specs/pulpo.py): mark MUY corto (≤10 caracteres, si no se corta; el subtítulo puede ser más largo), yt (titulo con emoji y #shorts, descripcion con Fuente y línea de suscripción, hashtags), y una toma por línea del guion (la primera sin "k", las demás con "k" = primera palabra distintiva de esa línea; el CTA lo añade solo).
   - sets: plaza, mar, sala, campo, calle, acuario, egipto, roma, titanic. cam: M (normal), W (amplio), C (cerca), U (contrapicado).
   - personajes "p" (ver ROLES en motor/world.ts): senor, senora, nina, ingles, capitan, espanol, lezo, marinero, lord, rey, medico, einstein, viejo, sovietico, ejecutivo, lotito, panadero, rico, rica, vendedor, ciclista, ciclista2, fan, romano, romana, emperador, soldado, aleman, futbol, presi, boticario, pintor, egipcio. Puedes añadir roles nuevos en motor/world.ts.
   - dibujos "d" (motor/draws.ts): bub, txt, sign, doc, news, coin, bottle, medal, flag(es/de/fr/uk/su/us/nl), heart, ex, q, fire, smoke, burst, plane, car, label, apple, barrel, jug, dog, pigeon, jar(ear/brain/pis), ear, brain, sub, can, bike, cart, tv, coffin, plaque, banana, egg, bread, chair, glass, iceberg, tomato, pill, ketchup, toilet, nail, train, stick, pot, box, octopus, ball, cup, mummy, skull, powder, tube, pyramid. Puedes añadir dibujos nuevos (canvas 2D con Pen: poly, ell, line, band).
   - Personajes x entre -1.4 y 1.4, z≈1; textos y≈2.6-3.3; "from"/"to"/"at"/"fall" = palabra del guion ("palabra", "palabra@2", "palabra+6").
5. Cuando estén las voces (git pull; existen animados/<slug>/voz.mp3): `pip install -q numpy scipy pillow`, y desde `animados/`: `python3 ../herramientas/dato/mkdato.py <slug>` para cada uno. Si falla por una palabra que no encuentra, corrige la spec.
6. (Opcional, si hay tiempo) stills: `cd animados/pimpin49-remotion && npm ci` y luego ver una imagen por toma con `npx remotion still ... --browser-executable=/opt/pw-browsers/chromium --scale=0.2 --gl=swangle` desde cada <slug>-remotion con node_modules enlazado (borra los enlaces antes de hacer commit: git no los ignora).
7. Añade los 5 a temas_usados.txt, commit + push (sin node_modules), y lanza el render: `gh api -X POST .../actions/workflows/animado.yml/dispatches -f ref=claude/project-thread-pedgbi -f "inputs[proyecto]=<slug>-remotion" -f "inputs[composicion]=<Slug con mayúscula inicial>"`. Tarda ~1-2 h para los 5.
8. Cuando acaben (render/final.mp4 tras git pull): copia cada mp4 a `/mnt/project-files/datos-gritones/<slug>.mp4` si esa carpeta existe, y programa uno a uno con `bash herramientas/dato/cola.sh <slug> <hora ISO UTC> ...` a horas de México (audiencia Latam): 18:00, 19:30, 21:00, 23:00 UTC y 01:00 UTC del día siguiente. Cuota YouTube ~6 subidas/día (se reinicia 08:00 UTC): no subas más de 5 al día.
9. Comprueba render/youtube.txt de cada uno y deja los enlaces en el resumen final. Si un render falla, relánzalo una vez.
