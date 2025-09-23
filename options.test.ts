import { turkishSlugify } from './core';

describe('Turkish Slugify - Options Testing', () => {
  test('custom separator option', () => {
    expect(turkishSlugify('merhaba dünya', { separator: '_' })).toBe('merhaba_dunya');
    expect(turkishSlugify('test çok güzel', { separator: '.' })).toBe('test.cok.guzel');
    expect(turkishSlugify('boşluk var', { separator: '' })).toBe('boslukvar');
  });

  test('preserveCase option', () => {
    expect(turkishSlugify('Merhaba DÜNYA', { preserveCase: true })).toBe('Merhaba-DUNYA');
    expect(turkishSlugify('İSTANBUL şehri', { preserveCase: true })).toBe('ISTANBUL-sehri');
    expect(turkishSlugify('CamelCase ÖRNEK', { preserveCase: true })).toBe('CamelCase-ORNEK');
  });

  test('strict mode option', () => {
    expect(turkishSlugify('test@domain.com', { strict: true })).toBe('test-domain-com');
    expect(turkishSlugify('price: $29.99', { strict: true })).toBe('price-29-99');
    expect(turkishSlugify('hello-world!', { strict: true })).toBe('hello-world');
  });

  test('maxLength option', () => {
    expect(turkishSlugify('çok uzun bir metin örneği', { maxLength: 10 })).toBe('cok-uzun');
    expect(turkishSlugify('kısa metin', { maxLength: 20 })).toBe('kisa-metin');
    expect(turkishSlugify('test', { maxLength: 2 })).toBe('te');
  });

  test('maxLength with separator handling', () => {
    expect(turkishSlugify('uzun kelime listesi burada', { maxLength: 15 })).toBe('uzun-kelime');
    expect(turkishSlugify('a-b-c-d-e-f-g', { maxLength: 5 })).toBe('a-b-c');
  });

  test('customReplacements option', () => {
    expect(turkishSlugify('React & Vue.js', { customReplacements: { '&': 'and' } })).toBe('react-and-vue-js');
    expect(turkishSlugify('AT&T Company', { customReplacements: { '&': '-and-', 'AT&T': 'att' } })).toBe('att-company');
    expect(turkishSlugify('test@email.com', { customReplacements: { '@': '-at-', '.com': '' } })).toBe('test-at-email');
  });

  test('multiple options combined', () => {
    expect(turkishSlugify('UZUN METIN ÖRNEĞİ & Test', {
      separator: '_',
      maxLength: 25,
      preserveCase: true,
      customReplacements: { '&': 'VE' }
    })).toBe('UZUN_METIN_ORNEGI_VE_Test');
  });

  test('lowercase false option', () => {
    expect(turkishSlugify('Merhaba Dünya', { lowercase: false })).toBe('Merhaba-Dunya');
    expect(turkishSlugify('İSTANBUL', { lowercase: false })).toBe('ISTANBUL');
  });

  test('edge cases with options', () => {
    expect(turkishSlugify('', { maxLength: 10 })).toBe('');
    expect(turkishSlugify('test', { maxLength: 0 })).toBe('test');
    expect(turkishSlugify('test', { maxLength: -1 })).toBe('test');
    expect(turkishSlugify('a', { customReplacements: {} })).toBe('a');
  });

  test('complex customReplacements with Turkish characters', () => {
    expect(turkishSlugify('çok güzel öğrenci', { 
      customReplacements: { 
        'çok': 'very',
        'güzel': 'beautiful',
        'öğrenci': 'student'
      } 
    })).toBe('very-beautiful-student');
  });

  test('separator in customReplacements', () => {
    expect(turkishSlugify('test/path/example', { 
      separator: '-',
      customReplacements: { '/': '-' }
    })).toBe('test-path-example');
  });
});
