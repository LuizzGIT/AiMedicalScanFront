import styled from 'styled-components';

export const Page = styled.main`
  min-height: 100vh;
  background: #F1F5F9;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 64px 16px;
`;
 
export const Container = styled.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;
 
export const Header = styled.div`
  text-align: center;
`;
 
export const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #0F172A;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
`;
 
export const Subtitle = styled.p`
  font-size: 15px;
  color: #64748B;
  margin: 0;
`;
 
export const AnalisarButton = styled.button`
  width: 100%;
  background: #1E40AF;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 14px;
  font-size: 16px;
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
 
export const LoadingText = styled.p`
  text-align: center;
  color: #64748B;
  font-size: 14px;
  margin: 0;
`;
 
export const ErroText = styled.p`
  text-align: center;
  color: #DC2626;
  font-size: 14px;
  margin: 0;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  border-radius: 8px;
  padding: 12px;
`;