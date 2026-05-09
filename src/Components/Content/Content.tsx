import type { TimelineItem } from '../../Types';
import './ContentStyles.scss';

interface ContentProps {
    activeItem?: TimelineItem | null;
}

export const Content = ({ activeItem }: ContentProps) => {
    if (!activeItem) return null;
    return <div className="content-container">{activeItem.content}</div>;
};
