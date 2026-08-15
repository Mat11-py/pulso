const PATTERNS: { re: RegExp; reason: string }[] = [
  { re: /\b(dni|historia\s*cl[ií]nica|hce)\b/i, reason: 'Parece incluir un dato sensible o clínico.' },
  { re: /\bpaciente[s]?\b/i, reason: 'Menciona a un paciente.' },
  { re: /\b(turno\s+de|servicio\s+de|uci|emergencia\s+de)\b/i, reason: 'Podría identificar un servicio o turno.' },
  { re: /\b(foto|fotografía|captura|documento\s+institucional)\b/i, reason: 'Evita compartir fotografías o documentos institucionales.' },
  { re: /\b(sr\.|sra\.|dr\.|dra\.)\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+/ , reason: 'Podría identificar a una persona.' },
];

export function scanSensitive(text: string) {
  const hits = PATTERNS.filter((p) => p.re.test(text)).map((p) => p.reason);
  return {
    blocked: hits.length > 0,
    reasons: hits,
  };
}
