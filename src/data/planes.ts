export type Plan = {
  nombre: string;
  precio: number;
  periodo: string;
  nota?: string;
  destacado?: boolean;
};

export const suscripciones: Plan[] = [
  { nombre: "Mensual", precio: 3, periodo: "por mes" },
  { nombre: "Trimestral", precio: 9, periodo: "cada 3 meses" },
  {
    nombre: "Anual",
    precio: 30,
    periodo: "al año",
    nota: "Ahorras $6 frente a pagar 12 meses",
    destacado: true,
  },
];

export const dispositivos: Plan[] = [
  {
    nombre: "Dispositivo sin instalación",
    precio: 28,
    periodo: "pago único",
    destacado: true,
  },
];
