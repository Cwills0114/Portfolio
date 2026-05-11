import './TimelineStyles.scss';
import { ITEM_COLORS } from '../../Constants';
import { TimelinePopover } from './Components';
import { useTimeline, type TimelineProps } from './Timeline.hooks';

export const Timeline = ({ onActiveItemChange, items }: TimelineProps) => {
    const {
        onClick,
        getPositionPercent,
        onItemMouseEnter,
        onItemMouseLeave,
        onItemMouseMove,
        hoveredItem,
        mousePosition,
        left,
    } = useTimeline({ items, onActiveItemChange });
    return (
        <div className="timeline-container">
            <div className="timeline-track" onClick={onClick}>
                {items.map((item, index) => {
                    const left = getPositionPercent(item.startDate);
                    const right = getPositionPercent(item.endDate);

                    const width = right - left;
                    const color = ITEM_COLORS[index % ITEM_COLORS.length];

                    return (
                        <>
                            <div
                                onMouseEnter={onItemMouseEnter(item)}
                                onMouseMove={onItemMouseMove}
                                onMouseLeave={onItemMouseLeave}
                                className="item"
                                key={`item-${item.id}`}
                                style={{
                                    left: `${left}%`,
                                    width: `${width}%`,
                                    background: color.bg,
                                    borderColor: color.border,
                                    boxShadow: `
          0 8px 20px ${color.glow},
          inset 0 1px 0 rgba(255,255,255,0.08)
        `,
                                }}
                            />
                        </>
                    );
                })}

                <div className="timeline-playhead" style={{ left: `${left}%` }} />
            </div>
            <TimelinePopover hoveredItem={hoveredItem} mousePosition={mousePosition} />
        </div>
    );
};
