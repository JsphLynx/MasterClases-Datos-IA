# Comparación didáctica de regresión lineal con datos 100 % sintéticos
# Ejecutar: Rscript run_models.R
# Requiere únicamente base R (stats).
args <- commandArgs(trailingOnly = FALSE)
file_arg <- grep("^--file=", args, value = TRUE)
if (length(file_arg) != 1L) stop("Ejecutar mediante Rscript")
script_file <- normalizePath(sub("^--file=", "", file_arg))
dataset <- file.path(dirname(script_file), "..", "Datasets", "ventas_mensuales_sinteticas.csv")

datos <- read.csv(dataset, stringsAsFactors = FALSE)
esperadas <- c("mes", "publicidad_eur", "precio_eur", "ventas_eur")
stopifnot(identical(names(datos), esperadas))
stopifnot(nrow(datos) == 60L, !anyNA(datos), !anyDuplicated(datos$mes))
stopifnot(identical(datos$mes, sort(datos$mes)))
stopifnot(all(is.finite(as.matrix(datos[, 2:4]))))

train <- datos[1:48, ]
test <- datos[49:60, ]
mae <- function(y, pred) mean(abs(y - pred))
rmse <- function(y, pred) sqrt(mean((y - pred)^2))
r2 <- function(y, pred) 1 - sum((y - pred)^2) / sum((y - mean(y))^2)

modelos <- list(
  Simple = ventas_eur ~ publicidad_eur,
  Multiple = ventas_eur ~ publicidad_eur + precio_eur
)
cat("Ejercicio con datos 100 % sintéticos. No acredita rendimiento real.\n")
cat("Entrenamiento: 2021-01 a 2024-12 | Prueba: 2025-01 a 2025-12\n")
for (nombre in names(modelos)) {
  modelo <- lm(modelos[[nombre]], data = train)
  pred <- predict(modelo, newdata = test)
  cat(sprintf("%s: MAE=%.3f EUR; RMSE=%.3f EUR; R2=%.3f\n",
              nombre, mae(test$ventas_eur, pred),
              rmse(test$ventas_eur, pred), r2(test$ventas_eur, pred)))
  print(coef(modelo))
}
