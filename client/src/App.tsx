import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// Páginas de Barrios
import LocationAlcorcon from "./pages/LocationAlcorcon";
import LocationParkeLisboa from "./pages/LocationParkeLisboa";
import LocationTresaguas from "./pages/LocationTresaguas";
import LocationZonaCentro from "./pages/LocationZonaCentro";
import LocationPoligonoIndustrial from "./pages/LocationPoligonoIndustrial";
import LocationResidencial from "./pages/LocationResidencial";
import LocationBarrioEstacion from "./pages/LocationBarrioEstacion";
import LocationZonaNorte from "./pages/LocationZonaNorte";
import LocationZonaSur from "./pages/LocationZonaSur";

// Páginas de Servicios
import ServicePinturaInterior from "./pages/ServicePinturaInterior";
import ServiceEmergencias24h from "./pages/ServiceEmergencias24h";
import ServiceHumedadManchas from "./pages/ServiceHumedadManchas";
import ServiceDormitorios from "./pages/ServiceDormitorios";
import ServiceSalones from "./pages/ServiceSalones";
import ServiceCocinas from "./pages/ServiceCocinas";
import ServiceBanos from "./pages/ServiceBanos";
import ServiceLocalesComerciales from "./pages/ServiceLocalesComerciales";


function Router() {
  return (
    <Switch>
      {/* PÁGINA PRINCIPAL */}
      <Route path={"/"} component={Home} />

      {/* PÁGINAS DE BARRIOS ALCORCÓN */}
      <Route path={"/alcorcon"} component={LocationAlcorcon} />
      <Route path={"/alcorcon/parque-lisboa"} component={LocationParkeLisboa} />
      <Route path={"/alcorcon/tresaguas"} component={LocationTresaguas} />
      <Route path={"/alcorcon/zona-centro"} component={LocationZonaCentro} />
      <Route path={"/alcorcon/poligono-industrial"} component={LocationPoligonoIndustrial} />
      <Route path={"/alcorcon/residencial"} component={LocationResidencial} />
      <Route path={"/alcorcon/barrio-estacion"} component={LocationBarrioEstacion} />
      <Route path={"/alcorcon/zona-norte"} component={LocationZonaNorte} />
      <Route path={"/alcorcon/zona-sur"} component={LocationZonaSur} />

      {/* PÁGINAS DE SERVICIOS */}
      <Route path={"/servicios/pintura-interior"} component={ServicePinturaInterior} />
      <Route path={"/servicios/emergencias-24h"} component={ServiceEmergencias24h} />
      <Route path={"/servicios/humedad-manchas"} component={ServiceHumedadManchas} />
      <Route path={"/servicios/dormitorios"} component={ServiceDormitorios} />
      <Route path={"/servicios/salones"} component={ServiceSalones} />
      <Route path={"/servicios/cocinas"} component={ServiceCocinas} />
      <Route path={"/servicios/baños"} component={ServiceBanos} />
      <Route path={"/servicios/locales-comerciales"} component={ServiceLocalesComerciales} />

      {/* RUTAS DE ERROR */}
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
