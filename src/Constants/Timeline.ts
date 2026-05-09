import type { TimelineItem } from '../Types';

export const ITEM_COLORS = [
    {
        bg: 'linear-gradient(to bottom, #8b5cf6, #7c3aed)',
        border: '#a78bfa',
        glow: 'rgba(139, 92, 246, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #3b82f6, #2563eb)',
        border: '#60a5fa',
        glow: 'rgba(59, 130, 246, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #06b6d4, #0891b2)',
        border: '#67e8f9',
        glow: 'rgba(6, 182, 212, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #10b981, #059669)',
        border: '#6ee7b7',
        glow: 'rgba(16, 185, 129, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #84cc16, #65a30d)',
        border: '#bef264',
        glow: 'rgba(132, 204, 22, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #f59e0b, #d97706)',
        border: '#fcd34d',
        glow: 'rgba(245, 158, 11, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #f97316, #ea580c)',
        border: '#fdba74',
        glow: 'rgba(249, 115, 22, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #ef4444, #dc2626)',
        border: '#fca5a5',
        glow: 'rgba(239, 68, 68, 0.35)',
    },
    {
        bg: 'linear-gradient(to bottom, #ec4899, #db2777)',
        border: '#f9a8d4',
        glow: 'rgba(236, 72, 153, 0.35)',
    },
];

export const items: Array<TimelineItem> = [
    {
        id: 0,
        startDate: new Date(2020, 8, 1),
        endDate: new Date(2021, 4, 1),
        hoverText: 'TEST HOVER 1',
        content: 'test 1',
    },
    {
        id: 1,
        startDate: new Date(2021, 8, 1),
        endDate: new Date(2021, 11, 1),
        hoverText: 'TEST HOVER 2',
        content: 'test 2',
    },
    {
        id: 2,
        startDate: new Date(2022, 2, 1),
        endDate: new Date(2023, 6, 1),
        hoverText: 'TEST HOVER 3',
        content: 'test 3',
    },
    {
        id: 3,
        startDate: new Date(2025, 2, 1),
        endDate: new Date(2026, 6, 1),
        hoverText: 'TEST HOVER 4',
        content: 'test 4',
    },
];
