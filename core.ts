import { turkishMap, defaultOptions } from './mappings';
import { SlugifyOptions } from './types';

export function turkishSlugify(
  text: string, 
  options: SlugifyOptions = {}
): string {
  if (typeof text !== 'string') {
    return '';
  }

  if (text.length === 0) {
    return '';
  }

  const opts = { ...defaultOptions, ...options };
  
  let result = text;
  
  if (opts.customReplacements && Object.keys(opts.customReplacements).length > 0) {
    const sortedReplacements = Object.entries(opts.customReplacements)
      .sort(([a], [b]) => b.length - a.length);
    
    sortedReplacements.forEach(([from, to]) => {
      const regex = new RegExp(escapeRegExp(from), 'g');
      result = result.replace(regex, to);
    });
  }
  
  result = result.split('').map(char => 
    turkishMap[char] || char
  ).join('');
  
  if (opts.lowercase && !opts.preserveCase) {
    result = result.toLowerCase();
  }
  
  if (opts.strict) {
    result = result.replace(/[^a-zA-Z0-9\s]/g, ' ');
  } else {
    result = result.replace(/[^\w\s]/g, ' ');
  }
  
  result = result
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s/g, opts.separator);
    
  if (opts.separator && opts.separator !== '') {
    result = result
      .replace(new RegExp(`${escapeRegExp(opts.separator)}+`, 'g'), opts.separator)
      .replace(new RegExp(`^${escapeRegExp(opts.separator)}+|${escapeRegExp(opts.separator)}+$`, 'g'), '');
  }
  
  if (opts.maxLength && opts.maxLength > 0 && result.length > opts.maxLength) {
    result = result.substring(0, opts.maxLength);
    if (opts.separator) {
      const lastSeparatorIndex = result.lastIndexOf(opts.separator);
      if (lastSeparatorIndex > opts.maxLength * 0.6) {
        result = result.substring(0, lastSeparatorIndex);
      }
      result = result.replace(new RegExp(`${escapeRegExp(opts.separator)}+$`, 'g'), '');
    }
  }
  
  return result;
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
