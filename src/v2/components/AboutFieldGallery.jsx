import React from 'react';
import './AboutFieldGallery.css';

const images = import.meta.glob('../assets/about-gallery/*.webp', { eager: true, query: '?url', import: 'default' });
const photographs = [
  { file: 'operations-briefing.webp', width: 960, height: 540, title: 'Operations in practice', alt: 'A group wearing high-visibility vests in a workplace briefing room.', caption: 'A workplace briefing with colleagues in high-visibility clothing.' },
  { file: 'field-perspective.webp', width: 1100, height: 825, title: 'People and places', alt: 'Three people standing together in an open grassland at sunset.', caption: 'A moment of connection in an open landscape.' },
  { file: 'travel-perspective.webp', width: 960, height: 720, title: 'Beyond the workplace', alt: 'Two people standing together among palms and greenery.', caption: 'Travel and personal perspective beyond the working environment.' },
];

export default function AboutFieldGallery() {
  // Do not render incomplete galleries or broken asset references.
  if (!photographs.every(({ file }) => images['../assets/about-gallery/' + file])) return null;
  return (
    <section className="v2-section v2-field-gallery" aria-labelledby="about-field-gallery-title">
      <div className="v2-wrap">
        <p className="v2-kicker">The human perspective</p>
        <h2 id="about-field-gallery-title">Field Experience &amp; Perspective</h2>
        <p className="v2-lede">A few personal photographs from working life and experiences beyond it.</p>
        <div className="v2-field-grid">
          {photographs.map(({ file, width, height, title, alt, caption }) => (
            <figure key={file} className="v2-field-photo">
              <img src={images['../assets/about-gallery/' + file]} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
              <figcaption><strong>{title}</strong><span>{caption}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="v2-note v2-field-note">Personal photographs, shared for context rather than as evidence of specific business outcomes.</p>
      </div>
    </section>
  );
}
