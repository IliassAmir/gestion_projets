export interface User {
  id: number;
  nom: string;
  email: string;
  role: string;
  token?: string;
  password?: string; // ajout optionnel
}
