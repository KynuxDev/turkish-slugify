import { DefaultOptions } from './types';

export const turkishMap: Record<string, string> = {
  'ç': 'c', 'Ç': 'C',
  'ğ': 'g', 'Ğ': 'G',
  'ı': 'i', 'İ': 'I',
  'ş': 's', 'Ş': 'S',
  'ü': 'u', 'Ü': 'U',
  'ö': 'o', 'Ö': 'O',
  
  'à': 'a', 'á': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'å': 'a', 'æ': 'ae',
  'À': 'A', 'Á': 'A', 'Â': 'A', 'Ã': 'A', 'Ä': 'A', 'Å': 'A', 'Æ': 'AE',
  'è': 'e', 'é': 'e', 'ê': 'e', 'ë': 'e',
  'È': 'E', 'É': 'E', 'Ê': 'E', 'Ë': 'E',
  'ì': 'i', 'í': 'i', 'î': 'i', 'ï': 'i',
  'Ì': 'I', 'Í': 'I', 'Î': 'I', 'Ï': 'I',
  'ò': 'o', 'ó': 'o', 'ô': 'o', 'õ': 'o', 'ø': 'o',
  'Ò': 'O', 'Ó': 'O', 'Ô': 'O', 'Õ': 'O', 'Ø': 'O',
  'ù': 'u', 'ú': 'u', 'û': 'u',
  'Ù': 'U', 'Ú': 'U', 'Û': 'U',
  'ý': 'y', 'ÿ': 'y', 'Ý': 'Y',
  'ñ': 'n', 'Ñ': 'N',
  'ć': 'c', 'č': 'c', 'Ć': 'C', 'Č': 'C',
  'đ': 'd', 'Đ': 'D',
  'ś': 's', 'š': 's', 'Ś': 'S', 'Š': 'S',
  'ž': 'z', 'ź': 'z', 'ż': 'z', 'Ž': 'Z', 'Ź': 'Z', 'Ż': 'Z',
  'ł': 'l', 'Ł': 'L'
};

export const defaultOptions: DefaultOptions = {
  separator: '-',
  lowercase: true,
  strict: false,
  preserveCase: false,
  customReplacements: {},
  maxLength: null
};
