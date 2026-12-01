"""Pruebas básicas de reproducibilidad, esquema y partición temporal."""
import unittest

from run_models import cargar_datos, evaluar_modelos


class TestEjemplo(unittest.TestCase):
    def test_dataset_sintetico(self):
        df = cargar_datos()
        self.assertEqual(len(df), 60)
        self.assertEqual(str(df["mes"].iloc[0].date()), "2021-01-01")
        self.assertEqual(str(df["mes"].iloc[-1].date()), "2025-12-01")

    def test_evaluacion(self):
        resultados = evaluar_modelos(cargar_datos())
        self.assertEqual(list(resultados["modelo"]), ["Simple", "Múltiple"])
        self.assertTrue((resultados["mae_eur"] >= 0).all())
        self.assertTrue((resultados["rmse_eur"] >= 0).all())


if __name__ == "__main__":
    unittest.main()
