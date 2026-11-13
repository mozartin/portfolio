import SeoHead from '../Components/SeoHead';
import { Navbar1 } from '../Components/Relume/Shared/Navbar1';
import { Footer7 } from '../Components/Relume/Shared/Footer7';
import { StudioAtmosphere } from '../Components/Relume/Shared/StudioAtmosphere';
import { StudioRule } from '../Components/Relume/Shared/StudioRule';
import TemplateCard from '../templates/TemplateCard';
import { templates } from '../templates/registry';

export default function Templates() {
    return (
        <>
            <SeoHead
                title="Templates"
                description="Starting points for a client site. Each template keeps its own type, color, and layout."
                path="/templates"
            />
            <Navbar1 />
            <section className="relative overflow-hidden px-[5%] py-16 text-white md:py-24">
                <StudioAtmosphere intensity="soft" />
                <div className="container relative z-10 max-w-3xl">
                    <StudioRule align="left" className="mb-6" />
                    <p className="mb-3 font-regular italic text-lavender">Choose a direction</p>
                    <h1 className="mb-5 font-heading text-6xl font-bold md:text-9xl">Templates</h1>
                    <p className="max-w-xl font-regular text-white/75">
                        A few ways a site can open. Open any preview to see the full page, with its own type and layout.
                    </p>
                </div>
            </section>
            <section className="bg-mist px-[5%] py-16 md:py-24">
                <div className="container grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
                    {templates.map((template) => (
                        <TemplateCard key={template.slug} template={template} />
                    ))}
                </div>
            </section>
            <Footer7 />
        </>
    );
}
