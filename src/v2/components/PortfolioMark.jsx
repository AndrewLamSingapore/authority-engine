import React from 'react';

const marks = {
  orqevia: 'orqevia',
  velyqua: 'velyqua',
  'velyqua-website': 'velyqua',
  'authority-engine': 'andrew-lam',
  AndrewLamSingapore: 'andrew-lam',
  portal: 'the-portal',
  'the-portal': 'the-portal',
  'living-worlds': 'living-worlds',
  'sky-tablet': 'sky-tablet',
  'maxwell-operations-toolkit': 'maxwell',
  'lam-flask-portfolio': 'lam-flask-portfolio',
};

export default function PortfolioMark({ slug }) {
  const mark = marks[slug];
  if (!mark) return null;
  return <img className="v2-portfolio-mark" src={`/brands/identity-candidates/${mark}.svg`} alt="" width="48" height="48" decoding="async" />;
}
