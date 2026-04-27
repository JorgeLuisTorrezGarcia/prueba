import React from 'react';
import { Rect, Text, Group } from 'react-konva';
import { DiagramNode, PortPosition } from '../../types/diagram';
import { NodePorts } from './NodePorts';

interface NodeProps {
  node: DiagramNode;
  isSelected: boolean;
  isConnecting: boolean;
  activePort: PortPosition | null;
  isExecutionActive?: boolean;
  executionStatus?: string;
  onSelect: (e: any) => void;
  onDblClick?: (e: any) => void;
  onConnectStart: (port: PortPosition) => void;
  onConnectEnd: (port: PortPosition) => void;
  onDragMove: (e: any) => void;
  onDragEnd: (e: any) => void;
}

export const ActivityNode: React.FC<NodeProps> = ({
  node,
  isSelected,
  isConnecting,
  activePort,
  isExecutionActive,
  executionStatus,
  onSelect,
  onDblClick,
  onConnectStart,
  onConnectEnd,
  onDragMove,
  onDragEnd,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  return (
    <Group
      id={node.id}
      x={node.x}
      y={node.y}
      draggable
      onClick={onSelect}
      onDblClick={onDblClick}
      onTap={onSelect}
      onDblTap={onDblClick}
      onDragMove={onDragMove}
      onDragEnd={onDragEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Rect
        width={node.width}
        height={node.height}
        fill={node.color || '#8D6E63'}
        cornerRadius={node.type === 'activity' ? 28 : 0}
        stroke={isExecutionActive ? '#10b981' : (isSelected ? '#A1887F' : 'rgba(161, 136, 127, 0.5)')}
        strokeWidth={isExecutionActive ? 4 : (isSelected ? 2.5 : 1.5)}
        shadowColor={isExecutionActive ? '#10b981' : (isSelected ? '#4E342E' : 'transparent')}
        shadowBlur={isExecutionActive ? 16 : (isSelected ? 8 : 0)}
        shadowOpacity={isExecutionActive ? 0.8 : (isSelected ? 0.5 : 0)}
      />
      <Text
        text={node.label}
        width={node.width}
        height={node.height}
        align="center"
        verticalAlign="middle"
        fill="#D7CCC8"
        fontSize={15}
        fontStyle="bold"
        letterSpacing={0.3}
        padding={10}
        fillAfterStrokeEnabled
      />

      {/* Puertos de Conexión (visibles al hacer hover o conectar) */}
      <NodePorts
        node={node}
        visible={isHovered}
        isConnecting={isConnecting}
        activePort={activePort}
        onConnectStart={onConnectStart}
        onConnectEnd={onConnectEnd}
      />
    </Group>
  );
};
