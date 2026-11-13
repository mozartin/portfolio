import React from 'react';
import SeoHead from '../Components/SeoHead';
import ServicesPage from '../Components/Relume/services/index';

export default function Services() {
    return (
        <>
            <SeoHead
                title="Services"
                description="Websites built from a clear base, optional modules, and a monthly hosting subscription - estimate your project and get in touch."
                path="/services"
            />
            <ServicesPage />
        </>
    );
}
