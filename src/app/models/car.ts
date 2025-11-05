export interface Car {
  id?: number;
  nome: string;
  descricao: string;
  preco: string;
  preco_novo: string;
  ano: number;
  km: number;
  usado: boolean;
  automatico: boolean;
  vendido: boolean;
  valor_venda: string;
  valor_compra: string;
  ativo: boolean;
  galeria: {
    imagem: string;
    id: number;
    carro_id: number;
  };
  atributos: {
    titulo: string;
    especificacao: string;
    icone: string;
    id: number;
    carro_id: number;
  };
}
