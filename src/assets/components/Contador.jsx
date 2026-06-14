import { useState, useEffect } from "react";
import { differenceInDays, addDays, intervalToDuration } from "date-fns";

export default function Contador() {
  // Fecha de inicio: 13 de Marzo de 2021
  const fechaInicio = new Date(2021, 2, 13, 0, 0, 0);

  // Función que calcula el tiempo acumulado en días totales
  const calcularTiempo = () => {
    const ahora = new Date();
    
    // 1. Obtenemos el total absoluto de días transcurridos
    const totalDias = differenceInDays(ahora, fechaInicio);
    
    // 2. Le sumamos esos días a la fecha inicial para ver cuánto "resto" queda
    const fechaConDiasSumados = addDays(fechaInicio, totalDias);
    
    // 3. Calculamos las horas, minutos y segundos restantes de ese último día
    const resto = intervalToDuration({ start: fechaConDiasSumados, end: ahora });

    return {
      dias: totalDias,
      horas: resto.hours || 0,
      minutos: resto.minutes || 0,
      segundos: resto.seconds || 0,
    };
  };

  const [tiempo, setTiempo] = useState(calcularTiempo);

  useEffect(() => {
    const idIntervalo = setInterval(() => {
      setTiempo(calcularTiempo());
    }, 1000);

    return () => clearInterval(idIntervalo);
  }, []);

  const f = (num) => String(num).padStart(2, "0");

  return (
    <div className="splash__contador">
      <p className="splash__contador-titulo">Tiempo transcurrido en nuestra aventura</p>
      <div className="splash__contador-grid">
        <div className="splash__contador-bloque">
          {/* Mostramos el número de días tal cual, sin importar que tenga 3 o 4 dígitos */}
          <span className="num">{tiempo.dias}</span>
          <span className="lbl">Días</span>
        </div>
        <div className="splash__contador-bloque">
          <span className="num">{f(tiempo.horas)}</span>
          <span className="lbl">Horas</span>
        </div>
        <div className="splash__contador-bloque">
          <span className="num">{f(tiempo.minutos)}</span>
          <span className="lbl">Min</span>
        </div>
        <div className="splash__contador-bloque">
          <span className="num">{f(tiempo.segundos)}</span>
          <span className="lbl">Seg</span>
        </div>
      </div>
    </div>
  );
}