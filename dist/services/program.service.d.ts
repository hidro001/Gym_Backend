import type { IProgram } from '../models/Program';
export declare function getPrograms(activeOnly?: boolean): Promise<IProgram[]>;
export declare function getProgramById(id: string): Promise<IProgram | null>;
export declare function createProgram(data: {
    name: string;
    description: string;
    duration: number;
    difficulty: string;
    category: string;
    image?: string;
}): Promise<IProgram>;
export declare function updateProgram(id: string, updates: Partial<{
    name: string;
    description: string;
    duration: number;
    difficulty: string;
    category: string;
    image: string;
    isActive: boolean;
}>): Promise<IProgram>;
export declare function deleteProgram(id: string): Promise<void>;
//# sourceMappingURL=program.service.d.ts.map