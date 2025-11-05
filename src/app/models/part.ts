export interface Part {
  id: number;
  nome: string;
  descricao: string;
  preco: number; // ✅ MUDOU: era string, agora number
  quantidade_estoque: number; // ✅ NOVO CAMPO
  marca: string; // ✅ NOVO CAMPO
  // Campos opcionais que podem não vir da API
  imagem?: string;
  categoria?: string;
  ativo?: boolean;
  created_at?: string;
  updated_at?: string;
}
