import { Component, EventEmitter, Input, Output } from '@angular/core';

import { TechniqueGroup } from '../../models/technique';
import { TileComponent } from '../tile/tile.component';

@Component({
  selector: 'app-group',
  imports: [TileComponent],
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
})
export class GroupComponent {
  @Input({ required: true }) group!: TechniqueGroup;
  @Input() open = false;

  @Output() openChange = new EventEmitter<{ id: string; open: boolean }>();
  @Output() previewVideo = new EventEmitter<string>();

  onToggle(event: Event): void {
    const target = event.target as HTMLDetailsElement;
    this.openChange.emit({ id: this.group.id, open: target.open });
  }
}
