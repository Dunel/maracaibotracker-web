export const empresa = {
  nombre: "Maracaibo Tracker",
  whatsapp: "584228016891",
  whatsappVisible: "+58 422-8016891",
  ciudad: "Maracaibo, Venezuela",
};

export const enlacesApp = {
  playStore: "",
  appStore: "",
};

export function whatsappUrl(mensaje?: string) {
  const base = `https://wa.me/${empresa.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
