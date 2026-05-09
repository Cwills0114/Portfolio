import { useEffect, useMemo, useRef, useState } from 'react';
import './TimelineStyles.scss';
import { ITEM_COLORS } from '../../Constants';
import type { TimelineItem } from '../../Types';
import { TimelinePopover } from './Components';

interface TimelineProps {
    items: Array<TimelineItem>;
    onActiveItemChange: (item: TimelineItem | null) => void;
}
export const Timeline = ({ onActiveItemChange, items }: TimelineProps) => {
    const [left, setLeft] = useState(0);
    const [hoveredItem, setHoveredItem] = useState<TimelineItem | null>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        setLeft(percent);
    };

    const timelineStart = new Date(2020, 0, 1);
    const timelineEnd = new Date(2027, 0, 1);

    const getPositionPercent = (date: Date) => {
        const total = timelineEnd.getTime() - timelineStart.getTime();
        const offset = date.getTime() - timelineStart.getTime();
        return (offset / total) * 100;
    };

    const isPlayheadOverItem = (playheadPercent: number, item: TimelineItem) => {
        const start = getPositionPercent(item.startDate);
        const end = getPositionPercent(item.endDate);

        return playheadPercent >= start && playheadPercent <= end;
    };

    const activeItem = useMemo(() => {
        return items.find((item) => isPlayheadOverItem(left, item)) ?? null;
    }, [left, items]);

    const previousItemRef = useRef<number | null>(null);

    useEffect(() => {
        const currentId = activeItem?.id ?? null;

        if (previousItemRef.current !== currentId) {
            previousItemRef.current = currentId;

            onActiveItemChange(activeItem);
        }
    }, [activeItem, onActiveItemChange]);

    const onItemMouseEnter = (item: TimelineItem) => (e: React.MouseEvent<HTMLDivElement>) => {
        setHoveredItem(item);

        setMousePosition({
            x: e.clientX,
            y: e.clientY,
        });
    };

    const onItemMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        setMousePosition({
            x: e.clientX,
            y: e.clientY,
        });
    };

    const onItemMouseLeave = () => {
        setHoveredItem(null);
    };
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
