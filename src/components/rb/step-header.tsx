import React from "react";

interface StepHeaderProps {
    title: string;
    description: string;
}

export function StepHeader({ title, description }: StepHeaderProps) {
    return (
        <div className="mb-8 border-b pb-6">
            <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{description}</p>
        </div>
    );
}
