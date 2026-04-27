import React from 'react';
import { Rect, Text, Group, Line } from 'react-konva';
import { SwimLane as SwimLaneType } from '../../types/diagram';
import { useDiagramStore } from '../../store/diagramStore';

interface SwimLaneProps {
  lane: SwimLaneType;
  x: number;
  height: number;
}

export const SwimLane: React.FC<SwimLaneProps> = ({ lane, x, height }) => {
  const { updateLane } = useDiagramStore();
  const [isEditing, setIsEditing] = React.useState(false);
  
  const laneHeight = (lane as any).height || height;

  return (
    <Group x={x} y={0}>
      {/* Dynamic Background Rect with gradient effect */}
      <Rect
        width={lane.width}
        height={laneHeight}
        fill="rgba(161, 136, 127, 0.08)"
        stroke="rgba(109, 76, 65, 0.25)"
        strokeWidth={1.5}
        shadowColor="rgba(78, 52, 46, 0.1)"
        shadowBlur={2}
        shadowOpacity={0.5}
      />
      
      {/* Header Rect - Enhanced Design */}
      <Rect
        width={lane.width}
        height={45}
        fill="#6D4C41"
        stroke="rgba(161, 136, 127, 0.4)"
        strokeWidth={1.5}
        shadowColor="#4E342E"
        shadowBlur={3}
        shadowOpacity={0.3}
      />
      
      {/* Lane Title (Double click to edit) */}
      {!isEditing ? (
        <Text
          text={lane.title.toUpperCase()}
          width={lane.width - 40}
          height={45}
          x={10}
          align="left"
          verticalAlign="middle"
          fill="#D7CCC8"
          fontSize={13}
          fontStyle="bold"
          letterSpacing={0.8}
          onDblClick={() => setIsEditing(true)}
        />
      ) : (
        <Group>
          <Rect width={lane.width} height={45} fill="#8D6E63" />
          <Text
            text="✎ EDITANDO..."
            width={lane.width - 40}
            height={45}
            x={10}
            align="left"
            verticalAlign="middle"
            fill="#D7CCC8"
            fontSize={11}
            fontStyle="italic"
            onClick={() => {
              const newTitle = prompt("Nuevo nombre de la calle:", lane.title);
              if (newTitle) updateLane(lane.id, { title: newTitle });
              setIsEditing(false);
            }}
          />
        </Group>
      )}

      {/* Botón Eliminar Calle (X) - Modern Design */}
      <Group
        x={lane.width - 30}
        y={14}
        onMouseEnter={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'pointer';
          (e.target as any).opacity = 0.8;
        }}
        onMouseLeave={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'default';
          (e.target as any).opacity = 1;
        }}
        onClick={() => {
          if (window.confirm(`¿Estás seguro de eliminar la calle "${lane.title}" y todos sus nodos?`)) {
            useDiagramStore.getState().deleteLane(lane.id);
          }
        }}
        onTap={() => {
          if (window.confirm(`¿Estás seguro de eliminar la calle "${lane.title}" y todos sus nodos?`)) {
            useDiagramStore.getState().deleteLane(lane.id);
          }
        }}
      >
        <Rect width={18} height={18} fill="rgba(239, 68, 68, 0.15)" cornerRadius={3} stroke="#ef4444" strokeWidth={1.5} />
        <Text text="✕" width={18} height={18} align="center" verticalAlign="middle" fill="#ef4444" fontSize={12} fontStyle="bold" />
      </Group>
      
      {/* Right separation line */}
      <Line
        points={[lane.width, 0, lane.width, laneHeight]}
        stroke="rgba(109, 76, 65, 0.2)"
        strokeWidth={1.5}
      />

      {/* Resize Handle (Right) - Enhanced */}
      <Rect
        x={lane.width - 6}
        y={0}
        width={12}
        height={laneHeight}
        fill="transparent"
        draggable
        onMouseEnter={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'col-resize';
          (e.target as any).fill('rgba(161, 136, 127, 0.15)');
        }}
        onMouseLeave={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'default';
          (e.target as any).fill('transparent');
        }}
        onDragMove={(e) => {
          const newWidth = e.target.x() + 6;
          updateLane(lane.id, { width: Math.max(120, newWidth) });
          e.target.x(Math.max(120, newWidth) - 6);
        }}
        onDragEnd={(e) => {
          const newWidth = e.target.x() + 6;
          updateLane(lane.id, { width: Math.max(120, newWidth) });
          e.target.x(Math.max(120, newWidth) - 6);
        }}
      />

      {/* Vertical Resize Handle (Bottom) - Enhanced */}
      <Rect
        x={0}
        y={laneHeight - 6}
        width={lane.width}
        height={12}
        fill="transparent"
        draggable
        onMouseEnter={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'row-resize';
          (e.target as any).fill('rgba(161, 136, 127, 0.15)');
        }}
        onMouseLeave={(e) => {
          const container = e.target.getStage()?.container();
          if (container) container.style.cursor = 'default';
          (e.target as any).fill('transparent');
        }}
        onDragMove={(e) => {
          const newHeight = e.target.y() + 6;
          updateLane(lane.id, { height: Math.max(220, newHeight) } as any);
          e.target.y(Math.max(220, newHeight) - 6);
        }}
        onDragEnd={(e) => {
          const newHeight = e.target.y() + 6;
          updateLane(lane.id, { height: Math.max(220, newHeight) } as any);
          e.target.y(Math.max(220, newHeight) - 6);
        }}
      />
    </Group>
  );
};
