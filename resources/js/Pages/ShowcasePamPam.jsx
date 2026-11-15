import React from 'react';
import SeoHead from '../Components/SeoHead';
import PamPamPage from '../Components/Relume/showcase/PamPamPage';

export default function ShowcasePamPam() {
    return (
        <>
            <SeoHead
                title="PamPam Workshop · Case Study"
                description="An artisan storefront for hand-carved wooden jewelry - light and dark themes, faceted shop filters, Filament CMS, and Etsy-integrated checkout."
                path="/showcase/pampam-workshop"
            />
            <PamPamPage />
        </>
    );
}
