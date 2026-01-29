import { useState, useMemo } from 'react';
import { Calculator, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CalculatorState {
  squareMeters: number;
  paintType: 'basic' | 'premium' | 'professional';
  needsWrapping: boolean;
  needsCleaning: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

const PAINT_PRICES = {
  basic: 8, // €/m²
  premium: 12, // €/m²
  professional: 16, // €/m²
};

const PAINT_LABELS = {
  basic: 'Pintura Estándar',
  premium: 'Pintura Premium',
  professional: 'Pintura Profesional',
};

const PAINT_DESCRIPTIONS = {
  basic: 'Pintura de calidad estándar',
  premium: 'Pintura de larga duración',
  professional: 'Pintura profesional con garantía',
};

const DIFFICULTY_MULTIPLIERS = {
  easy: 1,
  medium: 1.15,
  hard: 1.35,
};

export default function BudgetCalculator() {
  const [state, setState] = useState<CalculatorState>({
    squareMeters: 50,
    paintType: 'premium',
    needsWrapping: false,
    needsCleaning: false,
    difficulty: 'medium',
  });

  const [showDetails, setShowDetails] = useState(false);

  // Cálculos
  const calculations = useMemo(() => {
    const basePricePerM2 = PAINT_PRICES[state.paintType];
    const difficultyMultiplier = DIFFICULTY_MULTIPLIERS[state.difficulty];
    
    const paintCost = state.squareMeters * basePricePerM2 * difficultyMultiplier;
    const wrappingCost = state.needsWrapping ? state.squareMeters * 2 : 0;
    const cleaningCost = state.needsCleaning ? 150 : 0;
    
    const subtotal = paintCost + wrappingCost + cleaningCost;
    const discount = state.squareMeters > 100 ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    return {
      paintCost,
      wrappingCost,
      cleaningCost,
      subtotal,
      discount,
      total,
      pricePerM2: (total / state.squareMeters).toFixed(2),
    };
  }, [state]);

  const handleSquareMetersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, parseInt(e.target.value) || 0);
    setState(prev => ({ ...prev, squareMeters: value }));
  };

  const handleWhatsAppClick = () => {
    const message = `Hola, me gustaría solicitar un presupuesto para pintura. Detalles:\n- Metros cuadrados: ${state.squareMeters}m²\n- Tipo de pintura: ${PAINT_LABELS[state.paintType]}\n- Necesita envolturas: ${state.needsWrapping ? 'Sí' : 'No'}\n- Necesita limpieza: ${state.needsCleaning ? 'Sí' : 'No'}\n- Dificultad: ${state.difficulty}\n- Presupuesto estimado: €${calculations.total.toFixed(2)}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/34XXXXXXXXX?text=${encodedMessage}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+34XXXXXXXXX';
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Calculator className="text-blue-600" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Calculadora de Presupuesto</h2>
            <p className="text-sm text-gray-600">Obtén tu presupuesto en 30 segundos</p>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        
        {/* Metros Cuadrados */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            ¿Cuántos metros cuadrados necesitas pintar?
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="500"
              value={state.squareMeters}
              onChange={handleSquareMetersChange}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg min-w-fit">
              <input
                type="number"
                min="1"
                value={state.squareMeters}
                onChange={handleSquareMetersChange}
                className="w-16 bg-transparent text-lg font-bold text-blue-600 text-center border-none outline-none"
              />
              <span className="text-gray-600 font-medium">m²</span>
            </div>
          </div>
        </div>

        {/* Tipo de Pintura */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Tipo de Pintura
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['basic', 'premium', 'professional'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setState(prev => ({ ...prev, paintType: type }))}
                className={`p-4 rounded-lg border-2 transition-all ${
                  state.paintType === type
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-sm font-semibold text-gray-900">{PAINT_LABELS[type]}</div>
                <div className="text-xs text-gray-600 mt-1">{PAINT_DESCRIPTIONS[type]}</div>
                <div className="text-lg font-bold text-blue-600 mt-2">€{PAINT_PRICES[type]}/m²</div>
              </button>
            ))}
          </div>
        </div>

        {/* Dificultad */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Dificultad del Trabajo
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['easy', 'medium', 'hard'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setState(prev => ({ ...prev, difficulty: level }))}
                className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                  state.difficulty === level
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {level === 'easy' && '⭐ Fácil'}
                {level === 'medium' && '⭐⭐ Normal'}
                {level === 'hard' && '⭐⭐⭐ Difícil'}
              </button>
            ))}
          </div>
        </div>

        {/* Opciones Adicionales */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={state.needsWrapping}
              onChange={(e) => setState(prev => ({ ...prev, needsWrapping: e.target.checked }))}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900 group-hover:text-blue-600">
                Necesita envolturas (protección)
              </div>
              <div className="text-xs text-gray-600">+€2/m² - Plásticos y cintas protectoras</div>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={state.needsCleaning}
              onChange={(e) => setState(prev => ({ ...prev, needsCleaning: e.target.checked }))}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900 group-hover:text-blue-600">
                Limpieza post-obra
              </div>
              <div className="text-xs text-gray-600">+€150 - Limpieza completa del espacio</div>
            </div>
          </label>
        </div>

        {/* Desglose de Costos */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <span className="font-medium text-gray-900">Ver desglose de costos</span>
          <ChevronDown 
            size={20} 
            className={`text-gray-600 transition-transform ${showDetails ? 'rotate-180' : ''}`}
          />
        </button>

        {showDetails && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Pintura ({state.squareMeters}m² × €{PAINT_PRICES[state.paintType]}):</span>
              <span className="font-medium">€{calculations.paintCost.toFixed(2)}</span>
            </div>
            {state.needsWrapping && (
              <div className="flex justify-between">
                <span className="text-gray-600">Envolturas ({state.squareMeters}m² × €2):</span>
                <span className="font-medium">€{calculations.wrappingCost.toFixed(2)}</span>
              </div>
            )}
            {state.needsCleaning && (
              <div className="flex justify-between">
                <span className="text-gray-600">Limpieza:</span>
                <span className="font-medium">€{calculations.cleaningCost.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-2 flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">€{calculations.subtotal.toFixed(2)}</span>
            </div>
            {calculations.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Descuento ({'>'}100m²):</span>
                <span className="font-medium">-€{calculations.discount.toFixed(2)}</span>
              </div>
            )}
          </div>
        )}

        {/* Precio Total */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="text-sm opacity-90 mb-2">Presupuesto estimado</div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">€{calculations.total.toFixed(2)}</span>
            <span className="text-lg opacity-75">/ {state.squareMeters}m²</span>
          </div>
          <div className="text-xs opacity-75 mt-3">
            €{calculations.pricePerM2}/m² • Presupuesto sin compromiso
          </div>
        </div>

        {/* CTAs */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCallClick}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            <Phone size={20} />
            <span>Llamar</span>
          </button>
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
          >
            <MessageCircle size={20} />
            <span>WhatsApp</span>
          </button>
        </div>

        {/* Nota de confianza */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-sm text-green-900">
            ✓ <span className="font-semibold">Presupuesto sin compromiso</span> • Respuesta en menos de 2 horas
          </p>
        </div>
      </div>
    </div>
  );
}
