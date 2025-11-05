import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Part } from '../../../models/part';
import { ApiService } from '../../../services/api';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-parts',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './parts.html',
  styleUrl: './parts.css'
})
export class Parts implements OnInit { 

  parts: Part[] = [];
  isLoading = true;
  error = '';
  p: number = 1;
  searchTerm: string = '';

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
    this.loadParts();
  }

  loadParts(): void {
    this.isLoading = true;
   
    this.apiService.obterPecas().subscribe({
      next: (parts) => {
        this.parts = parts;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Erro ao carregar peças:', error);
        this.error = `Erro ${error.status} ao carregar peças`;
        this.isLoading = false;
      }
    });
  }

  // ✅ CORRIGIDO: preco agora é number
  formatPrice(price: number): string {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // ✅ Método para estoque (usando o campo correto)
  getStock(part: Part): number {
    return part.quantidade_estoque;
  }

  // ✅ Método para marca
  getBrand(part: Part): string {
    return part.marca || 'Sem marca';
  }

  // Se tiver imagem (pode não vir da API ainda)
  hasImage(part: Part): boolean {
    return !!part.imagem;
  }

  getImageSrc(part: Part): string {
    if (!this.hasImage(part)) {
      return 'https://via.placeholder.com/300x200?text=Sem+Imagem';
    }
    return part.imagem!;
  }

  onImageError(event: any, part: Part): void {
    event.target.src = 'https://via.placeholder.com/300x200?text=Imagem+Não+Carregada';
  }
}