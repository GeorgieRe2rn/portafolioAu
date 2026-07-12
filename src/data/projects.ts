import yaaxHome from "../assets/yaax/home.png";
import yaaxHombre from "../assets/yaax/hombre.png";
import yaaxMujer from "../assets/yaax/mujer.png";
import yaaxAdmin from "../assets/yaax/admin.png";
import yaaxDetalle from "../assets/yaax/detalle.png";
import yaaxCard from "../assets/yaax/card.png";
import yaaxCliente from "../assets/yaax/cliente.png";
import yaaxSeguimiento from "../assets/yaax/seguimiento.png";
import yaaxBilletera from "../assets/yaax/billetera.png";
import yaaxOtp from "../assets/yaax/otp.png";
import yaaxCarrito from "../assets/yaax/carrito.png";

import predInicio from "../assets/pred/inicio.png";
import predPrediccion from "../assets/pred/prediccion.png";
import predPrediccion2 from "../assets/pred/prediccion2.png";
import predStats from "../assets/pred/stats.png";
import predParleys from "../assets/pred/parleys.png";
import predBracket from "../assets/pred/bracket.png";

export const projects = [
  {
    title: "Yáax: E-commerce",
    description:
      "Plataforma de comercio digital con flujo de compra, pagos, historial y administración para ofrecer una experiencia más completa al usuario.",
    stack: ["React", "TypeScript", "Tailwind", "UI/UX"],
    layout: ["sm:col-span-2 xl:col-span-7 xl:row-span-2", "sm:col-span-2 xl:col-span-5", "sm:col-span-2 xl:col-span-5", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4"],
    images: [
      yaaxHome,
      yaaxHombre,
      yaaxMujer,
      yaaxAdmin,
      yaaxDetalle,
      yaaxCard,
      yaaxCliente,
      yaaxSeguimiento,
      yaaxBilletera,
      yaaxOtp,
      yaaxCarrito,
    ],
  },
  {
    title: "Predicción Deportiva",
    description:
      "Dashboard para seguimiento de pronósticos y analítica deportiva con una estructura visual enfocada en la comprensión rápida de datos.",
    stack: ["React", "Framer Motion", "Design System"],
    layout: ["sm:col-span-2 xl:col-span-7 xl:row-span-2", "sm:col-span-2 xl:col-span-5", "sm:col-span-2 xl:col-span-5", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4", "sm:col-span-2 xl:col-span-4"],
    images: [predInicio, predPrediccion, predPrediccion2, predStats, predParleys, predBracket],
  },
];