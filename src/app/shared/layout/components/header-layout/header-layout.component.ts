import { Component } from '@angular/core';
import { NzIconModule, NzIconService } from 'ng-zorro-antd/icon';
import { LogoutOutline } from '@ant-design/icons-angular/icons';

@Component({
  selector: 'header-layout',
  standalone: true,
  templateUrl: './header-layout.component.html',
  styleUrls: ['./header-layout.component.scss'],
  imports: [NzIconModule]
})
export class HeaderLayoutComponent {

  constructor(private iconService: NzIconService) {
    this.iconService.addIcon(LogoutOutline);
  }
  onLogout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}
