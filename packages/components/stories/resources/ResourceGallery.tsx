import React from 'react';

import { IconGallery } from './IconGallery';
import type { ResourceGroup } from './catalog';

export interface ResourceGalleryProps {
  groups: ResourceGroup[];
}

export const ResourceGallery: React.FC<ResourceGalleryProps> = ({ groups }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {groups.map((group) => (
        <section key={group.id} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0 }}>{group.title}</h2>
          <p style={{ margin: 0, color: '#666' }}>{group.description}</p>
          <IconGallery items={group.items} />
        </section>
      ))}
    </div>
  );
};
