import data from './partners.json';
export type Partner = { id: string; kind: 'consultant' | 'client'; name: string; file: string; w: number; h: number };
export const PARTNERS = data as Partner[];
export const CONSULTANTS = PARTNERS.filter((p) => p.kind === 'consultant');
export const CLIENTS = PARTNERS.filter((p) => p.kind === 'client');
export const logoUrl = (p: Partner) => `/partners/${p.file}`;
