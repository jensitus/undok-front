import {TestBed} from '@angular/core/testing';

import {HighlightPipe} from './highlight.pipe';

describe('HighlightPipe', () => {
  let pipe: HighlightPipe;

  beforeEach(() => {
    // the pipe injects DomSanitizer, so it has to be built inside an injection context
    pipe = TestBed.runInInjectionContext(() => new HighlightPipe());
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('returns the value unchanged when there is no search term', () => {
    expect(pipe.transform('Rot-Weiss-Rot', '')).toBe('Rot-Weiss-Rot');
  });

  it('wraps the match in a mark element', () => {
    const result = pipe.transform('Rot-Weiss-Rot', 'Weiss') as any;
    expect(String(result.changingThisBreaksApplicationSecurity ?? result)).toContain('<mark');
  });

  describe('phone mode', () => {
    const html = (r: any) => String(r?.changingThisBreaksApplicationSecurity ?? r);

    it('highlights the digits across separators', () => {
      expect(html(pipe.transform('0664/123-45', '12345', 'phone')))
        .toBe('0664/<mark class="search-highlight">123-45</mark>');
    });

    it('highlights a quoted number typed with other separators', () => {
      expect(html(pipe.transform('0664/12345', '"0664 123 45"', 'phone')))
        .toBe('<mark class="search-highlight">0664/12345</mark>');
    });

    it('does not use digits from a term that is not phone-like', () => {
      expect(html(pipe.transform('0664 1993 22', 'maria1993@gmail.com', 'phone')))
        .not.toContain('<mark');
    });

    it('ignores terms with fewer than 4 digits', () => {
      expect(html(pipe.transform('0664/12-3', '123', 'phone'))).not.toContain('<mark');
    });

    it('keeps the plain text match outside phone mode', () => {
      expect(html(pipe.transform('0664/123-45', '12345'))).not.toContain('<mark');
    });
  });
});
