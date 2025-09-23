import { turkishSlugify } from './core';

describe('Turkish Slugify - Basic Functionality', () => {
  test('converts Turkish characters correctly', () => {
    expect(turkishSlugify('çağrı güneş')).toBe('cagri-gunes');
    expect(turkishSlugify('İstanbul Üniversitesi')).toBe('istanbul-universitesi');
    expect(turkishSlugify('Şehir Öğrenci')).toBe('sehir-ogrenci');
    expect(turkishSlugify('ĞÜŞÖÇI')).toBe('gusoci');
  });

  test('handles mixed Turkish and international characters', () => {
    expect(turkishSlugify('café güzel')).toBe('cafe-guzel');
    expect(turkishSlugify('naïve çocuk')).toBe('naive-cocuk');
    expect(turkishSlugify('résumé özgeçmiş')).toBe('resume-ozgecmis');
  });

  test('replaces spaces with default separator', () => {
    expect(turkishSlugify('merhaba dünya')).toBe('merhaba-dunya');
    expect(turkishSlugify('çok   fazla    boşluk')).toBe('cok-fazla-bosluk');
    expect(turkishSlugify('   başta ve sonda boşluk   ')).toBe('basta-ve-sonda-bosluk');
  });

  test('removes special characters by default', () => {
    expect(turkishSlugify('hello@world.com')).toBe('hello-world-com');
    expect(turkishSlugify('test#hashtag')).toBe('test-hashtag');
    expect(turkishSlugify('price: $29.99')).toBe('price-29-99');
  });

  test('converts to lowercase by default', () => {
    expect(turkishSlugify('BÜYÜK HARFLER')).toBe('buyuk-harfler');
    expect(turkishSlugify('KarIşIk HaRfLeR')).toBe('karisik-harfler');
  });

  test('trims separators from start and end', () => {
    expect(turkishSlugify('---başlangıç')).toBe('baslangic');
    expect(turkishSlugify('son---')).toBe('son');
    expect(turkishSlugify('---ortada---')).toBe('ortada');
  });

  test('handles empty string and invalid input', () => {
    expect(turkishSlugify('')).toBe('');
    expect(turkishSlugify('   ')).toBe('');
    expect(turkishSlugify(null as any)).toBe('');
    expect(turkishSlugify(undefined as any)).toBe('');
    expect(turkishSlugify(123 as any)).toBe('');
  });

  test('handles only special characters', () => {
    expect(turkishSlugify('!@#$%^&*()')).toBe('');
    expect(turkishSlugify('---')).toBe('');
    expect(turkishSlugify('   !!   ')).toBe('');
  });

  test('preserves alphanumeric characters', () => {
    expect(turkishSlugify('test123')).toBe('test123');
    expect(turkishSlugify('version2.0')).toBe('version2-0');
    expect(turkishSlugify('html5css3')).toBe('html5css3');
  });

  test('handles long text correctly', () => {
    const longText = 'Bu çok uzun bir metin örneği ve türkçe karakterler içeriyor ğüşıöç';
    const expected = 'bu-cok-uzun-bir-metin-ornegi-ve-turkce-karakterler-iceriyor-gusioc';
    expect(turkishSlugify(longText)).toBe(expected);
  });
});
