// Bir görevin öncelik seviyesi: sadece bu üç değerden biri olabilir
export type Priority = "düşük" | "orta" | "yüksek";

// Bir TODO görevinin yapısı
export interface Todo {
  id: string;          
  text: string;        
  completed: boolean;  
  priority: Priority;  
  createdAt: number;   
}