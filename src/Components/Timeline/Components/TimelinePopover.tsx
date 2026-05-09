import type { TimelineItem } from '../../../Types';

interface PopoverProps {
    hoveredItem?: TimelineItem | null;
    mousePosition: { x: number; y: number };
}

export const TimelinePopover = ({ hoveredItem, mousePosition }: PopoverProps) => {
    return (
        <>
            {hoveredItem && (
                <div
                    className="timeline-popover"
                    style={{
                        left: mousePosition.x - 20,
                        top: mousePosition.y - 40,
                    }}
                >
                    <div className="popover-title">{hoveredItem.hoverText}</div>

                    <div className="popover-date">
                        {hoveredItem.startDate.toLocaleDateString('default', {
                            year: 'numeric',
                            month: 'long',
                        })}
                        {' - '}
                        {hoveredItem.endDate.toLocaleDateString('default', {
                            month: 'long',
                            year: 'numeric',
                        })}
                    </div>
                </div>
            )}
        </>
    );
};
