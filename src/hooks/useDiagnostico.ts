import { useState } from 'react';
import { analisarExame } from '../services/api';
import type { ExameResult } from '../types';
 
interface DiagnosticoState {
  resultado: ExameResult | null;
  loading: boolean;
  erro: string | null;
}
 
async function traduzirParaPortugues(texto: string): Promise<string> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(texto)}`;
    const response = await fetch(url);
    const data = await response.json();
 
    // A API retorna um array aninhado e junta todos os fragmentos traduzidos
    const traduzido = data[0]
      .map((fragmento: string[]) => fragmento[0])
      .join('');
 
    return traduzido;
  } catch {
    // Se a tradução falhar, retorna o texto original em inglês
    return texto;
  }
}
 
export function useDiagnostico() {
  const [state, setState] = useState<DiagnosticoState>({
    resultado: null,
    loading: false,
    erro: null,
  });
 
  async function analisar(file: File) {
    setState({ resultado: null, loading: true, erro: null });
 
    try {
      const resultado = await analisarExame(file);
 
      // Traduz cada observação retornada pelo backend
      const observacoesTrauzidas = await Promise.all(
        resultado.resultadoExame.medicalObservations.map(traduzirParaPortugues)
      );
 
      setState({
        resultado: {
          ...resultado,
          resultadoExame: {
            ...resultado.resultadoExame,
            medicalObservations: observacoesTrauzidas,
          },
        },
        loading: false,
        erro: null,
      });
    } catch (err) {
      setState({
        resultado: null,
        loading: false,
        erro: 'Não foi possível analisar a imagem. Verifique se o servidor está rodando.',
      });
    }
  }
 
  return { ...state, analisar };
}
