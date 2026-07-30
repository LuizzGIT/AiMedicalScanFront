import React, { useRef } from 'react';
import styled from 'styled-components';
 
interface UploadCardProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  preview?: string | null;
}
 
const Card = styled.div`
  border: 2px dashed #CBD5E1;
  border-radius: 16px;
  padding: 48px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  background: #F8FAFC;
  transition: border-color 0.2s;
 
  &:hover {
    border-color: #3B82F6;
  }
`;
 
const Preview = styled.img`
  max-width: 100%;
  max-height: 260px;
  border-radius: 10px;
  object-fit: contain;
  border: 1px solid #E2E8F0;
`;
 
const UploadButton = styled.button`
  background: #1E40AF;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 28px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  font-family: inherit;
 
  &:hover:not(:disabled) {
    background: #1D4ED8;
  }
 
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
 
const HiddenInput = styled.input`
  display: none;
`;
 
const Hint = styled.p`
  color: #94A3B8;
  font-size: 13px;
  margin: 0;
`;
 
export function UploadCard({ onFileSelect, disabled, preview }: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
 
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  }
 
  return (
    <Card>
      {preview && <Preview src={preview} alt="Pré-visualização do exame" />}
      <UploadButton
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {preview ? 'Trocar imagem' : 'Selecionar imagem do exame'}
      </UploadButton>
      <Hint>PNG, JPG ou JPEG · Máximo 10 MB</Hint>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleChange}
      />
    </Card>
  );
}