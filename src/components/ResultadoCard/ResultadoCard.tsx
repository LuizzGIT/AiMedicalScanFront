import * as S from './ResultadoCard.styles'

interface ResultadoCardProps {
  idExame: string;
  observacoes: string[];
}
 
export function ResultadoCard({ idExame, observacoes }: ResultadoCardProps) {
  return (
    <S.Card>
      <S.Label>Resultado da análise</S.Label>
      <S.Id>{idExame}</S.Id>
      {observacoes.map((obs, i) => (
        <S.Observacao key={i}>{obs}</S.Observacao>
      ))}
    </S.Card>
  );
}