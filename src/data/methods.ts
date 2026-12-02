import type { PedagogicalMethod } from '../types/method';
import { METHODS_PART_1 } from './methodsPart1';
import { METHODS_PART_2 } from './methodsPart2';

const COMMUNITY_STORAGE_KEY = 'darslab_open_community_methods_v1';

export const BUILTIN_METHODS: PedagogicalMethod[] = [...METHODS_PART_1, ...METHODS_PART_2];

export function loadCommunityMethods(): PedagogicalMethod[] {
  try {
    const raw = window.localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as PedagogicalMethod[];
  } catch {
    return [];
  }
}

export function saveCommunityMethod(method: PedagogicalMethod): PedagogicalMethod[] {
  const existing = loadCommunityMethods().filter((m) => m.id !== method.id);
  const next = [{ ...method, isCommunityLocal: true }, ...existing];
  try {
    window.localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function deleteCommunityMethod(id: string): PedagogicalMethod[] {
  const next = loadCommunityMethods().filter((m) => m.id !== id);
  try {
    window.localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
