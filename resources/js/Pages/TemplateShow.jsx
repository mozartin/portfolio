import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import SeoHead from '../Components/SeoHead';
import { findTemplate } from '../templates/registry';

export default function TemplateShow({ slug }) {
    const { url } = usePage();
    const preview = new URLSearchParams(url.split('?')[1] ?? '').get('preview') === '1';
    const entry = findTemplate(slug);
    const [Template, setTemplate] = useState(null);

    useEffect(() => {
        if (!entry) return undefined;
        let cancelled = false;
        entry.load().then((mod) => {
            if (!cancelled) setTemplate(() => mod.default);
        });
        return () => {
            cancelled = true;
        };
    }, [entry]);

    if (!entry) {
        return (
            <div className="flex min-h-screen flex-col items-start justify-center gap-4 bg-mist px-8 font-regular text-plum">
                <SeoHead title="Template" path={`/templates/${slug}`} noIndex />
                <p>This template is not on the list.</p>
                <Link href="/templates" className="underline">
                    All templates
                </Link>
            </div>
        );
    }

    return (
        <>
            <SeoHead
                title={entry.name}
                description={entry.blurb}
                path={`/templates/${entry.slug}`}
                noIndex={preview}
            />
            {!preview && entry.slug !== 'skela' && (
                <div className="sticky top-0 z-50 flex items-center justify-between bg-plum px-5 py-2.5 text-sm text-white">
                    <Link href="/templates" className="font-regular text-white/90 hover:text-white">
                        ← All templates
                    </Link>
                    <span className="font-regular text-white/70">{entry.name}</span>
                </div>
            )}
            {Template ? <Template /> : (
                <div className="min-h-screen" style={{ background: entry.previewColor }} />
            )}
        </>
    );
}
