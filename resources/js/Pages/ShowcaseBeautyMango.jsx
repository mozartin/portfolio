import React from 'react';
import SeoHead from '../Components/SeoHead';
import BeautyMangoPage from '../Components/Relume/showcase/BeautyMangoPage';

export default function ShowcaseBeautyMango() {
    return (
        <>
            <SeoHead
                title="Beauty Mango · Case Study"
                description="A premium multilingual site for a Rotterdam laser studio - editorial brand UI, Filament CMS, Altegio booking, and an OpenAI Ask assistant."
                path="/showcase/beauty-mango"
            />
            <BeautyMangoPage />
        </>
    );
}
