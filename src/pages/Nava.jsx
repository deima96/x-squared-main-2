import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import BrochureButton from '../components/BrochureButton';

const Nava = () => {
    useEffect(() => {
        // Make navbar transparent on this page
        const navbar = document.querySelector('nav');
        const originalBg = navbar?.style.backgroundColor;
        const originalBackdrop = navbar?.style.backdropFilter;

        if (navbar) {
            navbar.style.backgroundColor = 'transparent';
            navbar.style.backdropFilter = 'none';
        }

        // Override footer background to match Nava page bg
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.style.backgroundColor = '#687D5F';
        }

        // Inject style overrides for footer text color on this page
        const styleTag = document.createElement('style');
        styleTag.setAttribute('data-nava-footer', 'true');
        styleTag.textContent = `
            .footer,
            .footer .section-title,
            .footer .section-subtitle,
            .footer .column-title,
            .footer .link-list a,
            .footer .brand-description,
            .footer .contact-title,
            .footer .contact-address,
            .footer .contact-link,
            .footer .social-icon,
            .footer .form-input,
            .footer .form-select,
            .footer .form-textarea,
            .footer .form-input::placeholder,
            .footer .form-select option,
            .footer .form-textarea::placeholder {
                color: #B7C6A9 !important;
            }
            .footer .form-input,
            .footer .form-select,
            .footer .form-textarea {
                border-color: rgba(183, 198, 169, 0.4) !important;
                background: transparent !important;
            }
            .footer .submit-button {
                background: #B7C6A9 !important;
                color: #4E2520 !important;
            }
            .footer .social-icon {
                border-color: rgba(183, 198, 169, 0.4) !important;
            }
            .footer .social-icon:hover {
                background: #B7C6A9 !important;
                border-color: #B7C6A9 !important;
                color: #687D5F !important;
            }
            .footer .footer-bottom {
                border-top-color: rgba(183, 198, 169, 0.2) !important;
            }
        `;
        document.head.appendChild(styleTag);

        // Cleanup: restore navbar and footer when leaving this page
        return () => {
            if (navbar) {
                navbar.style.backgroundColor = originalBg || '';
                navbar.style.backdropFilter = originalBackdrop || '';
            }
            if (footer) {
                footer.style.backgroundColor = '';
            }
            // Remove injected footer style overrides
            const injectedStyle = document.querySelector('style[data-nava-footer]');
            if (injectedStyle) {
                injectedStyle.remove();
            }
        };
    }, []);

    return (
        <div className="nava-bg">
            <style>{`
        @font-face {
          font-family: 'Yellowtail';
          src: url('/fonts/Yellowtail-Regular.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
        }
        @font-face {
          font-family: 'Montserrat-Bold';
          src: url('/fonts/Montserrat-Bold.ttf') format('truetype');
          font-weight: bold;
          font-style: normal;
        }
        @font-face {
          font-family: 'Montserrat-Medium';
          src: url('/fonts/Montserrat-Medium.ttf') format('truetype');
          font-weight: 500;
          font-style: normal;
        }
        @font-face {
          font-family: 'IvarDisplay-Italic';
          src: url('/fonts/IvarDisplay-Italic.otf') format('opentype');
          font-weight: normal;
          font-style: italic;
        }
        @font-face {
          font-family: 'IvarDisplay-Regular';
          src: url('/fonts/IvarDisplay-Regular (1) 1.otf') format('opentype');
          font-weight: normal;
          font-style: normal;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .nava-bg {
          width: 100%;
          min-height: 100vh;
          background-image: url(/assets/zD4ZnM_extracted-opt.webp);
          background-size: 100% auto;
          background-position: top center;
          background-repeat: no-repeat;
          background-color: #687D5F;
          background-attachment: scroll;
          position: relative;
          z-index: 1;
          overflow-x: hidden;
        }
        
        .nava-hero {
          position: relative;
          z-index: 2;
          padding: 6rem 2rem;
          text-align: left;
          color: #B7C6A9;
          max-width: 100%;
          margin: 0 auto;
          padding-top: 50vw;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding-left: 8rem;
        }

        .nava-title {
          font-family: 'IvarDisplay-Regular', serif;
          font-size: 3rem;
          font-style: normal;
          margin: 0 0 0.5rem 0;
          line-height: 1.2;
          font-weight: 400;
          text-align: center;
          padding-left: 16rem;
        }
        
        .nava-title span {
          font-size: 6.5rem;
        }

        .nava-subtitle {
          font-family: 'IvarDisplay-Italic', serif;
          font-size: 2rem;
          font-style: italic;
          margin: 0 0 2rem 0;
          color: #B7C6A9;
          line-height: 1.2;
          font-weight: 400;
          text-align: right;
          padding-left: 28rem;
        }

        .nava-desc {
          font-family: 'IvarDisplay-Italic', serif;
          font-size: 2.4rem;
          font-style: italic;
          font-weight: 400;
          line-height: 1.8;
          margin: 0rem 0 4rem 0;
          color: #B7C6A9;
          max-width: 1000px;
          text-align: left;
          padding-left: 24rem;
        }

        /* full-bleed inside the padded hero column */
        .nava-corridor {
          position: relative;
          width: 100vw;
          left: 50%;
          transform: translateX(-50%);
          aspect-ratio: 1920 / 990;
          margin: 2rem 0 4rem 0;
        }

        .nava-corridor-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        /* wordmark sits left of the map, sized to the design proportions */
        .nava-corridor-text {
          inset: auto;
          top: 43%;
          left: 11.7%;
          width: 38.7%;
          height: auto;
        }

        /* phones: stack the wordmark above a zoomed-in map so both stay legible */
        @media (max-width: 900px) {
          .nava-corridor {
            aspect-ratio: auto;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            overflow: hidden;
            margin: 1rem 0 3rem 0;
          }

          .nava-corridor-layer {
            position: static;
            width: 100%;
            height: auto;
          }

          .nava-corridor-text {
            order: -1;
            top: auto;
            left: auto;
            width: 86%;
            margin-left: 7%;
          }

          /* map ink sits at 47-100% of the canvas: show that half, zoomed */
          .nava-corridor-map {
            width: 222%;
            max-width: none;
            margin-left: -111%;
          }
        }

        .nava-section {
          margin-left: -5rem;
        }
        
        .nava-img-1 {
          padding-left: 12em;
        }

        .nava-img-2 {
          padding-right: 12rem;
        }

        .nava-img-3 {
          padding-left: 12em;
        }
        
        .nava-logo {
          display: block;
          height: 110px;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          object-position: left center;
          margin: 0 0 1rem 0;
        }

        .nava-text-1 {
          max-width: 550px;
          padding-left: 8rem;
        }

        .nava-text-2 {
          max-width: 550px;
          padding-left: 12rem;
        }

        .nava-text-3 {
          max-width: 550px;
          padding-left: 8rem;
        }

        /* Kandavara: on desktop the quote sits below the buttons, pulled toward the photo
           as in the design; phones keep the overlay on the image like the other sections */
        .kand-quote-desktop { display: none; }
        @media (min-width: 1024px) {
          .nava-quote.kand-quote-desktop {
            display: block;
            margin: 2.5rem 0 0 0;
            max-width: 380px;
          }
          .quote-container-3 { display: none !important; }
        }
        /* enough room between photo and text to pull the quote toward the photo */
        @media (min-width: 1280px) {
          .nava-quote.kand-quote-desktop { margin-left: -5rem; }
        }

        
        .nava-quote {
          font-family: 'Yellowtail', cursive;
          font-size: 2rem;
          font-style: italic;
          font-weight: 400;
          line-height: 1.6;
          color: #B7C6A9;
          margin: 0;
        }

        @media (min-width: 1400px) {
          .nava-hero { padding-top: 100rem; }
        }

        @media (max-width: 1024px) {
          .nava-hero { padding-left: 4rem; padding-top: 60vw; }
          .nava-title { padding-left: 0; text-align: left; }
          .nava-subtitle { padding-left: 0; text-align: left; }
          .nava-desc { padding-left: 0; }
          .nava-section { margin-left: 0; margin-top: 5rem; padding-bottom: 5rem; overflow-x: hidden; }
          .nava-img-1, .nava-img-3 { padding-left: 2rem; padding-right: 2rem; }
          .nava-img-2 { padding-right: 2rem; padding-left: 2rem; order: -1; }
          .nava-text-1, .nava-text-2, .nava-text-3 { padding-left: 0; padding-right: 0; }
          .nava-text-2 { margin-top: 5rem; }
        }

        @media (max-width: 768px) {
          .nava-hero { padding-left: 2rem; padding-right: 2rem; padding-top: 85vw; }
          .nava-title { font-size: 2.2rem; }
          .nava-title span { font-size: 3.5rem; }
          .nava-subtitle { font-size: 1.4rem; margin-top: 1rem; }
          .nava-desc { font-size: 1.2rem; }
          .nava-quote { font-size: 1.3rem; }
          .nava-text-1, .nava-text-3 { margin-top: 5rem; }
          .nava-img-2 { margin-top: 3rem; }
          .nava-logo { height: 74px; }
          .nava-text-1 h3, .nava-text-2 h3, .nava-text-3 h3 {
            font-size: 2rem !important;
            word-break: break-word;
            overflow-wrap: break-word;
          }
          .nava-text-1 p, .nava-text-2 p, .nava-text-3 p {
            font-size: 1rem !important;
          }
          
          .ring-container-1, .ring-container-2, .ring-container-3 {
            width: 100px !important;
            height: 100px !important;
          }
          .ring-container-1, .ring-container-3 { top: -50px !important; right: 20px !important; }
          .ring-container-1 svg, .ring-container-3 svg { width: 100px !important; height: 100px !important; }
          .ring-container-2 { top: -50px !important; left: 20px !important; }
          .ring-container-2 svg { width: 100px !important; height: 100px !important; }
          
          .quote-container-1, .quote-container-3 {
            bottom: -50px !important;
            right: 10px !important;
            max-width: 250px !important;
          }
          .quote-container-2 {
            bottom: -50px !important;
            left: 10px !important;
            max-width: 250px !important;
          }
        }
      `}</style>
            <div className="nava-hero">
                <h2 className="nava-title">
                    A Lifestyle <span>Beyond</span>
                </h2>
                <h3 className="nava-subtitle">
                    The Ordinary Awaits _
                </h3>
                <p className="nava-desc">
                    For most of India, home is a final aspiration.
                    A lifetime of saving, investing & planning goes into calling a place your home.
                </p>

                {/* ─── Conscious Living Corridor — map + wordmark layers ─── */}
                <div className="nava-corridor">
                    <img
                        src="/assets/nava-corridor-map.webp"
                        alt="Map of the Nava projects around Chikkaballapur"
                        className="nava-corridor-layer nava-corridor-map"
                        loading="lazy"
                        decoding="async"
                    />
                    <motion.img
                        src="/assets/nava-corridor-text.webp"
                        alt="Conscious living Corridor"
                        className="nava-corridor-layer nava-corridor-text"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                {/* ─── NAVA HARIHARA — Full-Width 2-Column Grid Section ─── */}
                <section className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2 mt-32 nava-section">

                    {/* Left Column — Image + Ring */}
                    <div className="relative min-h-[50vh] lg:min-h-screen nava-img-1">
                        <div className="relative w-full h-full">
                            {/* Inner wrapper: overflow-hidden only for image masking */}
                            <div className="relative z-10 overflow-hidden w-full h-full">
                                <img
                                    src="/assets/Asset 9.svg"
                                    alt="Nava Harihara"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Circular text ring — sibling of image wrapper, free to overflow */}
                            <div className="ring-container-1" style={{ position: 'absolute', top: '-60px', right: '0px', width: '180px', height: '180px', zIndex: 0 }}>
                                <svg viewBox="0 0 180 180" width="180" height="180" style={{ animation: 'spin 10s linear infinite' }}>
                                    <defs>
                                        <path id="circlePathHarihara" d="M 90,90 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
                                    </defs>
                                    <text fill="#B7C6A9" fontSize="14" fontFamily="MyriadPro, sans-serif" fontWeight="700" letterSpacing="5">
                                        <textPath href="#circlePathHarihara">
                                            NAVA HARIHARA • NAVA HARIHARA •
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                            {/* Quote text — bottom right of image */}
                            <div className="quote-container-1" style={{
                                position: 'absolute',
                                bottom: '80px',
                                right: '-40px',
                                maxWidth: '400px',
                                zIndex: 10,
                            }}>
                                <p className="nava-quote">
                                    I believe in the simple life, in getting back to our roots, and helping others do the same.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column — Content */}
                    <div className="flex items-center justify-center lg:justify-start px-8 sm:px-12 md:px-16 lg:px-20 xl:px-28 py-20 lg:py-0" style={{ backgroundColor: 'transparent' }}>
                        <div className="nava-text-1">
                            <img
                                src="/assets/nava-harihara-logo.webp"
                                alt="Nava Harihara"
                                className="nava-logo"
                            />
                            <p style={{ fontFamily: "'Montserrat-Medium', sans-serif", fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.9)', margin: '1.5rem 0 0 0' }}>
                                Nestled in the calm, close to the sacred Isha Foundation, this is a sanctuary where you can disconnect from the world and reconnect with yourself. But true peace of mind comes from knowing your future is secure. That is why we have built this project on a foundation of absolute transparency and growth.
                            </p>
                            <div className="flex flex-wrap items-center gap-4" style={{ marginTop: '6rem' }}>
                                <BrochureButton href="/assets/Nava%20Harihara.pdf" fileName="Nava-Harihara-Brochure.pdf" project="Nava Harihara" className="inline-flex items-center justify-center gap-3 border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black" style={{ padding: '1rem 1.5rem 1rem 1rem' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    <span style={{ fontFamily: "'MontserratSemiBold', 'Montserrat', sans-serif", fontSize: '1rem', fontWeight: 600, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>Download Brochure</span>
                                </BrochureButton>
                                <a
                                    href="https://www.instagram.com/navaharihara?igsh=MTVnems0M2V3b3ptMQ=="
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    title="Instagram"
                                    className="inline-flex items-center justify-center border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black"
                                    style={{ padding: '1rem' }}
                                >
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                </section>
                {/* ─── NAVA MANCHANBALLE — Full-Width 2-Column Grid Section ─── */}
                <section className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2 mt-32 nava-section">

                    {/* Left Column — Content */}
                    <div className="flex items-center justify-center lg:justify-start px-8 sm:px-12 md:px-16 lg:px-20 xl:px-28 py-20 lg:py-0" style={{ backgroundColor: 'transparent' }}>
                        <div className="nava-text-2">
                            <img
                                src="/assets/nava-manchanabelle-logo.webp"
                                alt="Nava Manchanballe"
                                className="nava-logo"
                            />
                            <p style={{ fontFamily: "'Montserrat-Medium', sans-serif", fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.9)', margin: '1.5rem 0 0 0' }}>
                                A Premium Plotted Development in the heart of North Bengaluru's next great expansion. Located just 45 minutes from the Bengaluru International Airport, Nava Manchanballe offers a rare balance between the calm of the Isha Foundation corridor and the rapid appreciation of a booming infrastructure zone.
                            </p>
                            <div className="flex flex-wrap items-center gap-4" style={{ marginTop: '6rem' }}>
                                <BrochureButton href="/assets/Nava%20Manchanballe.pdf" fileName="Nava-Manchanballe-Brochure.pdf" project="Nava Manchanballe" className="inline-flex items-center justify-center gap-3 border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black" style={{ padding: '1rem 1.5rem 1rem 1rem' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    <span style={{ fontFamily: "'MontserratSemiBold', 'Montserrat', sans-serif", fontSize: '1rem', fontWeight: 600, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>Download Brochure</span>
                                </BrochureButton>
                                <a
                                    href="https://www.instagram.com/navamanchanballe?igsh=bmk1Z2R0dDkzczcw"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    title="Instagram"
                                    className="inline-flex items-center justify-center border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black"
                                    style={{ padding: '1rem' }}
                                >
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column — Image + Ring */}
                    <div className="relative min-h-[50vh] lg:min-h-screen nava-img-2">
                        <div className="relative w-full h-full">
                            {/* Inner wrapper: overflow-hidden only for image masking */}
                            <div className="relative z-10 overflow-hidden w-full h-full">
                                <img
                                    src="/assets/Asset 5.svg"
                                    alt="Nava Manchanballe"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Circular text ring — sibling of image wrapper, free to overflow */}
                            <div className="ring-container-2" style={{ position: 'absolute', top: '-60px', left: '40px', width: '180px', height: '180px', zIndex: 0 }}>
                                <svg viewBox="0 0 180 180" width="180" height="180" style={{ animation: 'spin 10s linear infinite' }}>
                                    <defs>
                                        <path id="circlePathManchanballe" d="M 90,90 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
                                    </defs>
                                    <text fill="#B7C6A9" fontSize="14" fontFamily="MyriadPro, sans-serif" fontWeight="700" letterSpacing="5">
                                        <textPath href="#circlePathManchanballe">
                                            NAVA MANCHANBALLE • NAVA MANCHANBALLE •
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                            {/* Quote text — bottom left of image */}
                            <div className="quote-container-2" style={{
                                position: 'absolute',
                                bottom: '40px',
                                left: '40px',
                                maxWidth: '400px',
                                zIndex: 10,
                            }}>
                                <p className="nava-quote">
                                    You're not simply buying a plot. You're becoming part of a larger ecosystem here.
                                </p>
                            </div>
                        </div>
                    </div>

                </section>

                {/* ─── NAVA KANDAVARA — Full-Width 2-Column Grid Section ─── */}
                <section className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2 mt-32 nava-section">

                    {/* Left Column — Image + Ring */}
                    <div className="relative min-h-[50vh] lg:min-h-screen nava-img-3">
                        <div className="relative w-full h-full">
                            <div className="relative z-10 overflow-hidden w-full h-full">
                                <img
                                    src="/assets/nava-kandavara-stamp.svg"
                                    alt="Nava Kandavara"
                                    className="w-full h-full object-contain object-left"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            {/* Circular text ring — sibling of image wrapper, free to overflow */}
                            <div className="ring-container-3" style={{ position: 'absolute', top: '-60px', right: '0px', width: '180px', height: '180px', zIndex: 0 }}>
                                <svg viewBox="0 0 180 180" width="180" height="180" style={{ animation: 'spin 10s linear infinite' }}>
                                    <defs>
                                        <path id="circlePathKandavara" d="M 90,90 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
                                    </defs>
                                    <text fill="#B7C6A9" fontSize="14" fontFamily="MyriadPro, sans-serif" fontWeight="700" letterSpacing="5">
                                        <textPath href="#circlePathKandavara">
                                            NAVA KANDAVARA • NAVA KANDAVARA •
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                            {/* Quote text — bottom right of image */}
                            <div className="quote-container-3" style={{
                                position: 'absolute',
                                bottom: '80px',
                                right: '-40px',
                                maxWidth: '400px',
                                zIndex: 10,
                            }}>
                                <p className="nava-quote">
                                    I believe in the simple life, in getting back to our roots, and helping others do the same.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column — Content */}
                    <div className="flex items-center justify-center lg:justify-start px-8 sm:px-12 md:px-16 lg:px-20 xl:px-28 py-20 lg:py-0" style={{ backgroundColor: 'transparent' }}>
                        <div className="nava-text-3">
                            <img
                                src="/assets/nava-kandwara-logo.webp"
                                alt="Nava Kandavara"
                                className="nava-logo"
                            />
                            <p style={{ fontFamily: "'Montserrat-Medium', sans-serif", fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.9)', margin: '1.5rem 0 0 0' }}>
                                Villas and villaments on 4.25 acres in Bengaluru's northern growth corridor. Nava Kandavara sits where infrastructure investment is moving, offering larger plots than city alternatives at better entry points. Designed for primary residences or long-term holds, for buyers who track development patterns, not just property listings.
                            </p>
                            <div className="flex flex-wrap items-center gap-4" style={{ marginTop: '6rem' }}>
                                <BrochureButton href="/assets/Nava%20Kandavara.pdf" fileName="Nava-Kandavara-Brochure.pdf" project="Nava Kandavara" className="inline-flex items-center justify-center gap-3 border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black" style={{ padding: '1rem 1.5rem 1rem 1rem' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    <span style={{ fontFamily: "'MontserratSemiBold', 'Montserrat', sans-serif", fontSize: '1rem', fontWeight: 600, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>Download Brochure</span>
                                </BrochureButton>
                                <a
                                    href="https://www.instagram.com/navakandavara?obrf=cTczcnh3cTFneG5q"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    title="Instagram"
                                    className="inline-flex items-center justify-center border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-black"
                                    style={{ padding: '1rem' }}
                                >
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                    </svg>
                                </a>
                            </div>
                            <p className="nava-quote kand-quote-desktop">
                                I believe in the simple life, in getting back to our roots, and helping others do the same.
                            </p>
                        </div>
                    </div>

                </section>
            </div>
        </div>
    );
};

export default Nava;
