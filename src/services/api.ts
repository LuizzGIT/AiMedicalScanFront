import axios from 'axios';
import type { ExameResult } from '../types';
 
const api = axios.create({
  baseURL: 'http://localhost:5068',
  timeout: 600000, // 10 minutos — o modelo de visão pode demorar em CPU
});
 
export async function analisarExame(imagem: File): Promise<ExameResult> {
  const formData = new FormData();
  formData.append('imagem', imagem);
 
  const { data } = await api.post<ExameResult>('/api/diagnosticos', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
 
  return data;
}
 