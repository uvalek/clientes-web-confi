export interface OnboardingData {
  // Sección 1: Info General
  nombreEmpresa: string;
  nombreContacto: string;
  telefonoContacto: string;
  emailContacto: string;
  giroNegocio: string[];
  giroOtro: string;
  ciudadZona: string;
  numAgentes: string;
  horarioDefinido: string;
  horarioEntreSemana: string;
  horarioFinSemana: string;

  // Sección 2: Tono y Personalidad
  tonoBot: string;
  nombreBot: string;
  nombreBotCustom: string;
  palabrasProhibidas: string;
  saludoEspecifico: string;
  idiomas: string;
  idiomaOtro: string;

  // Sección 3: Base de Conocimiento
  sitioWeb: string;
  urlSitioWeb: string;
  preguntasFrecuentes: { pregunta: string; respuesta: string }[];

  // Sección 4: Flujo de Atención
  accionNoSabe: string;
  accionOtro: string;
  personasEscalamiento: string;
  asignacionAgentes: string;
  datosCapturar: string[];
  datosCapturarOtro: string;
  notificacionLeads: string;

  // Servicios contratados (determina secciones dinámicas)
  serviciosContratados: string[];

  // Sección 5: ManyChat & Meta
  tieneManyChat: string;
  planManyChat: string;
  flujosActivos: string;
  flujosActivosDetalle: string;
  canalesConectados: string[];
  tieneFacebook: string;
  urlFacebook: string;
  adminFacebookConfirmado: boolean;
  tieneInstagram: string;
  igHandle: string;
  igBusiness: string;
  igVinculadoFb: string;
  tieneWhatsAppBusiness: string;
  numeroWhatsApp: string;
  metaBusinessVerificado: string;

  // Sección 6: CRM
  tieneCRM: string;
  cualCRM: string;
  crmOtro: string;
  crmTieneAPI: string;
  manejoContactosActual: string;

  // Sección 7: Google
  tipoCuentaGoogle: string;
  serviciosGoogle: string[];

  // Sección 8: Publicación Propiedades
  portalesPublicacion: string[];
  portalOtro: string;
  publicacionAutomatica: string;

  // Sección 9: Materiales de Marca
  colorPrincipal: string;
  colorSecundario: string;

  // Sección 10: Acuerdos
  acuerdoUsoInfo: boolean;
  acuerdoNoContrasenas: boolean;
  acuerdoAccesoPlataformas: boolean;
  acuerdoRevocacion: boolean;
}

export const defaultFormData: OnboardingData = {
  nombreEmpresa: "",
  nombreContacto: "",
  telefonoContacto: "",
  emailContacto: "",
  giroNegocio: [],
  giroOtro: "",
  ciudadZona: "",
  numAgentes: "",
  horarioDefinido: "",
  horarioEntreSemana: "",
  horarioFinSemana: "",
  tonoBot: "",
  nombreBot: "",
  nombreBotCustom: "",
  palabrasProhibidas: "",
  saludoEspecifico: "",
  idiomas: "",
  idiomaOtro: "",
  sitioWeb: "",
  urlSitioWeb: "",
  preguntasFrecuentes: [{ pregunta: "", respuesta: "" }],
  accionNoSabe: "",
  accionOtro: "",
  personasEscalamiento: "",
  asignacionAgentes: "",
  datosCapturar: [],
  datosCapturarOtro: "",
  notificacionLeads: "",
  serviciosContratados: [],
  tieneManyChat: "",
  planManyChat: "",
  flujosActivos: "",
  flujosActivosDetalle: "",
  canalesConectados: [],
  tieneFacebook: "",
  urlFacebook: "",
  adminFacebookConfirmado: false,
  tieneInstagram: "",
  igHandle: "",
  igBusiness: "",
  igVinculadoFb: "",
  tieneWhatsAppBusiness: "",
  numeroWhatsApp: "",
  metaBusinessVerificado: "",
  tieneCRM: "",
  cualCRM: "",
  crmOtro: "",
  crmTieneAPI: "",
  manejoContactosActual: "",
  tipoCuentaGoogle: "",
  serviciosGoogle: [],
  portalesPublicacion: [],
  portalOtro: "",
  publicacionAutomatica: "",
  colorPrincipal: "",
  colorSecundario: "",
  acuerdoUsoInfo: false,
  acuerdoNoContrasenas: false,
  acuerdoAccesoPlataformas: false,
  acuerdoRevocacion: false,
};

export interface FileUploads {
  catalogoPropiedades: File | null;
  preguntasFrecuentesArchivo: File | null;
  politicasEmpresa: File | null;
  manualVentas: File | null;
  logo: File | null;
  guiaMarca: File | null;
}

export const defaultFileUploads: FileUploads = {
  catalogoPropiedades: null,
  preguntasFrecuentesArchivo: null,
  politicasEmpresa: null,
  manualVentas: null,
  logo: null,
  guiaMarca: null,
};
