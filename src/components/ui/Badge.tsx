'use client';

import React from 'react';

type BadgeStatus = 'PENDING' | 'DISPENSED' | 'CANCELLED';

interface BadgeProps {
    status: BadgeStatus;
    className?: string;
}

const statusConfig: Record<BadgeStatus, { label: string; classes: string }> = {
    PENDING: {
        label: 'Pending',
        classes: 'bg-amber-50 text-amber-700 border border-amber-200',
    },
    DISPENSED: {
        label: 'Dispensed',
        classes: 'bg-green-50 text-green-700 border border-green-200',
    },
    CANCELLED: {
        label: 'Cancelled',
        classes: 'bg-red-50 text-red-700 border border-red-200',
    },
};

export default function Badge({ status, className = '' }: BadgeProps) {
    const config = statusConfig[status];
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.classes} ${className}`}
        >
            <span
                className={`w-1.5 h-1.5 rounded-full ${status === 'PENDING' ? 'bg-amber-500' : status === 'DISPENSED' ? 'bg-green-500' : 'bg-red-500'
                    }`}
            />
            {config.label}
        </span>
    );
}
