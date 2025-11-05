import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api';
import { Car } from '../../../models/car';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule, FormsModule],
  templateUrl: './cars.html',
  styleUrls: ['./cars.css']
})
export class Cars implements OnInit {
  cars: Car[] = [];
  isLoading = true;
  error = '';
  p: number = 1;
  searchTerm: string = '';

  constructor(private apiService: ApiService) {
    console.log('🔧 CarsComponent construído');
    console.log('📦 ApiService:', this.apiService);
  }

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.isLoading = true;
    console.log('🔄 Iniciando carregamento de carros...');

    this.apiService.getCars().subscribe({
      next: (cars) => {
        console.log('✅ Carros carregados:', cars);
        this.cars = cars;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Erro ao carregar carros:', error);
        this.error = 'Erro ao carregar lista de carros';
        this.isLoading = false;

        // Debug detalhado do erro
        if (error.status) {
          console.log('📊 Status do erro:', error.status);
          console.log('📄 Mensagem:', error.message);
          console.log('🔗 URL:', error.url);
        }
      },
      complete: () => {
        console.log('🏁 Requisição completada');
      }
    });
  }

  // Método para formatar preço
  formatPrice(price: string): string {
    return parseFloat(price).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // Método para verificar se tem imagem
  hasImage(car: Car): boolean {
    return !!car.galeria?.imagem;
  }

  // Verificar se a string é base64
  isBase64(imageString: string): boolean {
    if (!imageString) return false;

    // Padrões comuns de base64
    const base64Patterns = [
      /^data:image\/[a-zA-Z]+;base64,/,
      /^[A-Za-z0-9+/]+={0,2}$/
    ];

    return base64Patterns.some(pattern => pattern.test(imageString));
  }

  // Método para obter src seguro
  getImageSrc(car: Car): string {
    if (!this.hasImage(car)) {
      console.log('🚫 Sem imagem para:', car.nome);
      return 'https://www.wixeq.com/wp-content/uploads/2017/12/sem-imagem.jpg';
    }

    const imageData = car.galeria.imagem;
    console.log('🖼️ Dados da imagem (primeiros 50 chars):', imageData?.substring(0, 50));

    // Caso 1: Já é uma URL completa
    if (imageData.startsWith('http')) {
      console.log('✅ É URL HTTP');
      return imageData;
    }

    // Caso 2: Já é data URL (base64 com header)
    if (imageData.startsWith('data:')) {
      console.log('✅ Já é Data URL');
      return imageData;
    }

    // Caso 3: É base64 sem header (SEU CASO)
    if (this.looksLikeBase64(imageData)) {
      console.log('✅ Detectado base64 sem header - adicionando header');
      // Tenta como JPEG primeiro (mais comum)
      return `data:image/jpeg;base64,${imageData}`;
    }

    // Caso 4: Não reconhecido
    console.log('❌ Formato não reconhecido');
    return 'https://via.placeholder.com/300x200?text=Formato+Não+Reconhecido';
  }

  // Método mais permissivo para base64
  looksLikeBase64(str: string): boolean {
    if (!str || str.length < 20) return false; // Base64 geralmente é longo

    const cleanStr = str.trim();

    // Verifica padrão base64 (caracteres alfanuméricos, +, /, e = no final)
    const base64Pattern = /^[A-Za-z0-9+/]+={0,2}$/;

    if (base64Pattern.test(cleanStr)) {
      console.log('📊 Passou no teste de padrão base64');
      return true;
    }

    return false;
  }

  // Método para tratar erro de carregamento
  onImageError(event: any, car: Car): void {
    console.log('❌ Erro ao carregar imagem:', car.galeria.imagem);
    event.target.src = 'https://via.placeholder.com/300x200?text=Imagem+Não+Carregada';
  }


  //aqui ele monta a lista filtrada, caso não tenha na ele retorna a lista completa
  filteredCars(): Car[] {
    const term = this.searchTerm.toLowerCase();
    return this.cars.filter(car =>
      car.nome.toLowerCase().includes(term) ||
      car.ano.toString().includes(term) ||
      car.descricao?.toLowerCase().includes(term)
    );
  }
  get filteredCarsList(): Car[] {
    const term = this.searchTerm.toLowerCase();
    return this.cars.filter(car =>
      car.nome.toLowerCase().includes(term) ||
      car.ano.toString().includes(term) ||
      car.descricao?.toLowerCase().includes(term)
    );
  }
}