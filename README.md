# El Tarot de Soni

Lecturas de tarot reales con las **78 cartas** de la baraja Rider–Waite–Smith.

> *«El tarot no predice tu futuro, te ayuda a crearlo.»*

## Qué es

Una página web autónoma (un solo `index.html`, sin servidor, sin dependencias, sin conexión)
que realiza tiradas de tarot completas: recoge los datos del consultante, baraja las 78 cartas
y entrega una interpretación carta por carta más una síntesis de la tirada.

## Contenido

- **78 cartas reales**: 22 Arcanos Mayores + 56 Menores (Bastos, Copas, Espadas, Oros).
- Por carta: elemento, correspondencia astrológica (sistema Golden Dawn), letra hebrea en los
  Mayores, descripción de la ilustración original de Pamela Colman Smith, palabras clave y
  significados **al derecho e invertidos** desglosados en general, amor, trabajo, dinero, salud
  y consejo.
- **8 tiradas**: carta del día, sí/no, pasado-presente-futuro, amor, herradura, cruz celta
  (10 posiciones), camino profesional y encrucijada.
- **Arcano Personal** calculado por numerología de la fecha de nacimiento.
- Lectura descargable en texto o imprimible.

## Aleatoriedad

Las cartas que salen son azar real. No hay semilla, ni `Math.random()`, ni nada derivado del
nombre o la fecha del consultante:

- Fuente: `crypto.getRandomValues()` — el CSPRNG del sistema operativo.
- Enteros por **muestreo por rechazo**, que elimina el sesgo modular de `random() % n`.
- Mezcla **Fisher–Yates**, con las 78! permutaciones equiprobables, más cortes de baraja.
- El movimiento del ratón añade entropía humana, pero solo suma barajados extra: nunca
  sustituye al CSPRNG, así que la distribución sigue siendo uniforme.

Verificado sobre 200.000 barajados: chi-cuadrado carta×posición con ratio **0,988**
(ideal 1,00) y la moneda de carta invertida en **0,4996** (ideal 0,500).

## Estructura

```
index.html    La página completa, con las 78 cartas embebidas
cartas.json   Los datos de las cartas y las tiradas (fuente)
img/          Banner y portada de la marca
```

## Uso local

Abre `index.html` en cualquier navegador. No necesita servidor ni instalación.

---

El tarot es una herramienta de reflexión simbólica, no un sustituto de consejo médico,
legal ni financiero.
