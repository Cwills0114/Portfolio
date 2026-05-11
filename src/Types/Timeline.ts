export interface TimelineItem {
    id: number;
    startDate: Date;
    endDate: Date;
    hoverText: string;
    content: React.Component;
}
