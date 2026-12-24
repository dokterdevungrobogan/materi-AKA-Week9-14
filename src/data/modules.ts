import type { ModuleDefinition, ModuleId } from '../types/study';
import { clo3Data } from './clo3Data';
import { clo4Data } from './clo4Data';

export const MODULES: ModuleDefinition[] = [clo3Data, clo4Data];

export function getModuleById(id: ModuleId): ModuleDefinition {
  return MODULES.find((m) => m.id === id) ?? clo3Data;
}
