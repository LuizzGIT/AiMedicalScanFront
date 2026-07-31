import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Card = styled.div`
  background: #fff;
  border: 1px solid #E2E8F0;
  border-radius: 16px;
  padding: 32px;
  animation: ${fadeIn} 0.3s ease;
`;

export const Label = styled.p`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #94A3B8;
  margin: 0 0 8px;
`;

export const Id = styled.p`
  font-size: 12px;
  color: #CBD5E1;
  font-family: 'Courier New', monospace;
  margin: 0 0 24px;
`;

export const Observacao = styled.p`
  font-size: 15px;
  line-height: 1.7;
  color: #1E293B;
  margin: 0;
  white-space: pre-wrap;
`;