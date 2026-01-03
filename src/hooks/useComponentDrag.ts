import { useCallback } from 'react';
import { useComponentStore } from '../store/componentStore';
import { toast } from 'sonner';
import { LayerType } from '../pages/Model/types/model';

export function useComponentDrag(fileId: string | null) {
  const { addComponent } = useComponentStore();

  const handleDragStart = useCallback((e: React.DragEvent, type: LayerType) => {
    if (!fileId) {
      e.preventDefault();
      toast.error('Please select a file first');
      return;
    }
    e.dataTransfer.setData('application/reactflow', type);
    e.dataTransfer.effectAllowed = 'move';
  }, [fileId]);

  const handleDrop = useCallback((e: React.DragEvent, position: { x: number; y: number }) => {
    e.preventDefault();
    if (!fileId) return;

    const type = e.dataTransfer.getData('application/reactflow') as LayerType;
    if (!type) return;

    addComponent(fileId, {
      type,
      name: `${type}_${Math.floor(Math.random() * 1000)}`,
      position,
      params: {},
      connections: []
    });
  }, [fileId, addComponent]);

  return {
    handleDragStart,
    handleDrop
  };
}