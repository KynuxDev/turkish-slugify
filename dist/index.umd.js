(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.TurkishSlugify = {}));
})(this, (function (exports) { 'use strict';

    const turkishMap = {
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
    const defaultOptions = {
        separator: '-',
        lowercase: true,
        strict: false,
        preserveCase: false,
        customReplacements: {},
        maxLength: null
    };

    function turkishSlugify(text, options = {}) {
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
        result = result.split('').map(char => turkishMap[char] || char).join('');
        if (opts.lowercase && !opts.preserveCase) {
            result = result.toLowerCase();
        }
        if (opts.strict) {
            result = result.replace(/[^a-zA-Z0-9\s]/g, ' ');
        }
        else {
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
    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    exports.defaultOptions = defaultOptions;
    exports.turkishMap = turkishMap;
    exports.turkishSlugify = turkishSlugify;

}));
//# sourceMappingURL=index.umd.js.map
