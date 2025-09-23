const { turkishSlugify } = require('../dist/index.cjs.js');

console.log('🇹🇷 Turkish Slugify - Node.js Example\n');

const examples = [
  'Merhaba Dünya!',
  'İstanbul Üniversitesi Bilgisayar Mühendisliği',
  'Çok Güzel Türkçe Makale Başlığı & Özet',
  'React.js ile Modern Web Geliştirme Öğreniyoruz!',
  'E-Ticaret Sitesi için SEO Dostu URL Yapısı',
  'BÜYÜK HARFLER çağrı güneş',
  'Özel karakterler: @#$%^&*()!',
  'Çok uzun bir başlık örneği ve birçok türkçe karakter ğüşıöç ĞÜŞIÖÇ'
];

console.log('📝 Basic Examples:');
examples.forEach((text, index) => {
  const slug = turkishSlugify(text);
  console.log(`${index + 1}. "${text}"`);
  console.log(`   → "${slug}"`);
  console.log(`   URL: https://example.com/blog/${slug}\n`);
});

console.log('🎛️  Options Examples:\n');

console.log('1. Custom Separator:');
const customSeparator = turkishSlugify('Merhaba Dünya Çok Güzel', { separator: '_' });
console.log(`   → "${customSeparator}"`);

console.log('\n2. Preserve Case:');
const preserveCase = turkishSlugify('JavaScript Çok Güzel Framework', { preserveCase: true });
console.log(`   → "${preserveCase}"`);

console.log('\n3. Max Length:');
const maxLength = turkishSlugify('Çok uzun bir başlık örneği', { maxLength: 15 });
console.log(`   → "${maxLength}"`);

console.log('\n4. Strict Mode:');
const strictMode = turkishSlugify('Test@domain.com & special!', { strict: true });
console.log(`   → "${strictMode}"`);

console.log('\n5. Custom Replacements:');
const customReplace = turkishSlugify('React & Vue.js @ GitHub', { 
  customReplacements: { 
    '&': 'and', 
    '@': 'on',
    'React': 'ReactJS',
    'Vue.js': 'VueJS'
  } 
});
console.log(`   → "${customReplace}"`);

console.log('\n6. Combined Options:');
const combined = turkishSlugify('ÇAĞRI & GÜNEŞ: Modern Web Development!', {
  separator: '_',
  maxLength: 25,
  preserveCase: true,
  customReplacements: { '&': 'and', ':': '-' }
});
console.log(`   → "${combined}"`);

console.log('\n⚡ Performance Test:');
const performanceText = 'Çok güzel türkçe karakter test metni ğüşıöç ĞÜŞIÖÇ';
const iterations = 10000;

console.time('Turkish Slugify Performance');
for (let i = 0; i < iterations; i++) {
  turkishSlugify(performanceText);
}
console.timeEnd('Turkish Slugify Performance');

console.log(`✅ ${iterations} conversions completed successfully!`);

console.log('\n🌍 Framework Integration Examples:\n');

console.log('Express.js Route Handler:');
console.log(`app.get('/blog/:slug', (req, res) => {
  const slug = turkishSlugify(req.params.slug);
  // Handle blog post with slug
});`);

console.log('\nNext.js Dynamic Route:');
console.log(`export async function getStaticPaths() {
  const posts = await getPosts();
  const paths = posts.map(post => ({
    params: { slug: turkishSlugify(post.title) }
  }));
  return { paths, fallback: false };
}`);

console.log('\n📊 Character Mapping Demo:');
const turkishChars = 'çağrı güneş öğrenci şehir üniversite ıstanbul';
const mappedResult = turkishSlugify(turkishChars);
console.log(`Turkish: "${turkishChars}"`);
console.log(`Mapped:  "${mappedResult}"`);

console.log('\n🎯 Real-world Use Cases:');

const useCases = [
  {
    title: 'E-commerce Product URL',
    input: 'Erkek Çok Rahat Tişört & Pantolon Kombinasi',
    result: turkishSlugify('Erkek Çok Rahat Tişört & Pantolon Kombinasi')
  },
  {
    title: 'Blog Post Permalink',
    input: 'Modern JavaScript: ES6+ Özellikleri Nelerdir?',
    result: turkishSlugify('Modern JavaScript: ES6+ Özellikleri Nelerdir?')
  },
  {
    title: 'News Article URL',
    input: 'Türkiye\'de Yazılım Geliştirici Maaşları 2024',
    result: turkishSlugify('Türkiye\'de Yazılım Geliştirici Maaşları 2024')
  },
  {
    title: 'Forum Topic URL',
    input: 'Yardım: CSS Grid Layout Öğreniyorum!',
    result: turkishSlugify('Yardım: CSS Grid Layout Öğreniyorum!')
  }
];

useCases.forEach(({ title, input, result }) => {
  console.log(`${title}:`);
  console.log(`  Input:  "${input}"`);
  console.log(`  Output: "${result}"`);
  console.log(`  URL:    https://example.com/${result}\n`);
});

console.log('🚀 Turkish Slugify successfully demonstrated!');
console.log('📦 Zero dependencies, ⚡ Fast performance, 🔷 TypeScript ready!');
