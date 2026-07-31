import React, { useRef } from 'react';
import * as S from './UploadCard.styles';

interface UploadCardProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  preview?: string | null;
}

 
export function UploadCard({ onFileSelect, disabled, preview }: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
 
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  }
 
  return (
    <S.Card>
      {preview && <S.Preview src={preview} alt="Pré-visualização do exame" />}
      <S.UploadButton
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {preview ? 'Trocar imagem' : 'Selecionar imagem do exame'}
      </S.UploadButton>
      <S.Hint>PNG, JPG ou JPEG · Máximo 10 MB</S.Hint>
      <S.HiddenInput
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleChange}
      />
    </S.Card>
  );
}