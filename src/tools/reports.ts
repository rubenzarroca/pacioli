import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { HoldedClient } from "../holded/client.js";

export function registerTools(server: McpServer, client: HoldedClient): void {
  server.registerTool(
    "holded_get_balance_sheet",
    {
      description:
        "Genera un balance de situación a partir del Plan General Contable. Agrupa las cuentas en Activo (corriente y no corriente), Patrimonio Neto y Pasivo (corriente y no corriente). Los saldos son acumulados desde el inicio del ejercicio.",
      inputSchema: {},
    },
    async () => {
      try {
        const accounts = await client.getAccounts();

        const sumBalance = (pred: (num: string) => boolean) =>
          accounts
            .filter((a) => pred(String(a.num)))
            .reduce((s, a) => s + (a.balance ?? 0), 0);

        const sw = (prefix: string) => (num: string) => num.startsWith(prefix);

        // Activo no corriente: grupo 2, restando amortizaciones (28x) y deterioros (29x)
        const activoNoCorrienteBruto = sumBalance(sw("2"));
        const amortizaciones = sumBalance(sw("28"));
        const deteriorosANC = sumBalance(sw("29"));
        const activoNoCorriente = activoNoCorrienteBruto - amortizaciones - deteriorosANC;

        // Activo corriente: existencias (3xx) + deudores comerciales (43x, 44x) + inversiones fin. c/p (54x) + tesorería (57x)
        const existencias = sumBalance(sw("3"));
        const deudoresComerciales = sumBalance(sw("43")) + sumBalance(sw("44"));
        const inversionesCp = sumBalance(sw("54"));
        const tesoreria = sumBalance(sw("57"));
        const activoCorriente = existencias + deudoresComerciales + inversionesCp + tesoreria;

        const totalActivo = activoNoCorriente + activoCorriente;

        // Patrimonio neto: 10x-13x
        const patrimonioNeto =
          sumBalance(sw("10")) +
          sumBalance(sw("11")) +
          sumBalance(sw("12")) +
          sumBalance(sw("13"));

        // Pasivo no corriente: 14x-19x
        const pasivoNoCorriente =
          sumBalance(sw("14")) +
          sumBalance(sw("15")) +
          sumBalance(sw("16")) +
          sumBalance(sw("17")) +
          sumBalance(sw("18")) +
          sumBalance(sw("19"));

        // Pasivo corriente: proveedores (40x, 41x) + AAPP acreedoras (475, 476, 477) + deudas c/p (50x, 52x)
        const proveedores = sumBalance(sw("40")) + sumBalance(sw("41"));
        const aappAcreedoras =
          sumBalance(sw("475")) + sumBalance(sw("476")) + sumBalance(sw("477"));
        const deudasCp = sumBalance(sw("50")) + sumBalance(sw("52"));
        const pasivoCorriente = proveedores + aappAcreedoras + deudasCp;

        const totalPasivoYPN = patrimonioNeto + pasivoNoCorriente + pasivoCorriente;

        const cuadra = Math.abs(totalActivo - totalPasivoYPN) < 0.01;

        const balance = {
          activo: {
            noCorriente: {
              bruto: activoNoCorrienteBruto,
              amortizaciones,
              deterioros: deteriorosANC,
              neto: activoNoCorriente,
            },
            corriente: {
              existencias,
              deudoresComerciales,
              inversionesCortoPlazo: inversionesCp,
              tesoreria,
              total: activoCorriente,
            },
            totalActivo,
          },
          patrimonioNeto,
          pasivo: {
            noCorriente: pasivoNoCorriente,
            corriente: {
              proveedores,
              aappAcreedoras,
              deudasCortoPlazo: deudasCp,
              total: pasivoCorriente,
            },
            totalPasivo: pasivoNoCorriente + pasivoCorriente,
          },
          totalPasivoYPatrimonioNeto: totalPasivoYPN,
          cuadra,
          diferencia: cuadra ? 0 : totalActivo - totalPasivoYPN,
        };

        return {
          content: [{ type: "text", text: JSON.stringify(balance, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_get_profit_loss",
    {
      description:
        "Genera una cuenta de pérdidas y ganancias (PyG) a partir del Plan General Contable. Agrupa ingresos (grupo 7) y gastos (grupo 6) por subgrupos y calcula EBIT, resultado financiero, BAI y BDI. Nota: los saldos provienen del cuadro de cuentas y son acumulados.",
      inputSchema: {
        startDate: z
          .string()
          .optional()
          .describe("Fecha de inicio (informativo, los saldos del cuadro de cuentas son acumulados)"),
        endDate: z
          .string()
          .optional()
          .describe("Fecha de fin (informativo, los saldos del cuadro de cuentas son acumulados)"),
      },
    },
    async () => {
      try {
        const accounts = await client.getAccounts();

        const sumBalance = (pred: (num: string) => boolean) =>
          accounts
            .filter((a) => pred(String(a.num)))
            .reduce((s, a) => s + (a.balance ?? 0), 0);

        const sw = (prefix: string) => (num: string) => num.startsWith(prefix);

        // Ingresos de explotación
        const ventas = sumBalance(sw("70"));
        const variacionExistencias71 = sumBalance(sw("71"));
        const trabajosEmpresa = sumBalance(sw("73"));
        const subvenciones = sumBalance(sw("74"));
        const otrosIngresos = sumBalance(sw("75"));
        const excesosProvisiones = sumBalance(sw("79"));
        const ingresosExplotacion =
          ventas + variacionExistencias71 + trabajosEmpresa + subvenciones + otrosIngresos + excesosProvisiones;

        // Gastos de explotación
        const compras = sumBalance(sw("60"));
        const variacionExistencias61 = sumBalance(sw("61"));
        const serviciosExteriores = sumBalance(sw("62"));
        const tributos = sumBalance(sw("63"));
        const gastosPersonal = sumBalance(sw("64"));
        const otrasPerdidas = sumBalance(sw("65"));
        const amortizaciones = sumBalance(sw("68"));
        const provisionesExplotacion = sumBalance(sw("69"));
        const gastosExplotacion =
          compras + variacionExistencias61 + serviciosExteriores + tributos +
          gastosPersonal + otrasPerdidas + amortizaciones + provisionesExplotacion;

        const ebit = ingresosExplotacion - gastosExplotacion;

        // Resultado financiero
        const ingresosFinancieros = sumBalance(sw("76"));
        const gastosFinancieros = sumBalance(sw("66"));
        const resultadoFinanciero = ingresosFinancieros - gastosFinancieros;

        // Resultado antes de impuestos
        const deteriorosFinancieros = sumBalance(sw("67"));
        const bai = ebit + resultadoFinanciero - deteriorosFinancieros;

        // Impuesto sobre sociedades (cuenta 630)
        const impuestoSociedades = sumBalance(sw("630"));
        const bdi = bai - impuestoSociedades;

        const pyg = {
          ingresosExplotacion: {
            ventas,
            variacionExistencias: variacionExistencias71,
            trabajosEmpresa,
            subvenciones,
            otrosIngresos,
            excesosProvisiones,
            total: ingresosExplotacion,
          },
          gastosExplotacion: {
            compras,
            variacionExistencias: variacionExistencias61,
            serviciosExteriores,
            tributos,
            gastosPersonal,
            otrasPerdidas,
            amortizaciones,
            provisionesExplotacion,
            total: gastosExplotacion,
          },
          ebit,
          resultadoFinanciero: {
            ingresosFinancieros,
            gastosFinancieros,
            deteriorosFinancieros,
            neto: resultadoFinanciero - deteriorosFinancieros,
          },
          bai,
          impuestoSociedades,
          bdi,
        };

        return {
          content: [{ type: "text", text: JSON.stringify(pyg, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_get_vat_summary",
    {
      description:
        "Resumen de IVA: muestra el saldo de IVA soportado (472) e IVA repercutido (477), calcula la diferencia e indica si el resultado es a ingresar o a compensar/devolver. Nota: los saldos provienen del cuadro de cuentas y son acumulados.",
      inputSchema: {
        startDate: z
          .string()
          .optional()
          .describe("Fecha de inicio (informativo, los saldos del cuadro de cuentas son acumulados)"),
        endDate: z
          .string()
          .optional()
          .describe("Fecha de fin (informativo, los saldos del cuadro de cuentas son acumulados)"),
      },
    },
    async () => {
      try {
        const accounts = await client.getAccounts();

        const sumBalance = (pred: (num: string) => boolean) =>
          accounts
            .filter((a) => pred(String(a.num)))
            .reduce((s, a) => s + (a.balance ?? 0), 0);

        const ivaSoportado = sumBalance((num) => num.startsWith("472"));
        const ivaRepercutido = sumBalance((num) => num.startsWith("477"));
        const resultado = ivaRepercutido - ivaSoportado;

        const resumen = {
          ivaSoportado472: ivaSoportado,
          ivaRepercutido477: ivaRepercutido,
          resultado,
          tipo: resultado >= 0 ? "A ingresar" : "A compensar/devolver",
        };

        return {
          content: [{ type: "text", text: JSON.stringify(resumen, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );
}
