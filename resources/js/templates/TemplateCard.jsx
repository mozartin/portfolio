import { Link } from '@inertiajs/react';
import { useState } from 'react';
import TemplatePreviewFrame from './TemplatePreviewFrame';

export default function TemplateCard({ template }) {
    const [touring, setTouring] = useState(false);

    return (
        <article
            className="relative"
            onMouseEnter={() => setTouring(true)}
            onMouseLeave={() => setTouring(false)}
        >
            <TemplatePreviewFrame
                template={template}
                touring={touring}
                className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-plum/10"
            />
            <h2 className="mt-5 font-heading text-3xl text-plum md:text-4xl">{template.name}</h2>
            <p className="mt-2 max-w-md font-regular text-plum/70">{template.blurb}</p>
            <Link
                href={`/templates/${template.slug}`}
                className="absolute inset-0 rounded-[20px]"
                aria-label={`Open the ${template.name} template`}
            />
        </article>
    );
}
