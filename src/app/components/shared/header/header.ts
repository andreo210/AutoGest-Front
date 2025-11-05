import { Component,AfterViewInit  } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterModule,CommonModule],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements AfterViewInit {
  ngAfterViewInit(): void {
    const search = document.querySelector('.search-box') as HTMLElement;
    const menu = document.querySelector('.navbar') as HTMLElement;
    const header = document.querySelector('header') as HTMLElement;

    document.querySelector('#search-icon')?.addEventListener('click', () => {
      search?.classList.toggle('active');
      menu?.classList.remove('active');
    });

    document.querySelector('#menu-icon')?.addEventListener('click', () => {
      menu?.classList.toggle('active');
      search?.classList.remove('active');
    });

    window.addEventListener('scroll', () => {
      search?.classList.remove('active');
      menu?.classList.remove('active');
      header?.classList.toggle('shadow', window.scrollY > 0);
    });
  }


  isLoggedIn = false;
  isAdmin = false;
  userName = '';

  constructor() {
    this.checkAuthStatus();
  }

  checkAuthStatus(): void {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    this.isLoggedIn = !!token;
    
    if (userData) {
      try {
        const user = JSON.parse(userData);
        this.userName = user.name;
        this.isAdmin = user.role === 'admin';
      } catch (e) {
        console.error('Erro ao parsear user data:', e);
      }
    }
  }

  navigateToAdmin(): void {
    window.location.href = '/admin';
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    this.isLoggedIn = false;
    this.isAdmin = false;
    this.userName = '';
    window.location.href = '/';
  }

  // Adicione no HeaderComponent
loginAsAdmin(): void {
  console.log('🔐 Simulando login admin...');
  
  // Criar dados mock de admin
  const adminUser = {
    name: 'Administrador',
    email: 'admin@automasters.com', 
    role: 'admin'  // 👈 ESSENCIAL para o AuthGuard
  };
  
  // Salvar no localStorage (como faria uma API real)
  localStorage.setItem('auth_token', 'mock-admin-token-' + Date.now());
  localStorage.setItem('user_data', JSON.stringify(adminUser));
  
  console.log('✅ Login admin simulado:', adminUser);
  
  // Atualizar status e navegar para admin
  this.checkAuthStatus();
  this.navigateToAdmin();
}

// Método para cliente normal (opcional)
loginAsCustomer(): void {
  console.log('🔐 Simulando login cliente...');
  
  const customerUser = {
    name: 'Cliente Teste',
    email: 'cliente@email.com',
    role: 'customer'  // 👈 NÃO é admin
  };
  
  localStorage.setItem('auth_token', 'mock-customer-token-' + Date.now());
  localStorage.setItem('user_data', JSON.stringify(customerUser));
  
  console.log('✅ Login cliente simulado:', customerUser);
  this.checkAuthStatus();
}
}
