import { useState } from 'react';
import { UploadCard } from '../../components/UploadCard/UploadCard';
import { ResultadoCard } from '../../components/ResultadoCard/ResultadoCard';
import { useDiagnostico } from '../../hooks/useDiagnostico';
import * as S from './Home.styles'
 

export function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { resultado, loading, erro, analisar } = useDiagnostico();
 
  function handleFileSelect(selected: File) {
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }
 
  async function handleAnalisar() {
    if (!file) return;
    await analisar(file);
  }
 
  return (
    <S.Page>
      <S.Container>
        <S.Header>
          <S.Title>Medical Scanner</S.Title>
          <S.Subtitle>Envie uma imagem de exame para análise visual automatizada</S.Subtitle>
        </S.Header>
 
        <UploadCard
          onFileSelect={handleFileSelect}
          disabled={loading}
          preview={preview}
        />
 
        {file && !loading && (
          <S.AnalisarButton onClick={handleAnalisar} disabled={loading}>
            Analisar exame
          </S.AnalisarButton>
        )}
 
        {loading && (
          <S.LoadingText>Analisando imagem... isso pode levar alguns segundos.</S.LoadingText>
        )}
 
        {erro && <S.ErroText>{erro}</S.ErroText>}
 
        {resultado && (
          <ResultadoCard
            idExame={resultado.idExame}
            observacoes={resultado.resultadoExame.medicalObservations}
          />
        )}
      </S.Container>
    </S.Page>
  );
}
 