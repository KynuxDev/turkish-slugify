export interface SlugifyOptions {
    separator?: string;
    lowercase?: boolean;
    strict?: boolean;
    maxLength?: number;
    preserveCase?: boolean;
    customReplacements?: Record<string, string>;
}
export interface DefaultOptions extends Required<Omit<SlugifyOptions, 'customReplacements' | 'maxLength'>> {
    customReplacements: Record<string, string>;
    maxLength: number | null;
}
//# sourceMappingURL=types.d.ts.map