# Bloque I · Fundamentos Conceptuales de la Regresión Lineal

**MasterClases de Datos e IA · Parte 01**

Supongamos un entorno empresarial dónde dos pedidos tardan 12 y 16 minutos en prepararse. El sistema había estimado 14 minutos para cada uno. ¿Qué representan esos 14 minutos? ¿En qué momento intervino el algoritmo? Son dos preguntas distintas. La primera se refiere al significado de la predicción. La segunda, a cómo se obtuvo la regla que la produce.

## 1. ¿Qué es la Regresión Lineal?

La regresión lineal es un método estadístico que representa una **respuesta cuantitativa** en función de características observables mediante un modelo **lineal en sus coeficientes**. En su interpretación habitual se busca aproximar la **media de la respuesta para unas características dadas**. En aprendizaje automático, ajustar esa regla con ejemplos en los que ya conocemos tanto las características como la respuesta es una tarea de **aprendizaje supervisado**. [1–4]

### ¿Cómo se traduce esa Definición a un Conjunto de Datos?

| Concepto | Significado en el ejemplo del almacén |
| --- | --- |
| Unidad de observación | Cada fila corresponde a un pedido. Si cada fila fuese una jornada, la pregunta y el significado del promedio cambiarían. |
| Respuesta u objetivo, $Y$ | Minutos que transcurren desde el inicio hasta el final de la preparación. Durante el ajuste se conocen los minutos observados de los pedidos históricos. |
| Información de entrada, $X$ | Características del pedido disponibles cuando se hace la estimación. La hora real de finalización llega demasiado tarde para utilizarla al inicio. |
| Media condicional, $E[Y\mid X=x]$ | Promedio poblacional del tiempo correspondiente a las características $x$. Lo estimamos a partir de una muestra. |
| Predicción, $\hat y$ | Valor que devuelve la regla ajustada para un pedido. Puede calcularse antes de conocer cuánto durará ese pedido. |

La notación $E[Y\mid X=x]$ se lee «tiempo medio dadas estas características». Esa media es una cantidad desconocida. El modelo produce una estimación, y dos pedidos con la misma información de entrada pueden tardar tiempos distintos. Tampoco es necesario que la estimación coincida exactamente con el promedio observado de un pequeño grupo. [1, 2, 4]

*Lineal* describe la estructura matemática escogida: los coeficientes desconocidos ponderan términos que se combinan mediante una suma. Es una propiedad de la **regla propuesta**. La adecuación de esa regla al proceso que generó los datos es una cuestión empírica. El hecho de que un programa devuelva coeficientes solo acredita que ha completado un cálculo. [3, 4]

### ¿Qué se Pretende Averiguar?

La evidencia necesaria depende de la pregunta que se quiera responder. [1–3, 5]

| Finalidad | Pregunta concreta | Qué respalda la respuesta |
| --- | --- | --- |
| Cuantificar relaciones | ¿Cómo difiere el tiempo estimado entre dos perfiles de pedido observados? | Una comparación con unidades, características definidas y datos que representen ambos perfiles. |
| Identificar factores asociados | ¿Qué características observadas se relacionan con tiempos diferentes? | Una asociación documentada en la población y condiciones estudiadas. Su interpretación depende de qué características se midieron. |
| Explicar variabilidad | ¿Cuánto de la variación observada recoge la regla y qué diferencias quedan pedido a pedido? | Una referencia explícita, como predecir la media histórica, y el examen de las diferencias entre valores observados y ajustados. «Explicada» tiene aquí un significado estadístico. |
| Predecir cantidades | ¿Cuántos minutos conviene presupuestar para un pedido que acaba de entrar? | Una predicción y una evaluación de sus errores en pedidos posteriores que quedaron fuera del ajuste. |
| Estimar escenarios | ¿Qué tiempo devuelve el modelo para otro perfil de pedido plausible? | Una nueva consulta a la regla ajustada. Si el perfil apenas aparece en el histórico, la estimación depende más de los supuestos. |
| Apoyar decisiones | ¿Compensa cambiar la organización de un turno? | Además de la previsión, hacen falta el coste de equivocarse, las restricciones del turno y, si se atribuye una mejora al cambio, evidencia sobre el efecto de intervenir. |

**La pregunta de negocio cambia la cantidad que interesa.** Para estimar el tiempo total esperado de una tanda de pedidos puede ser útil sumar sus tiempos medios estimados. Para prometer que nueve de cada diez pedidos terminarán antes de una hora concreta interesa el percentil 90 del tiempo, además de comprobar su cobertura en pedidos nuevos. Una previsión media de 14 minutos, por sí sola, deja abierta la probabilidad de superar los 14. [2; aplicación didáctica]

## 2. ¿Es un Algoritmo o un Modelo?

**Regresión Lineal** puede designar el método de análisis o la familia de modelos. Cuando una biblioteca de software ofrece un estimador con ese nombre, también proporciona mecanismos para ajustarlo y para predecir. Para documentar un proyecto con precisión conviene identificar las piezas que ese nombre reúne. [1–5]

| Término | Pregunta que responde | Significado |
| --- | --- | --- |
| Problema de regresión | ¿Qué tipo de resultado queremos obtener? | Una cantidad, como la duración en minutos. La tarea queda definida antes de elegir el método. |
| Aprendizaje supervisado | ¿De qué información disponemos para aprender? | De ejemplos históricos con entradas y respuestas observadas. También existen tareas supervisadas de clasificación. |
| Método estadístico | ¿Qué enfoque usamos para estudiar la respuesta? | La regresión lineal propone relacionar su nivel medio con la información de entrada. |
| Familia de modelos | ¿Qué reglas consideramos admisibles? | Las que tienen la forma lineal elegida, con coeficientes todavía desconocidos. |
| Criterio de estimación | ¿Qué significa que un ajuste sea mejor? | Los mínimos cuadrados ordinarios (MCO u OLS) favorecen los coeficientes que minimizan la suma de residuos al cuadrado. |
| Algoritmo de estimación | ¿Cómo encontramos esos coeficientes? | Mediante operaciones numéricas. Por ejemplo, se puede usar una factorización QR o un procedimiento iterativo como el descenso del gradiente. [1, 6] |
| Modelo ajustado o entrenado | ¿Qué queda al terminar? | Una regla con coeficientes estimados. Aplicarla a las entradas de otro pedido produce una predicción individual. |

### Un Cálculo que separa 'dato', 'predicción' y 'criterio'

En el ejemplo sintético del almacén, los pedidos C y D tienen un tiempo ajustado de 14 minutos. Adoptamos la convención **residuo = observado − ajustado**. [2; datos sintéticos del Bloque I]

| Pedido | Observado | Ajustado | Residuo | Aportación al criterio MCO |
| --- | ---: | ---: | ---: | ---: |
| C | 12 min | 14 min | −2 min | 4 min² |
| D | 16 min | 14 min | +2 min | 4 min² |

La suma de los dos residuos es cero aunque ambas estimaciones se desvían dos minutos. Al elevarlos al cuadrado, estos pedidos aportan **8 min²** al criterio de ajuste del conjunto. Se puede verificar ese cálculo sin conocer qué algoritmo encontró los coeficientes. Además, los dos pedidos ya participaron en el ajuste: demostrar cómo se calcula un residuo y medir el error en pedidos futuros requieren datos distintos. [1–3]

### Dos Distinciones que conviene Conservar al Programar

**Criterio y Algoritmo.** MCO define la cantidad que se minimiza. Grus ilustra que una fórmula directa y un procedimiento iterativo pueden estimar los parámetros del mismo modelo. En el procedimiento iterativo importan el tamaño de los pasos y el momento en que se detiene el cálculo. Por eso, al documentar «se usó descenso del gradiente», también conviene indicar qué función se minimizó. [1, 4]

**Ajustar y Predecir.** En la interfaz habitual de scikit-learn, crear un estimador configura su comportamiento. La llamada a `fit` aprende a partir de las entradas históricas y sus respuestas. La llamada a `predict` aplica la regla aprendida a las entradas recibidas. Una predicción es un número devuelto por el modelo. Para evaluar su error hace falta obtener posteriormente el valor observado. [3]

### ¿Qué aporta el Contraste entre Libros?

Gorunescu presenta la regresión desde la minería de datos y distingue dos usos: cuantificar relaciones y predecir valores. Deisenroth, Faisal y Ong dan un paso previo al cálculo: especifican una familia de funciones y distinguen la respuesta observada, sujeta a ruido, de la función que interesa aprender. Juntas, estas dos lecturas explican por qué el sistema puede estimar 14 minutos aunque dos pedidos observados duren 12 y 16. [4, 5]

La palabra *modelo* también cambia de uso al programar. Müller y Guido muestran cómo, en Python, un estimador adquiere valores concretos al ajustarlo a datos. En R, Paradis ilustra la misma idea con la función `lm`: la fórmula expresa qué respuesta se quiere modelizar y la llamada realiza el ajuste. Nombrar el programa o la función todavía deja por especificar la pregunta estadística y qué representa su resultado. [3, 7]

## Conclusión

La regresión lineal representa la media condicional mediante una combinación lineal de parámetros. En el caso simple, $Y=\beta_0+\beta_1 X+\varepsilon$. En el múltiple, $Y=\beta_0+\sum_{j=1}^p\beta_j X_j+\varepsilon$.

Distinguir especificación, estimación y predicción evita confundir el modelo con su procedimiento de ajuste.

Método - Modelo - Algoritmo

El método estadístico establece cómo estimar e interpretar relaciones. El modelo matemático especifica la relación. Mínimos cuadrados ordinarios es un criterio de estimación que minimiza la suma de residuos al cuadrado; puede resolverse mediante distintos algoritmos numéricos. El modelo ajustado contiene los coeficientes estimados y permite generar predicciones. Una asociación no demuestra causalidad.


## Bibliografía y Pasajes Consultados

Los localizadores distinguen el número de página del PDF de la paginación impresa. Los dos pedidos del ejemplo son datos didácticos sintéticos de la serie.

| Ref. | Libro | Pasaje utilizado en el Bloque I |
| --- | --- | --- |
| 1 | Joel Grus, *Ciencia de datos desde cero* | Cap. 14, pp. PDF 246–251. Elección de parámetros, criterio cuadrático y descenso del gradiente. En la p. PDF 247, la función de error usa predicción menos observación. El cuadrado coincide con el obtenido usando el signo inverso. |
| 2 | Peter Bruce, Andrew Bruce y Peter Gedeck, *Practical Statistics for Data Scientists*, 2.ª ed. | Cap. 4, pp. PDF 160–168. Respuesta, valor ajustado, residuo observado menos ajustado y distinción entre predicción y explicación. |
| 3 | Andreas C. Müller y Sarah Guido, *Introduction to Machine Learning with Python* | Cap. 2, pp. PDF 59–63. Función de predicción, parámetros aprendidos y evaluación en datos ajenos al ajuste. |
| 4 | Marc Peter Deisenroth, A. Aldo Faisal y Cheng Soon Ong, *Mathematics for Machine Learning* | Cap. 9, §§ 9.1–9.2, pp. impresas 291–292. Formulación del problema, ruido de observación, linealidad en los parámetros y comienzo de la estimación. El ruido gaussiano corresponde a la formulación probabilística escogida en ese capítulo. |
| 5 | Florin Gorunescu, *Data Mining: Concepts, Models and Techniques* | § 1.4.5, «Regression», pp. impresas 25–26. Distingue respuesta y predictores e identifica la cuantificación de relaciones y la predicción entre las finalidades del análisis. |
| 6 | Wes McKinney, *Python para análisis de datos* | § 4.6, tabla de funciones de álgebra lineal anterior a § 4.7. Distingue operaciones de factorización y resolución numérica por mínimos cuadrados. Apoyo para el vocabulario de implementación. |
| 7 | Emmanuel Paradis, *R for Beginners* | § 2.1, «How R works». Explica el significado de la llamada a `lm` y el papel de la respuesta y del predictor. Apoyo para la distinción entre especificar y ajustar. |

[Volver al programa y al catálogo audiovisual de la unidad](../README.md)
