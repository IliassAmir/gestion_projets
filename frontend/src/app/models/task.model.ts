import { Projet } from "./projet.model";
import { User } from "./user.model";

export interface Task {
  id?: number;
  titre: string;
  description: string;
  status: 'TO_DO' | 'IN_PROGRESS' | 'DONE';
  projectId: number;      
  assignedUserId?: number;
}

