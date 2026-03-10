import { Program } from '../models';
import { assertFound } from '../utils/assertFound';
import { Messages } from '../constants/messages';
import type { IProgram } from '../models/Program';

export async function getPrograms(activeOnly = true): Promise<IProgram[]> {
  const query = activeOnly ? { isActive: true } : {};
  const list = await Program.find(query).sort({ name: 1 }).lean();
  return list as unknown as IProgram[];
}

export async function getProgramById(id: string): Promise<IProgram | null> {
  const program = await Program.findById(id).lean();
  return program as IProgram | null;
}

export async function createProgram(data: {
  name: string;
  description: string;
  duration: number;
  difficulty: string;
  category: string;
  image?: string;
}): Promise<IProgram> {
  const program = await Program.create(data);
  return program.toObject() as IProgram;
}

export async function updateProgram(
  id: string,
  updates: Partial<{
    name: string;
    description: string;
    duration: number;
    difficulty: string;
    category: string;
    image: string;
    isActive: boolean;
  }>
): Promise<IProgram> {
  const program = await Program.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
  assertFound(program, Messages.NotFound.PROGRAM);
  return program as unknown as IProgram;
}

export async function deleteProgram(id: string): Promise<void> {
  const result = await Program.findByIdAndDelete(id);
  assertFound(result, Messages.NotFound.PROGRAM);
}
