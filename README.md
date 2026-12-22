# Koine

App de campaña para Nuevo León 2027. Al abrirla se elige municipio, distrito local o todo el estado y carga secciones, resultados de 2024, recorridos, casillas y calles de ese territorio. No trae candidato ni partido.

- `main`: sitio publicado (GitHub Pages).
- `fuente`: código. `python3 build.py` arma `out/site/`. Los paquetes por territorio (`datos/*.js`) son los de `main/datos`; se generan con `herramientas/`.

Lo capturado se guarda en cada teléfono (`koine_<territorio>`). Todavía no hay servidor.

Fuentes: resultados por casilla del IEEPCNL (corte 10 de junio de 2024), cartografía del INE y ubicación de casillas 2024. Las casillas marcadas "por confirmar" no se pudieron ubicar con precisión.
