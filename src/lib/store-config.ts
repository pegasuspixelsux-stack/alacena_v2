/** Per-client branding. Change these for each deployment; the admin panel can override the name at runtime. */
export const storeConfig = {
  name: "Alacena", // e.g. "Tu Marca"
  tagline: "Tu despensa a domicilio.",
  supportPhone: "+1 555 0100",
  /** Flat delivery fee in UYU, used until a driver sets their own. */
  defaultFlatRate: 250,
  maxDistanceKm: 15,
  /** Shown in the top stripe. Sample values: set the real ones per store. */
  address: "Av. 18 de Julio 1234",
  hours: "Lun a Sáb 8 a 21 h",
  /** Percent off when paying with the store's own credit card. Sample value, shown on the home offers only. */
  houseCardDiscount: 10,
  /** Small credit for the software platform, on the sign-in screen. */
  platform: "Plataforma de software Alacena",
  supportEmail: "hola@alacena.example",
};
