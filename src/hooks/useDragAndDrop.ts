import { useState } from 'react';
import { LayerType } from '../pages/Model/types/model';
import { toast } from 'sonner';

interface DragItem {
  type: LayerType;
  config?: Record<string, any>;
}

const MIME_TYPES = {
  JSON: 'application/json',
  TEXT: 'text/plain',
} as const;

interface UseDragAndDropProps {
  onDrop?: (item: DragItem, position: { x: number; y: number }) => void;
}

export function useDragAndDrop({ onDrop }: UseDragAndDropProps = {}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isOver, setIsOver] = useState(false);

  const dragSourceProps = {
    draggable: true,
    onDragStart: (e: React.DragEvent<HTMLElement>, item: DragItem) => {
      setIsDragging(true);
      
      try {
        const jsonData = JSON.stringify(item);
        e.dataTransfer.setData(MIME_TYPES.JSON, jsonData);
        e.dataTransfer.setData(MIME_TYPES.TEXT, item.type);
        
        const dragPreview = document.createElement('div');
        dragPreview.className = 'fixed pointer-events-none bg-background/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-lg text-sm font-medium border border-border shadow-lg';
        dragPreview.textContent = item.type;
        document.body.appendChild(dragPreview);
        e.dataTransfer.setDragImage(dragPreview, dragPreview.offsetWidth / 2, dragPreview.offsetHeight / 2);
        
        requestAnimationFrame(() => {
          document.body.removeChild(dragPreview);
        });
      } catch (error) {
        toast.error('Failed to start drag operation');
      }
    },
    onDragEnd: () => {
      setIsDragging(false);
      setIsOver(false);
    },
  };

  const dropTargetProps = {
    onDragEnter: (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const hasValidType = e.dataTransfer.types.some(type => 
        type === MIME_TYPES.JSON || type === MIME_TYPES.TEXT
      );
      if (hasValidType) {
        setIsOver(true);
      }
    },
    onDragOver: (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const hasValidType = e.dataTransfer.types.some(type => 
        type === MIME_TYPES.JSON || type === MIME_TYPES.TEXT
      );
      if (hasValidType) {
        setIsOver(true);
        e.dataTransfer.dropEffect = 'copy';
      }
    },
    onDragLeave: (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsOver(false);
    },
    onDrop: (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsOver(false);

      try {
        let jsonData = '';
        try {
          jsonData = e.dataTransfer.getData(MIME_TYPES.JSON);
        } catch (error) {
          // Silently handle JSON parsing error
        }

        let item: DragItem;
        
        if (jsonData) {
          item = JSON.parse(jsonData);
        } else {
          const type = e.dataTransfer.getData(MIME_TYPES.TEXT);
          if (!type) return;
          item = { type: type as LayerType };
        }
        
        if (!item.type) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const position = {
          x: Math.round(e.clientX - rect.left),
          y: Math.round(e.clientY - rect.top),
        };

        onDrop?.(item, position);
      } catch (error) {
        toast.error('Failed to handle drop operation');
      }
    },
  };

  return {
    isDragging,
    isOver,
    dragSourceProps,
    dropTargetProps,
  };
}
