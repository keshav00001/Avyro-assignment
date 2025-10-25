import { Directive, Input, ViewContainerRef, TemplateRef, OnInit } from '@angular/core';
import { PermissionService } from '../services/permission.service';

@Directive({
  selector: '[appHasPermission]',
  standalone: true,
})
export class HasPermissionDirective implements OnInit {
  @Input() appHasPermission!: string;

  constructor(
    private viewContainer: ViewContainerRef,
    private templateRef: TemplateRef<any>,
    private permissionService: PermissionService
  ) {}

  ngOnInit() {
    const hasPermission = this.permissionService.hasPermission(
      this.appHasPermission
    );

    if (hasPermission) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
