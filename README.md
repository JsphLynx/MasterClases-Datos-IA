<div align="center">

<img src="assets/logo-cerebro-circuitos.jpg" width="100" alt="Logotipo de MasterClases de Datos e IA: cerebro y circuitos neón" />

# MasterClases de Datos e IA

### Datos · Conocimiento · Desarrollo · Impacto

**Programa formativo y laboratorio técnico en español**

[**Explorar el portal web**](https://jsphlynx.github.io/MasterClases-Datos-IA/) · [**Consultar estado**](ESTADO_DEL_PROYECTO.md) · [**Acceso al catálogo audiovisual de LinkedIn**](https://github.com/JsphLynx/MasterClases-Datos-IA/blob/main/01_Estadistica_Aplicada/01_Regresion_Lineal/README.md) 

</div>

![Portada de MasterClases de Datos e IA: programa formativo e índice de contenidos](assets/portada-masterclases.jpg)

---

## Visión general

Repositorio público que conecta **explicaciones audiovisuales**, **fundamentos matemáticos**, **implementaciones reproducibles** y **simuladores interactivos** de datos e inteligencia artificial.

La finalidad es demostrar capacidad de **comunicar conceptos complejos**, estructurar conocimientos técnicos y desarrollar ejemplos verificables orientados a la **toma de decisiones empresariales**.

> **Alcance verificable:** esta versión contiene la arquitectura del programa, la unidad inicial de regresión lineal, un borrador de fundamentos y demostraciones con datos sintéticos. Las demás unidades y las implementaciones progresivas están planificadas. No se presentan los ejemplos sintéticos como evidencia de rendimiento en producción.

## Acceso rápido

| Recurso | Contenido |
| --- | --- |
| [Ver vídeo en LinkedIn](https://lnkd.in/p/eYf9DVWX) | Miniclase 01 de Estadística aplicada · Regresión lineal simple y múltiple aplicada a la Ciencia de Datos · "Fundamentos conceptuales: método, algoritmo y modelo" |
| [Portal interactivo](https://jsphlynx.github.io/MasterClases-Datos-IA/) | Presentación visual, índice y laboratorio de regresión |
| [Regresión lineal simple y múltiple](01_Estadistica_Aplicada/01_Regresion_Lineal/README.md) | Programa de 10 bloques con estado de cada entrega |
| [Fundamentos conceptuales](01_Estadistica_Aplicada/01_Regresion_Lineal/Teoria/01_Fundamentos_Conceptuales.md) | Borrador técnico del primer bloque |
| [Demostración simple](https://jsphlynx.github.io/MasterClases-Datos-IA/01_Estadistica_Aplicada/01_Regresion_Lineal/Simuladores/regresion_simple.html) | Variación interactiva de una variable explicativa |
| [Demostración múltiple](https://jsphlynx.github.io/MasterClases-Datos-IA/01_Estadistica_Aplicada/01_Regresion_Lineal/Simuladores/regresion_multiple.html) | Variación de dos variables explicativas |
| [Estructura y metodología](ARQUITECTURA.md) | Organización, criterios de validación y reproducibilidad |
| [Estado del proyecto](ESTADO_DEL_PROYECTO.md) | Entregado, en preparación y pendientes |
| [Verificación técnica](VERIFICACION_TECNICA.md) | Ejecución Python, pruebas y revisión del portal |

## Áreas de conocimiento

| Área | Enfoque |
| --- | --- |
| **Análisis de Datos** | Estadística, EDA, visualización e indicadores |
| **Ciencia de Datos** | Modelos estadísticos, machine learning, evaluación e interpretación |
| **Ingeniería de Datos** | Obtención, transformación, calidad, integración y trazabilidad |
| **Ingeniería de Inteligencia Artificial** | Modelización, desarrollo de aplicaciones, validación y despliegue responsable |

Las áreas anteriores describen el **alcance del programa**, no contenido ya finalizado.

## Primera unidad: Regresión Lineal Simple y Múltiple

| Parte | Bloque | Estado |
| :---: | --- | --- |
| 01 | Fundamentos conceptuales: método, algoritmo y modelo | ok |
| 02 | Regresión lineal simple | Planificado |
| 03 | Regresión lineal múltiple | Planificado |
| 04 | Análisis comparativo | Planificado |
| 05 | Supuestos estadísticos | Planificado |
| 06 | Metodología de aplicación | Planificado |
| 07 | Evaluación y programación en Python y R | Planificado |
| 08 | Aplicaciones profesionales | Planificado |
| 09 | Ventajas y limitaciones | Planificado |
| 10 | Clasificación dentro de machine learning | Planificado |

**[Acceder a los diez bloques →](01_Estadistica_Aplicada/01_Regresion_Lineal/README.md)**

## Qué puede evaluar un reclutador

1. **Rigor y transparencia:** separación entre formulación estadística, algoritmos de estimación, modelo entrenado y predicción; datos sintéticos claramente identificados.
2. **Comunicación técnica:** explicaciones secuenciales, conceptos matemáticos y ejemplos empresariales.
3. **Desarrollo web aplicado a datos:** demostraciones interactivas construidas con HTML, CSS, JavaScript y SVG, sin servicios de pago.
4. **Gestión de proyectos y documentación:** versionado con Git, estructura modular, estados de avance y criterios de aceptación.
5. **Reproducibilidad como objetivo técnico:** ejemplos equivalentes en Python y R con conjuntos de entrenamiento y evaluación comunes, conforme se publiquen.

## Stack actual y previsto

**Utilizado en el repositorio:** Markdown · HTML5 · CSS3 · JavaScript · SVG · Git · GitHub Pages.

**Incluido en una demostración técnica sintética:** Python · pandas · NumPy · scikit-learn · R base (`lm`) con un único CSV y partición temporal común. **Previsto para futuras unidades:** SQL y ejercicios adicionales.

## Ejemplo reproducible de modelización

- [Código Python y pruebas](01_Estadistica_Aplicada/01_Regresion_Lineal/Python/README.md)
- [Código R](01_Estadistica_Aplicada/01_Regresion_Lineal/R/README.md)
- [Datos sintéticos y diccionario](01_Estadistica_Aplicada/01_Regresion_Lineal/Datasets/README.md)

Son implementaciones demostrativas basadas en **60 observaciones sintéticas** y una división cronológica de **48 meses para entrenamiento y 12 para prueba**. Python se ha ejecutado y sus dos pruebas automatizadas han pasado. La ejecución del script R y la comparación cruzada siguen pendientes. Consulta el [informe de verificación](VERIFICACION_TECNICA.md).

## Calidad, límites y fuentes

- Los coeficientes de los simuladores son **hipotéticos y fijados manualmente**. No provienen de entrenamiento ni acreditan causalidad.
- Cuando se publiquen modelos entrenados se documentarán el origen y licencia de los datos, el procedimiento, las particiones, las métricas y sus límites.
- No se redistribuyen libros ni materiales de terceros sin autorización. Las referencias concretas se incorporarán tras comprobarse.
- **Licencia del código:** pendiente de elección; no se presume una licencia de reutilización.
- No se incluyen credenciales, datos personales ni información empresarial confidencial.

## Autoría y contacto

Proyecto y programa formativo: **Joseph** · [GitHub: @JsphLynx](https://github.com/JsphLynx).

Para consultas profesionales o colaboración, utiliza los canales públicos del [perfil de GitHub](https://github.com/JsphLynx).

---

<sub>El repositorio evoluciona con cada MasterClase. Consulta [ESTADO_DEL_PROYECTO.md](ESTADO_DEL_PROYECTO.md) antes de interpretar una unidad planificada como trabajo finalizado.</sub>
