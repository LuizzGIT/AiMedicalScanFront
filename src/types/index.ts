export interface DiagnosticDetails {
  medicalObservations: string[];
}

export interface ExameResult {
  idExame: string;
  resultadoExame: DiagnosticDetails;
}