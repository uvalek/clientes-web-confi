"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  MessageCircle,
  Database,
  ArrowUpRight,
  Share2,
  BarChart3,
  Globe,
  Megaphone,
  Palette,
  Shield,
  ChevronRight,
  ChevronLeft,
  Send,
  Sparkles,
  Check,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import {
  OnboardingData,
  defaultFormData,
  FileUploads,
  defaultFileUploads,
} from "@/lib/types";
import {
  Input,
  Textarea,
  RadioGroup,
  CheckboxGroup,
  FileUpload,
  InfoBox,
  SectionTitle,
} from "./ui";

const WEBHOOK_URL =
  "https://n8n-n8n.aslx54.easypanel.host/webhook/86415172-b8f9-4192-a52d-07a5395c9146";

const STORAGE_KEY = "alek-onboarding-draft";

interface StepConfig {
  id: string;
  title: string;
  shortTitle: string;
  icon: React.ReactNode;
  alwaysShow: boolean;
  showWhen?: (data: OnboardingData) => boolean;
}

const steps: StepConfig[] = [
  {
    id: "info",
    title: "Información General",
    shortTitle: "Info",
    icon: <Building2 className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "tono",
    title: "Tono y Personalidad",
    shortTitle: "Tono",
    icon: <MessageCircle className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "servicios",
    title: "Servicios Contratados",
    shortTitle: "Servicios",
    icon: <Sparkles className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "conocimiento",
    title: "Base de Conocimiento",
    shortTitle: "Conocimiento",
    icon: <Database className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "atencion",
    title: "Flujo de Atención",
    shortTitle: "Atención",
    icon: <ArrowUpRight className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "manychat",
    title: "ManyChat y Meta",
    shortTitle: "ManyChat",
    icon: <Share2 className="w-4 h-4" />,
    alwaysShow: false,
    showWhen: (d) =>
      d.serviciosContratados.some((s) =>
        ["chatbot-whatsapp", "chatbot-redes"].includes(s)
      ),
  },
  {
    id: "crm",
    title: "CRM y Base de Datos",
    shortTitle: "CRM",
    icon: <BarChart3 className="w-4 h-4" />,
    alwaysShow: false,
    showWhen: (d) =>
      d.serviciosContratados.some((s) =>
        ["seguimiento-leads", "integracion-crm"].includes(s)
      ),
  },
  {
    id: "google",
    title: "Accesos a Google",
    shortTitle: "Google",
    icon: <Globe className="w-4 h-4" />,
    alwaysShow: false,
    showWhen: (d) =>
      d.serviciosContratados.some((s) =>
        [
          "citas-calendar",
          "google-sheets",
          "gmail-auto",
          "google-business",
        ].includes(s)
      ),
  },
  {
    id: "publicacion",
    title: "Publicación de Propiedades",
    shortTitle: "Publicación",
    icon: <Megaphone className="w-4 h-4" />,
    alwaysShow: false,
    showWhen: (d) =>
      d.serviciosContratados.includes("publicacion-propiedades"),
  },
  {
    id: "marca",
    title: "Materiales de Marca",
    shortTitle: "Marca",
    icon: <Palette className="w-4 h-4" />,
    alwaysShow: true,
  },
  {
    id: "acuerdo",
    title: "Acuerdo y Envío",
    shortTitle: "Acuerdo",
    icon: <Shield className="w-4 h-4" />,
    alwaysShow: true,
  },
];

const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.98,
  }),
};

export default function Wizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<OnboardingData>(defaultFormData);
  const [files, setFiles] = useState<FileUploads>(defaultFileUploads);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load saved draft (with migration for old format)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migrate: preguntasFrecuentes was a string, now it's an array
        if (
          typeof parsed.preguntasFrecuentes === "string" ||
          !Array.isArray(parsed.preguntasFrecuentes)
        ) {
          const oldText = parsed.preguntasFrecuentes || "";
          parsed.preguntasFrecuentes = oldText
            ? [{ pregunta: oldText, respuesta: "" }]
            : [{ pregunta: "", respuesta: "" }];
        }
        setData(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const visibleSteps = steps.filter(
    (s) => s.alwaysShow || s.showWhen?.(data)
  );

  const update = useCallback(
    <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => {
      setData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const updateFile = useCallback(
    <K extends keyof FileUploads>(key: K, value: FileUploads[K]) => {
      setFiles((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const goNext = () => {
    if (currentStep < visibleSteps.length - 1) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToStep = (idx: number) => {
    setDirection(idx > currentStep ? 1 : -1);
    setCurrentStep(idx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const formPayload = new globalThis.FormData();
      formPayload.append("formData", JSON.stringify(data));

      Object.entries(files).forEach(([key, file]) => {
        if (file) formPayload.append(key, file);
      });

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: formPayload,
      });

      if (!res.ok) throw new Error("Error al enviar");

      setSubmitted(true);
    } catch (err) {
      alert(
        "Hubo un error al enviar el formulario. Por favor intenta de nuevo."
      );
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToForm = () => {
    setSubmitted(false);
    setCurrentStep(0);
    setDirection(-1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewForm = () => {
    setSubmitted(false);
    setData(defaultFormData);
    setFiles(defaultFileUploads);
    setCurrentStep(0);
    setDirection(-1);
    localStorage.removeItem(STORAGE_KEY);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <SuccessScreen
        onBackToForm={handleBackToForm}
        onNewForm={handleNewForm}
      />
    );
  }

  const step = visibleSteps[currentStep];
  const progress = ((currentStep + 1) / visibleSteps.length) * 100;

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-zinc-950/80 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent-dark flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight">
                Alek Agency
              </span>
            </div>
            <div className="text-xs text-muted font-mono">
              {currentStep + 1}/{visibleSteps.length}
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-1 -mx-4 sm:-mx-6 bg-zinc-900">
            <motion.div
              className="h-full progress-shimmer rounded-r-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
      </header>

      {/* Step indicators - horizontal scroll on mobile */}
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 py-4 overflow-x-auto">
        <div className="flex gap-1.5 min-w-max">
          {visibleSteps.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goToStep(i)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                i === currentStep
                  ? "bg-accent-dark/30 text-accent-light border border-accent/30"
                  : i < currentStep
                  ? "bg-surface text-success border border-success/20"
                  : "bg-surface/50 text-muted border border-transparent hover:border-border"
              }`}
            >
              {i < currentStep ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                s.icon
              )}
              <span className="hidden sm:inline">{s.shortTitle}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Form content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pb-32">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step.id}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="py-8">
              {step.id === "info" && (
                <StepInfoGeneral data={data} update={update} />
              )}
              {step.id === "tono" && (
                <StepTono data={data} update={update} />
              )}
              {step.id === "servicios" && (
                <StepServicios data={data} update={update} />
              )}
              {step.id === "conocimiento" && (
                <StepConocimiento
                  data={data}
                  update={update}
                  files={files}
                  updateFile={updateFile}
                />
              )}
              {step.id === "atencion" && (
                <StepAtencion data={data} update={update} />
              )}
              {step.id === "manychat" && (
                <StepManyChat data={data} update={update} />
              )}
              {step.id === "crm" && (
                <StepCRM data={data} update={update} />
              )}
              {step.id === "google" && (
                <StepGoogle data={data} update={update} />
              )}
              {step.id === "publicacion" && (
                <StepPublicacion data={data} update={update} />
              )}
              {step.id === "marca" && (
                <StepMarca
                  data={data}
                  update={update}
                  files={files}
                  updateFile={updateFile}
                />
              )}
              {step.id === "acuerdo" && (
                <StepAcuerdo
                  data={data}
                  update={update}
                  onSubmit={handleSubmit}
                  submitting={submitting}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-zinc-950/90 border-t border-border/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={goPrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed text-zinc-400 hover:text-zinc-100 hover:bg-surface"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>

          {currentStep < visibleSteps.length - 1 ? (
            <button
              onClick={goNext}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-accent-dark hover:bg-accent-dark/80 text-white transition-all glow"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   STEP COMPONENTS
   ──────────────────────────────────────────── */

interface StepProps {
  data: OnboardingData;
  update: <K extends keyof OnboardingData>(key: K, val: OnboardingData[K]) => void;
}

interface StepPropsWithFiles extends StepProps {
  files: FileUploads;
  updateFile: <K extends keyof FileUploads>(
    key: K,
    val: FileUploads[K]
  ) => void;
}

function StepInfoGeneral({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={1}
        title="Información General"
        subtitle="Cuéntanos sobre tu negocio para empezar."
      />
      <Input
        label="Nombre de la empresa / inmobiliaria"
        required
        value={data.nombreEmpresa}
        onChange={(e) => update("nombreEmpresa", e.target.value)}
        placeholder="Ej: Inmobiliaria Los Pinos"
      />
      <Input
        label="Nombre del contacto principal"
        required
        value={data.nombreContacto}
        onChange={(e) => update("nombreContacto", e.target.value)}
        placeholder="Nombre de la persona que nos dará todo"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Teléfono del contacto"
          required
          type="tel"
          value={data.telefonoContacto}
          onChange={(e) => update("telefonoContacto", e.target.value)}
          placeholder="+52 55 1234 5678"
        />
        <Input
          label="Email del contacto"
          required
          type="email"
          value={data.emailContacto}
          onChange={(e) => update("emailContacto", e.target.value)}
          placeholder="contacto@empresa.com"
        />
      </div>

      <CheckboxGroup
        label="¿A qué se dedican exactamente?"
        required
        options={[
          { value: "venta", label: "Venta de propiedades" },
          { value: "renta", label: "Renta de propiedades" },
          {
            value: "administracion",
            label: "Administración de propiedades / gestión de inquilinos",
          },
          {
            value: "desarrollo",
            label: "Desarrollo inmobiliario",
          },
          { value: "comercial", label: "Bienes raíces comerciales" },
          { value: "otro", label: "Otro" },
        ]}
        values={data.giroNegocio}
        onChange={(v) => update("giroNegocio", v)}
      />
      {data.giroNegocio.includes("otro") && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          <Input
            label="Especifica"
            value={data.giroOtro}
            onChange={(e) => update("giroOtro", e.target.value)}
          />
        </motion.div>
      )}

      <Input
        label="¿En qué ciudad/zona operan?"
        required
        value={data.ciudadZona}
        onChange={(e) => update("ciudadZona", e.target.value)}
        placeholder="Ej: CDMX Zona Sur, Monterrey, Cancún"
      />
      <Input
        label="¿Cuántos agentes o personas atienden clientes?"
        type="number"
        value={data.numAgentes}
        onChange={(e) => update("numAgentes", e.target.value)}
        placeholder="Ej: 5"
      />

      <RadioGroup
        label="¿Tienen horario de atención definido?"
        required
        name="horario"
        options={[
          { value: "si", label: "Sí, tenemos horario definido" },
          { value: "24/7", label: "No, atendemos 24/7" },
          { value: "no", label: "No tenemos horario definido" },
        ]}
        value={data.horarioDefinido}
        onChange={(v) => update("horarioDefinido", v)}
      />
      {data.horarioDefinido === "si" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Input
            label="Horario entre semana"
            value={data.horarioEntreSemana}
            onChange={(e) =>
              update("horarioEntreSemana", e.target.value)
            }
            placeholder="Ej: 9:00 - 18:00"
          />
          <Input
            label="Horario fin de semana"
            value={data.horarioFinSemana}
            onChange={(e) =>
              update("horarioFinSemana", e.target.value)
            }
            placeholder="Ej: 10:00 - 14:00"
          />
        </motion.div>
      )}
    </div>
  );
}

function StepTono({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={2}
        title="Tono y Personalidad"
        subtitle="Define cómo hablará el bot con tus clientes."
      />
      <RadioGroup
        label="¿Cómo quieren que el bot les hable a sus clientes?"
        required
        name="tono"
        options={[
          { value: "formal", label: "Formal y profesional (usted)" },
          {
            value: "amigable",
            label: "Amigable pero profesional (tú)",
          },
          { value: "casual", label: "Casual y cercano" },
        ]}
        value={data.tonoBot}
        onChange={(v) => update("tonoBot", v)}
      />
      <RadioGroup
        label="¿El bot debe tener nombre?"
        name="nombreBot"
        options={[
          { value: "si", label: "Sí, quiero que tenga nombre" },
          { value: "no", label: "No, que hable como la empresa" },
        ]}
        value={data.nombreBot}
        onChange={(v) => update("nombreBot", v)}
      />
      {data.nombreBot === "si" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="¿Cómo se llama el bot?"
            value={data.nombreBotCustom}
            onChange={(e) => update("nombreBotCustom", e.target.value)}
            placeholder="Ej: Ana, Max, tu asistente"
          />
        </motion.div>
      )}
      <Textarea
        label="¿Hay palabras o frases que NUNCA deben usarse?"
        value={data.palabrasProhibidas}
        onChange={(e) => update("palabrasProhibidas", e.target.value)}
        placeholder="Escribe aquí las palabras o frases prohibidas..."
      />
      <Textarea
        label="¿Hay un saludo específico que quieran?"
        hint='Ej: "¡Hola! Bienvenido a [empresa]. ¿En qué puedo ayudarte?"'
        value={data.saludoEspecifico}
        onChange={(e) => update("saludoEspecifico", e.target.value)}
        placeholder="Escribe el saludo que deseas..."
      />
      <RadioGroup
        label="Idiomas de atención"
        required
        name="idiomas"
        options={[
          { value: "español", label: "Solo español" },
          { value: "es-en", label: "Español e inglés" },
          { value: "otro", label: "Otro (especificar)" },
        ]}
        value={data.idiomas}
        onChange={(v) => update("idiomas", v)}
      />
      {data.idiomas === "otro" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="Especifica los idiomas"
            value={data.idiomaOtro}
            onChange={(e) => update("idiomaOtro", e.target.value)}
          />
        </motion.div>
      )}
    </div>
  );
}

function StepServicios({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={3}
        title="Servicios Contratados"
        subtitle="Selecciona los servicios que contrataste. Según tu selección, te pediremos la información necesaria."
      />
      <CheckboxGroup
        label="¿Qué servicios contrataste?"
        required
        options={[
          {
            value: "chatbot-whatsapp",
            label: "🟢 Chatbot en WhatsApp",
          },
          {
            value: "chatbot-redes",
            label: "📱 Chatbot en Facebook / Instagram",
          },
          {
            value: "seguimiento-leads",
            label: "📊 Seguimiento automático de leads",
          },
          {
            value: "integracion-crm",
            label: "🔗 Integración con CRM",
          },
          {
            value: "citas-calendar",
            label: "📅 Citas automáticas con Google Calendar",
          },
          {
            value: "google-sheets",
            label: "📋 Base de datos en Google Sheets",
          },
          {
            value: "gmail-auto",
            label: "✉️ Emails automáticos con Gmail",
          },
          {
            value: "google-business",
            label: "⭐ Respuestas automáticas en Google My Business",
          },
          {
            value: "publicacion-propiedades",
            label: "🏠 Publicación automática de propiedades",
          },
        ]}
        values={data.serviciosContratados}
        onChange={(v) => update("serviciosContratados", v)}
      />
      {data.serviciosContratados.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <InfoBox>
            Basado en tu selección, te pediremos información específica en
            los siguientes pasos. Solo verás las secciones relevantes para
            tus servicios.
          </InfoBox>
        </motion.div>
      )}
    </div>
  );
}

function StepConocimiento({
  data,
  update,
  files,
  updateFile,
}: StepPropsWithFiles) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={4}
        title="Base de Conocimiento"
        subtitle="Estos archivos alimentan al chatbot. Sin ellos, no sabrá qué responder."
      />
      <InfoBox>
        Entre más información nos compartas, mejor va a funcionar tu
        chatbot. Si no tienes documentos formales, puedes escribir la
        información en un Word o en los campos de texto. Lo importante es
        que el bot tenga con qué trabajar.
      </InfoBox>

      <FileUpload
        label="Catálogo de propiedades disponibles"
        hint="Excel, CSV, PDF o link a sitio web. Incluye: nombre/ID, ubicación, precio, características, fotos."
        accept=".xlsx,.xls,.csv,.pdf,.doc,.docx"
        file={files.catalogoPropiedades}
        onChange={(f) => updateFile("catalogoPropiedades", f)}
      />
      {/* Preguntas frecuentes dinámicas */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-zinc-300">
              Preguntas frecuentes que reciben
            </label>
            <p className="text-xs text-muted mt-1">
              Agrega las preguntas que tus clientes hacen más seguido y cómo
              las responden. Entre más, mejor.
            </p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {data.preguntasFrecuentes.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 rounded-2xl border border-border bg-surface/30 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-accent/70">
                  FAQ #{index + 1}
                </span>
                {data.preguntasFrecuentes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const updated = data.preguntasFrecuentes.filter(
                        (_, i) => i !== index
                      );
                      update("preguntasFrecuentes", updated);
                    }}
                    className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-error transition-colors px-2 py-1 rounded-lg hover:bg-error/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Eliminar
                  </button>
                )}
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Pregunta
                </label>
                <input
                  type="text"
                  value={faq.pregunta}
                  onChange={(e) => {
                    const updated = [...data.preguntasFrecuentes];
                    updated[index] = {
                      ...updated[index],
                      pregunta: e.target.value,
                    };
                    update("preguntasFrecuentes", updated);
                  }}
                  placeholder="Ej: ¿Cuánto cuesta la renta?"
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-zinc-100 placeholder:text-zinc-600 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Respuesta
                </label>
                <textarea
                  value={faq.respuesta}
                  onChange={(e) => {
                    const updated = [...data.preguntasFrecuentes];
                    updated[index] = {
                      ...updated[index],
                      respuesta: e.target.value,
                    };
                    update("preguntasFrecuentes", updated);
                  }}
                  placeholder="Ej: A partir de $15,000 dependiendo la zona y el tamaño..."
                  rows={3}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-zinc-100 placeholder:text-zinc-600 text-sm resize-y"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => {
            update("preguntasFrecuentes", [
              ...data.preguntasFrecuentes,
              { pregunta: "", respuesta: "" },
            ]);
          }}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-dashed border-border hover:border-accent/50 text-sm text-zinc-400 hover:text-accent-light transition-all hover:bg-accent/5"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <Plus className="w-4 h-4" />
          Agregar otra pregunta frecuente
        </motion.button>
      </div>

      <FileUpload
        label="O sube un archivo con tus preguntas frecuentes"
        hint="Si ya tienes un documento con FAQs, súbelo aquí."
        accept=".xlsx,.xls,.csv,.pdf,.doc,.docx,.txt"
        file={files.preguntasFrecuentesArchivo}
        onChange={(f) => updateFile("preguntasFrecuentesArchivo", f)}
      />
      <FileUpload
        label="Políticas de la empresa"
        hint="Cancelación, requisitos para rentar, documentos, comisiones, procesos."
        accept=".pdf,.doc,.docx,.txt"
        file={files.politicasEmpresa}
        onChange={(f) => updateFile("politicasEmpresa", f)}
      />
      <FileUpload
        label="Manual de ventas o guía de agentes (opcional)"
        hint="Si tienen algún manual de cómo atienden a los clientes."
        accept=".pdf,.doc,.docx,.txt"
        file={files.manualVentas}
        onChange={(f) => updateFile("manualVentas", f)}
      />
      <RadioGroup
        label="¿Tienen sitio web?"
        name="sitioWeb"
        options={[
          { value: "si", label: "Sí" },
          { value: "no", label: "No" },
        ]}
        value={data.sitioWeb}
        onChange={(v) => update("sitioWeb", v)}
      />
      {data.sitioWeb === "si" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="URL del sitio web"
            type="url"
            value={data.urlSitioWeb}
            onChange={(e) => update("urlSitioWeb", e.target.value)}
            placeholder="https://www.tuempresa.com"
          />
        </motion.div>
      )}
    </div>
  );
}

function StepAtencion({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={5}
        title="Flujo de Atención y Escalamiento"
        subtitle="Define qué hace el bot vs. qué hace un humano."
      />
      <RadioGroup
        label="¿Qué debe hacer el bot cuando NO sabe la respuesta?"
        required
        name="accionNoSabe"
        options={[
          {
            value: "transferir-whatsapp",
            label: "Transferir a un agente humano por WhatsApp",
          },
          {
            value: "pedir-datos",
            label: 'Pedir datos de contacto y decir "un agente te contactará"',
          },
          { value: "llamar", label: "Ofrecer llamar por teléfono" },
          { value: "otro", label: "Otro" },
        ]}
        value={data.accionNoSabe}
        onChange={(v) => update("accionNoSabe", v)}
      />
      {data.accionNoSabe === "otro" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="Especifica"
            value={data.accionOtro}
            onChange={(e) => update("accionOtro", e.target.value)}
          />
        </motion.div>
      )}

      <Textarea
        label="¿A quién se transfieren los leads que el bot no puede resolver?"
        required
        hint="Nombre, teléfono y email de la(s) persona(s) que reciben leads."
        value={data.personasEscalamiento}
        onChange={(e) =>
          update("personasEscalamiento", e.target.value)
        }
        placeholder="Ej: Juan Pérez - 55 1234 5678 - juan@empresa.com"
      />
      <RadioGroup
        label="Si hay varios agentes, ¿cómo se asignan?"
        name="asignacion"
        options={[
          { value: "zona", label: "Por zona geográfica" },
          { value: "tipo", label: "Por tipo de propiedad" },
          { value: "aleatorio", label: "De forma aleatoria / round-robin" },
          { value: "unico", label: "Solo hay un agente" },
        ]}
        value={data.asignacionAgentes}
        onChange={(v) => update("asignacionAgentes", v)}
      />

      <CheckboxGroup
        label="¿Qué información debe capturar el bot de cada prospecto ANTES de transferir?"
        options={[
          { value: "nombre", label: "Nombre completo" },
          { value: "telefono", label: "Teléfono" },
          { value: "email", label: "Email" },
          { value: "tipo-propiedad", label: "Qué tipo de propiedad busca" },
          { value: "presupuesto", label: "Presupuesto" },
          { value: "zona", label: "Zona de interés" },
          {
            value: "preaprobacion",
            label: "Si ya tiene preaprobación de crédito",
          },
          { value: "otro", label: "Otro" },
        ]}
        values={data.datosCapturar}
        onChange={(v) => update("datosCapturar", v)}
      />
      {data.datosCapturar.includes("otro") && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="Especifica"
            value={data.datosCapturarOtro}
            onChange={(e) =>
              update("datosCapturarOtro", e.target.value)
            }
          />
        </motion.div>
      )}

      <RadioGroup
        label="¿Quieren recibir notificaciones cuando el bot capture un lead?"
        name="notificaciones"
        options={[
          { value: "email", label: "Sí, por email" },
          { value: "whatsapp", label: "Sí, por WhatsApp" },
          { value: "ambos", label: "Sí, ambos" },
          { value: "no", label: "No" },
        ]}
        value={data.notificacionLeads}
        onChange={(v) => update("notificacionLeads", v)}
      />
    </div>
  );
}

function StepManyChat({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={6}
        title="ManyChat y Cuentas de Meta"
        subtitle="Accesos necesarios para conectar tu chatbot con redes sociales y WhatsApp."
      />
      <InfoBox>
        Para que tu chatbot funcione en redes sociales y WhatsApp necesitamos:
        invitación como admin en ManyChat, rol de admin en tu página de
        Facebook, Instagram Business vinculado, y WhatsApp Business listo.
        En NINGÚN momento necesitamos tus contraseñas personales.
      </InfoBox>

      {/* ManyChat */}
      <div className="p-5 rounded-2xl border border-border bg-surface/30 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider">
          ManyChat
        </h3>
        <RadioGroup
          label="¿Ya tienen cuenta de ManyChat?"
          required
          name="tieneManyChat"
          options={[
            {
              value: "si",
              label: 'Sí — Invitaremos al equipo como admin (Settings → Team → Invite)',
            },
            {
              value: "no",
              label: "No — Necesitamos crear una cuenta",
            },
          ]}
          value={data.tieneManyChat}
          onChange={(v) => update("tieneManyChat", v)}
        />
        {data.tieneManyChat === "si" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <RadioGroup
              label="¿Qué plan tienen?"
              name="planManyChat"
              options={[
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
                { value: "no-se", label: "No sé" },
              ]}
              value={data.planManyChat}
              onChange={(v) => update("planManyChat", v)}
            />
            <RadioGroup
              label="¿Ya tienen flujos activos que NO debemos modificar?"
              name="flujosActivos"
              options={[
                { value: "si", label: "Sí" },
                { value: "no", label: "No" },
              ]}
              value={data.flujosActivos}
              onChange={(v) => update("flujosActivos", v)}
            />
            {data.flujosActivos === "si" && (
              <Textarea
                label="Describe cuáles flujos no debemos tocar"
                value={data.flujosActivosDetalle}
                onChange={(e) =>
                  update("flujosActivosDetalle", e.target.value)
                }
              />
            )}
            <CheckboxGroup
              label="¿Qué canales ya tienen conectados?"
              options={[
                {
                  value: "messenger",
                  label: "Facebook Messenger",
                },
                { value: "instagram", label: "Instagram" },
                { value: "whatsapp", label: "WhatsApp" },
                { value: "ninguno", label: "Ninguno aún" },
              ]}
              values={data.canalesConectados}
              onChange={(v) => update("canalesConectados", v)}
            />
          </motion.div>
        )}
      </div>

      {/* Facebook */}
      <div className="p-5 rounded-2xl border border-border bg-surface/30 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider">
          Facebook
        </h3>
        <RadioGroup
          label="¿Tienen página de Facebook para el negocio?"
          name="tieneFacebook"
          options={[
            { value: "si", label: "Sí" },
            { value: "no", label: "No" },
          ]}
          value={data.tieneFacebook}
          onChange={(v) => update("tieneFacebook", v)}
        />
        {data.tieneFacebook === "si" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <Input
              label="URL de la página de Facebook"
              type="url"
              value={data.urlFacebook}
              onChange={(e) => update("urlFacebook", e.target.value)}
              placeholder="https://facebook.com/tupagina"
            />
            <label className="flex items-start gap-3 p-3 rounded-xl border border-border bg-surface/50 cursor-pointer">
              <input
                type="checkbox"
                checked={data.adminFacebookConfirmado}
                onChange={(e) =>
                  update("adminFacebookConfirmado", e.target.checked)
                }
              />
              <span className="text-sm text-zinc-300">
                Ya agregué al equipo como administrador de la página de
                Facebook
              </span>
            </label>
          </motion.div>
        )}
      </div>

      {/* Instagram */}
      <div className="p-5 rounded-2xl border border-border bg-surface/30 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider">
          Instagram
        </h3>
        <RadioGroup
          label="¿Tienen cuenta de Instagram para el negocio?"
          name="tieneInstagram"
          options={[
            { value: "si", label: "Sí" },
            { value: "no", label: "No" },
          ]}
          value={data.tieneInstagram}
          onChange={(v) => update("tieneInstagram", v)}
        />
        {data.tieneInstagram === "si" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <Input
              label="@ de la cuenta"
              value={data.igHandle}
              onChange={(e) => update("igHandle", e.target.value)}
              placeholder="@tucuenta"
            />
            <RadioGroup
              label="¿Es cuenta Profesional o Business?"
              name="igBusiness"
              options={[
                { value: "si", label: "Sí" },
                { value: "no", label: "No" },
                { value: "no-se", label: "No sé" },
              ]}
              value={data.igBusiness}
              onChange={(v) => update("igBusiness", v)}
            />
            <RadioGroup
              label="¿Está vinculada a la página de Facebook?"
              name="igVinculadoFb"
              options={[
                { value: "si", label: "Sí" },
                { value: "no", label: "No" },
                { value: "no-se", label: "No sé" },
              ]}
              value={data.igVinculadoFb}
              onChange={(v) => update("igVinculadoFb", v)}
            />
          </motion.div>
        )}
      </div>

      {/* WhatsApp */}
      {data.serviciosContratados.includes("chatbot-whatsapp") && (
        <div className="p-5 rounded-2xl border border-border bg-surface/30 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider">
            WhatsApp Business
          </h3>
          <InfoBox>
            El número que conectes al chatbot dejará de funcionar en la app
            normal de WhatsApp. Asegúrate de que sea un número dedicado al
            negocio, no tu número personal.
          </InfoBox>
          <RadioGroup
            label="¿Ya tienen WhatsApp Business?"
            name="tieneWhatsAppBusiness"
            options={[
              { value: "si", label: "Sí" },
              { value: "no", label: "No" },
            ]}
            value={data.tieneWhatsAppBusiness}
            onChange={(v) => update("tieneWhatsAppBusiness", v)}
          />
          {data.tieneWhatsAppBusiness === "si" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Input
                label="Número de WhatsApp Business"
                type="tel"
                value={data.numeroWhatsApp}
                onChange={(e) =>
                  update("numeroWhatsApp", e.target.value)
                }
                placeholder="+52 55 1234 5678"
              />
              <RadioGroup
                label="¿Tienen cuenta de Meta Business Suite verificada?"
                name="metaBusinessVerificado"
                options={[
                  { value: "si", label: "Sí" },
                  { value: "no", label: "No" },
                  { value: "no-se", label: "No sé" },
                ]}
                value={data.metaBusinessVerificado}
                onChange={(v) =>
                  update("metaBusinessVerificado", v)
                }
              />
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

function StepCRM({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={7}
        title="CRM y Base de Datos"
        subtitle="Necesitamos saber cómo manejas tus clientes actualmente."
      />
      <RadioGroup
        label="¿Ya usan algún CRM o sistema para gestionar clientes?"
        required
        name="tieneCRM"
        options={[
          { value: "si", label: "Sí, ya usamos un CRM" },
          { value: "no", label: "No, no usamos nada" },
          {
            value: "quiero",
            label: "No, pero nos gustaría tener uno",
          },
        ]}
        value={data.tieneCRM}
        onChange={(v) => update("tieneCRM", v)}
      />
      {data.tieneCRM === "si" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <RadioGroup
            label="¿Cuál CRM usan?"
            name="cualCRM"
            options={[
              { value: "salesforce", label: "Salesforce" },
              { value: "hubspot", label: "HubSpot" },
              { value: "pipedrive", label: "Pipedrive" },
              { value: "monday", label: "Monday" },
              { value: "notion", label: "Notion" },
              { value: "sheets", label: "Excel / Google Sheets" },
              {
                value: "inmobiliario",
                label: "Software inmobiliario (Inmuebles24 Pro, Nocnok, EasyBroker, etc.)",
              },
              { value: "otro", label: "Otro" },
            ]}
            value={data.cualCRM}
            onChange={(v) => update("cualCRM", v)}
          />
          {data.cualCRM === "otro" && (
            <Input
              label="¿Cuál?"
              value={data.crmOtro}
              onChange={(e) => update("crmOtro", e.target.value)}
            />
          )}
          <RadioGroup
            label="¿Tiene tu CRM una API o integraciones?"
            name="crmTieneAPI"
            options={[
              { value: "si", label: "Sí" },
              { value: "no", label: "No" },
              { value: "no-se", label: "No sé" },
            ]}
            value={data.crmTieneAPI}
            onChange={(v) => update("crmTieneAPI", v)}
          />
          <InfoBox>
            Necesitamos acceso a tu CRM con permisos de lectura y escritura.
            Crea una cuenta de usuario para nosotros. NUNCA compartas la
            contraseña de tu cuenta personal.
          </InfoBox>
        </motion.div>
      )}
      {(data.tieneCRM === "no" || data.tieneCRM === "quiero") && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <InfoBox>
            Te montamos una base de datos con Supabase (servicio seguro en
            la nube) para almacenar tus leads y propiedades. No tiene costo
            adicional para ti en el plan básico.
          </InfoBox>
        </motion.div>
      )}

      <RadioGroup
        label="¿Cómo manejan actualmente los contactos de clientes interesados?"
        name="manejoContactos"
        options={[
          { value: "excel", label: "En un Excel o Google Sheets" },
          { value: "telefono", label: "En la app de contactos del teléfono" },
          { value: "cuaderno", label: "En un cuaderno / de memoria" },
          { value: "crm", label: "Ya en un CRM" },
          { value: "otro", label: "Otro" },
        ]}
        value={data.manejoContactosActual}
        onChange={(v) => update("manejoContactosActual", v)}
      />
    </div>
  );
}

function StepGoogle({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={8}
        title="Accesos a Google"
        subtitle="Para conectar Calendar, Sheets, Gmail o Google My Business."
      />
      <InfoBox>
        Para las integraciones con Google, te enviaremos un link de
        autorización (OAuth). Solo necesitas hacer clic, iniciar sesión y
        aceptar permisos. En NINGÚN momento necesitamos tu contraseña de
        Google.
      </InfoBox>
      <RadioGroup
        label="¿Qué tipo de cuenta de Google usan?"
        name="tipoCuentaGoogle"
        options={[
          {
            value: "workspace",
            label: "Google Workspace (@suempresa.com)",
          },
          { value: "gmail", label: "Gmail normal (@gmail.com)" },
        ]}
        value={data.tipoCuentaGoogle}
        onChange={(v) => update("tipoCuentaGoogle", v)}
      />
      <CheckboxGroup
        label="¿Qué servicios de Google necesitamos conectar?"
        options={[
          {
            value: "calendar",
            label: "Google Calendar (agendar citas/visitas automáticamente)",
          },
          {
            value: "sheets",
            label: "Google Sheets (base de datos de propiedades o leads)",
          },
          {
            value: "gmail",
            label: "Gmail (enviar emails automáticos)",
          },
          {
            value: "mybusiness",
            label: "Google My Business (responder reseñas automáticamente)",
          },
        ]}
        values={data.serviciosGoogle}
        onChange={(v) => update("serviciosGoogle", v)}
      />
    </div>
  );
}

function StepPublicacion({ data, update }: StepProps) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={9}
        title="Publicación de Propiedades"
        subtitle="Automatiza la publicación en portales inmobiliarios."
      />
      <CheckboxGroup
        label="¿En qué portales publican propiedades?"
        options={[
          { value: "inmuebles24", label: "Inmuebles24" },
          { value: "segundamano", label: "Segundamano / Vivanuncios" },
          { value: "metroscubicos", label: "Metros Cúbicos" },
          { value: "easybroker", label: "EasyBroker" },
          { value: "nocnok", label: "Nocnok" },
          { value: "fb-marketplace", label: "Facebook Marketplace" },
          { value: "otro", label: "Otro" },
        ]}
        values={data.portalesPublicacion}
        onChange={(v) => update("portalesPublicacion", v)}
      />
      {data.portalesPublicacion.includes("otro") && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
        >
          <Input
            label="Especifica el portal"
            value={data.portalOtro}
            onChange={(e) => update("portalOtro", e.target.value)}
          />
        </motion.div>
      )}
      <RadioGroup
        label="¿Quieren que las publicaciones se hagan automáticamente al agregar una propiedad nueva?"
        name="publicacionAutomatica"
        options={[
          { value: "si", label: "Sí" },
          { value: "no", label: "No" },
        ]}
        value={data.publicacionAutomatica}
        onChange={(v) => update("publicacionAutomatica", v)}
      />
    </div>
  );
}

function StepMarca({
  data,
  update,
  files,
  updateFile,
}: StepPropsWithFiles) {
  return (
    <div className="space-y-6">
      <SectionTitle
        number={10}
        title="Materiales de Marca"
        subtitle="Opcional pero recomendado para personalizar tu chatbot."
      />
      <FileUpload
        label="Logo de la empresa"
        hint="Formatos: PNG, SVG, JPG"
        accept=".png,.svg,.jpg,.jpeg,.webp"
        file={files.logo}
        onChange={(f) => updateFile("logo", f)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Color principal de la marca"
          value={data.colorPrincipal}
          onChange={(e) => update("colorPrincipal", e.target.value)}
          placeholder="Ej: #1a1a2e o Azul marino"
        />
        <Input
          label="Color secundario"
          value={data.colorSecundario}
          onChange={(e) => update("colorSecundario", e.target.value)}
          placeholder="Ej: #e94560 o Rojo"
        />
      </div>
      <FileUpload
        label="Guía de marca o manual de identidad (opcional)"
        accept=".pdf,.doc,.docx,.ppt,.pptx"
        file={files.guiaMarca}
        onChange={(f) => updateFile("guiaMarca", f)}
      />
    </div>
  );
}

function StepAcuerdo({
  data,
  update,
  onSubmit,
  submitting,
}: StepProps & { onSubmit: () => void; submitting: boolean }) {
  const allChecked =
    data.acuerdoUsoInfo &&
    data.acuerdoNoContrasenas &&
    data.acuerdoAccesoPlataformas &&
    data.acuerdoRevocacion;

  return (
    <div className="space-y-6">
      <SectionTitle
        number={11}
        title="Acuerdo y Envío"
        subtitle="Lee y acepta los términos antes de enviar."
      />
      <div className="p-6 rounded-2xl border border-border bg-surface/30 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-200 mb-4">
          Acuerdo de uso de información
        </h3>
        {[
          {
            key: "acuerdoUsoInfo" as const,
            text: "Entiendo que la información proporcionada será utilizada EXCLUSIVAMENTE para configurar las automatizaciones contratadas.",
          },
          {
            key: "acuerdoNoContrasenas" as const,
            text: "Entiendo que Alek Agency NO almacenará contraseñas personales ni accederá a información fuera del alcance del proyecto.",
          },
          {
            key: "acuerdoAccesoPlataformas" as const,
            text: "Autorizo a Alek Agency a acceder a las plataformas indicadas durante la vigencia del proyecto.",
          },
          {
            key: "acuerdoRevocacion" as const,
            text: "Al finalizar el proyecto, los accesos serán revocados o transferidos según lo acordado.",
          },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-start gap-3 p-3 rounded-xl border border-border hover:border-border-light bg-surface/50 cursor-pointer transition-all"
          >
            <input
              type="checkbox"
              checked={data[item.key]}
              onChange={(e) => update(item.key, e.target.checked)}
              className="mt-0.5"
            />
            <span className="text-sm text-zinc-300 leading-relaxed">
              {item.text}
            </span>
          </label>
        ))}
      </div>

      <motion.button
        onClick={onSubmit}
        disabled={!allChecked || submitting}
        className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold bg-accent-dark hover:bg-accent-dark/80 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed glow"
        whileHover={allChecked && !submitting ? { scale: 1.01 } : {}}
        whileTap={allChecked && !submitting ? { scale: 0.99 } : {}}
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Enviar Formulario
          </>
        )}
      </motion.button>
    </div>
  );
}

function SuccessScreen({
  onBackToForm,
  onNewForm,
}: {
  onBackToForm: () => void;
  onNewForm: () => void;
}) {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-8"
        >
          <Check className="w-10 h-10 text-success" />
        </motion.div>
        <h1 className="text-3xl font-bold tracking-tight mb-4 glow-text">
          ¡Formulario enviado!
        </h1>
        <p className="text-muted text-lg leading-relaxed">
          Gracias por completar tu información. El equipo de{" "}
          <span className="text-accent-light font-medium">
            Alek Agency
          </span>{" "}
          revisará todo y te contactará pronto para comenzar con tus
          automatizaciones.
        </p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col gap-3"
        >
          <button
            onClick={onBackToForm}
            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-2xl text-sm font-semibold bg-accent-dark hover:bg-accent-dark/80 text-white transition-all glow"
          >
            <ChevronLeft className="w-4 h-4" />
            Revisar y ajustar respuestas
          </button>
          <button
            onClick={onNewForm}
            className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-2xl text-sm font-medium border border-border text-zinc-400 hover:text-zinc-100 hover:bg-surface hover:border-border-light transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Llenar formulario nuevo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 p-4 rounded-xl bg-surface border border-border"
        >
          <p className="text-xs text-muted font-mono">
            Tus respuestas se mantienen guardadas. Puedes volver a revisarlas
            o cerrar esta ventana.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
