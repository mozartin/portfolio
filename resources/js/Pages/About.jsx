import React from 'react';
import SeoHead from '../Components/SeoHead';
import AboutPage from '../Components/Relume/about/index';

export default function About() {
    return (
        <>
            <SeoHead
                title="Meet me"
                description="Hi, I'm Olena Beliavska — full-stack web developer building modern, responsive websites and web apps from concept and design through to code and deployment."
                path="/about"
            />
            <AboutPage />
        </>
    );
}
