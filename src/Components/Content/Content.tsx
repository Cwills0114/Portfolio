import type { TimelineItem } from '../../Types';
import './ContentStyles.scss';

interface ContentProps {
    activeItem?: TimelineItem | null;
}

export const Content = ({ activeItem }: ContentProps) => {
    if (!activeItem) return null;
    return (
        <div className="content__container">
            <div className="content__title__container">
                <div className="content__title">
                    Partner Connect
                    <div className="content__subtitle">World Food Programme</div>
                </div>
                <div className="content__title__subtext">
                    Partner connect enables the reporting and data collection of food distributed by
                    the partners of the world food programme
                </div>
            </div>
            <div className="content__main">test</div>
        </div>
    );
};
