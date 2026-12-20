import {inject, Pipe, PipeTransform} from '@angular/core';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {

  private sanitizer = inject(DomSanitizer);

  /**
   * @param mode 'phone' for telephone numbers: a term that looks like a phone number is matched
   *             on its digits only, with any separators allowed in between, mirroring the backend
   *             (ClientRepo.findClientsByContactData). So "12345" highlights "123-45" and "12 345".
   */
  transform(value: string | null | undefined, searchTerm: string, mode: 'text' | 'phone' = 'text'): SafeHtml {
    if (!value) return '';
    if (!searchTerm || searchTerm.trim() === '') return value;

    const terms = this.parseTerms(searchTerm);
    let highlighted = value;

    terms.forEach(term => {
      if (term.length > 0) {
        const pattern = mode === 'phone' && this.isPhoneLike(term)
          ? this.digitPattern(term)
          : this.escapeRegExp(term);
        const regex = new RegExp(`(${pattern})`, 'gi');
        highlighted = highlighted.replace(regex, '<mark class="search-highlight">$1</mark>');
      }
    });

    return this.sanitizer.sanitize(1, highlighted) || highlighted;
  }

  /**
   * Mirrors the backend prepareSearchTerm logic:
   * - Quoted strings (e.g. "foo bar") → single phrase token, quotes stripped
   * - Unquoted words → each word is a separate token
   */
  private parseTerms(searchTerm: string): string[] {
    const tokens: string[] = [];
    const regex = /"([^"]+)"|(\S+)/g;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(searchTerm)) !== null) {
      // match[1] = content inside quotes, match[2] = unquoted word
      tokens.push(match[1] ?? match[2]);
    }

    return tokens;
  }

  /** Same rule as the backend: only digits, spaces and + / ( ) . -, and at least 4 digits. */
  private isPhoneLike(term: string): boolean {
    return /^[0-9 +\/().-]+$/.test(term) && term.replace(/\D/g, '').length >= 4;
  }

  /** "123 45" → "1\D*2\D*3\D*4\D*5": the term's digits, with any non-digits allowed between them. */
  private digitPattern(term: string): string {
    return term.replace(/\D/g, '').split('').join('\\D*');
  }

  private escapeRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
