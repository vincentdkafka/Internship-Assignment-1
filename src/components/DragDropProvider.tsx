import React, { type ReactNode } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useBuilder } from '../context/BuilderContext';
import type { ElementType } from '../types';

interface DragDropProviderProps {
  children: ReactNode;
}

const DragDropProvider: React.FC<DragDropProviderProps> = ({ children }) => {
  const { addElement, moveElement, selectElement, state } = useBuilder();
  const { viewport } = state;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    if (!active?.data?.current?.isNew) {
      selectElement(String(active.id));
    }
  };

  const handleDragOver = (_event: any) => {};

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active?.data?.current;

    if (over.id === 'canvas') {
      const canvasEl = document.querySelector('[data-canvas="true"]') as HTMLElement | null;
      const canvasRect = canvasEl?.getBoundingClientRect();
      if (!canvasEl || !canvasRect) return;

      const canvasW = canvasEl.offsetWidth || canvasRect.width;
      const canvasH = canvasEl.offsetHeight || canvasRect.height;
      const scale = viewport === 'mobile' ? 0.9 : 1;

      let dropPos = { x: 50, y: 50 };

      if ((event as any).activatorEvent) {
        const aev: any = (event as any).activatorEvent;
        const clientX = 'clientX' in aev ? aev.clientX : 0;
        const clientY = 'clientY' in aev ? aev.clientY : 0;

        const relX = (clientX - canvasRect.left) / scale;
        const relY = (clientY - canvasRect.top) / scale;

        dropPos = {
          x: Math.max(0, Math.min(relX + ((event.delta?.x || 0) / scale), canvasW - 100)),
          y: Math.max(0, Math.min(relY + ((event.delta?.y || 0) / scale), canvasH - 50)),
        };
      }

      if (activeData?.isNew) {
        const type = activeData.type as ElementType;
        addElement(type, dropPos);
      } else if (activeData?.element) {
        const current = activeData.element;
        const newPos = {
          x: Math.max(0, Math.min(current.position.x + ((event.delta?.x || 0) / scale), canvasW - 100)),
          y: Math.max(0, Math.min(current.position.y + ((event.delta?.y || 0) / scale), canvasH - 50)),
        };
        moveElement(String(active.id), newPos);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {children}
    </DndContext>
  );
};

export default DragDropProvider;
