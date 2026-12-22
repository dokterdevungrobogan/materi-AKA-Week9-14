import { ModuleDefinition, ModuleId } from '../types/study';
import { pertemuan9Data } from './pertemuan9Data';
import { pertemuan10Data } from './pertemuan10Data';

export const MODULES: ModuleDefinition[] = [pertemuan9Data, pertemuan10Data];

export function getModuleById(id: ModuleId): ModuleDefinition {
  return MODULES.find((m) => m.id === id) ?? pertemuan9Data;
}
