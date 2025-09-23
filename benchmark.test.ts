import { turkishSlugify } from './core';

describe('Turkish Slugify - Performance Benchmarks', () => {
  const shortText = 'Merhaba Dünya';
  const mediumText = 'Bu orta uzunlukta bir Türkçe metin örneği çğıöşü karakterleri içeriyor';
  const longText = 'Bu çok uzun bir Türkçe metin örneği ve birçok özel karakter içeriyor: çağrı, güneş, İstanbul, üniversite, öğrenci, şehir, ğüşıöç, ÇAĞRI, GÜNEŞ, İSTANBUL, ÜNİVERSİTE, ÖĞRENCI, ŞEHİR, ĞÜŞIÖÇ'.repeat(5);
  
  const iterations = {
    performance: 10000,
    stress: 100000
  };

  test('performance test - short text', () => {
    const start = performance.now();
    
    for (let i = 0; i < iterations.performance; i++) {
      turkishSlugify(shortText);
    }
    
    const duration = performance.now() - start;
    console.log(`Short text (${iterations.performance} iterations): ${duration.toFixed(2)}ms`);
    
    expect(duration).toBeLessThan(100);
  });

  test('performance test - medium text', () => {
    const start = performance.now();
    
    for (let i = 0; i < iterations.performance; i++) {
      turkishSlugify(mediumText);
    }
    
    const duration = performance.now() - start;
    console.log(`Medium text (${iterations.performance} iterations): ${duration.toFixed(2)}ms`);
    
    expect(duration).toBeLessThan(200);
  });

  test('performance test - long text', () => {
    const start = performance.now();
    
    for (let i = 0; i < 1000; i++) {
      turkishSlugify(longText);
    }
    
    const duration = performance.now() - start;
    console.log(`Long text (1000 iterations): ${duration.toFixed(2)}ms`);
    
    expect(duration).toBeLessThan(500);
  });

  test('memory usage test', () => {
    const iterations = 50000;
    const results = [];
    
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
      results.push(turkishSlugify(`Test ${i} çağrı güneş öğrenci şehir`));
    }
    
    const duration = performance.now() - start;
    console.log(`Memory test (${iterations} iterations): ${duration.toFixed(2)}ms`);
    
    expect(results).toHaveLength(iterations);
    expect(duration).toBeLessThan(2000);
  });

  test('options performance impact', () => {
    const text = 'Çok güzel bir test metni örneği ğüşıöç karakterleri';
    const iterations = 10000;
    
    const simpleStart = performance.now();
    for (let i = 0; i < iterations; i++) {
      turkishSlugify(text);
    }
    const simpleDuration = performance.now() - simpleStart;
    
    const complexStart = performance.now();
    for (let i = 0; i < iterations; i++) {
      turkishSlugify(text, {
        separator: '_',
        maxLength: 30,
        customReplacements: { 'test': 'deneme', 'örnek': 'sample' },
        preserveCase: true
      });
    }
    const complexDuration = performance.now() - complexStart;
    
    console.log(`Simple options: ${simpleDuration.toFixed(2)}ms`);
    console.log(`Complex options: ${complexDuration.toFixed(2)}ms`);
    console.log(`Performance ratio: ${(complexDuration / simpleDuration).toFixed(2)}x`);
    
    expect(complexDuration).toBeLessThan(simpleDuration * 3);
  });

  test('consistency test', () => {
    const text = 'Çağrı Güneş İstanbul Üniversitesi Öğrenci Şehir';
    const expected = turkishSlugify(text);
    const iterations = 1000;
    
    for (let i = 0; i < iterations; i++) {
      const result = turkishSlugify(text);
      expect(result).toBe(expected);
    }
  });

  test('concurrent execution simulation', async () => {
    const texts = [
      'Çağrı güneş İstanbul',
      'Öğrenci şehir üniversite',
      'Ğüşıöç karakterleri test',
      'Modern JavaScript öğreniyoruz',
      'React Vue.js çok güzel'
    ];
    
    const promises = [];
    const iterations = 200;
    
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
      promises.push(
        Promise.resolve().then(() => {
          return texts.map(text => turkishSlugify(text));
        })
      );
    }
    
    const results = await Promise.all(promises);
    const duration = performance.now() - start;
    
    console.log(`Concurrent execution (${iterations * texts.length} total): ${duration.toFixed(2)}ms`);
    
    expect(results).toHaveLength(iterations);
    expect(duration).toBeLessThan(1000);
  });
});
