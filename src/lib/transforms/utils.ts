export function removeDiacritics(str: string): string {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function splitLines(str: string): string[] {
  return str.split(/\r?\n/);
}

export function joinLines(lines: string[]): string {
  return lines.join("\n");
}
