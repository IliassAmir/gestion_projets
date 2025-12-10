import { Task } from "./task.model";
import { User } from "./user.model";


export interface Projet {
  id: number;
  titre: string;
  description: string;
  startDate?: string;  
  endDate?: string;    
}

