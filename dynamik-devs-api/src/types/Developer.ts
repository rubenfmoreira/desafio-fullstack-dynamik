export interface Developer {
  id: string;
  nickname: string;
  name: string;
  birth_date: string;
  stack: string[] | null;
}
export interface CreateDeveloperDTO {
  nickname: string;
  name: string;
  birth_date: string;
  stack?: string[] | null;
}
