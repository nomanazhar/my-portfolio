

"use client";
import React from 'react';
import Image from 'next/image';
import Header from '../../components/Header';

const resumeImages = [
  "/images/cv-images/1.png",
  "/images/cv-images/2.png",
  // Add more pages as needed
];

const Resume = () => {
  return (
    <>
      <Header />
      <main className="resume-page" style={{ minHeight: '100vh', padding: 0, margin: 0, background: '#fff' }}>
        {resumeImages.map((img, idx) => (
          <Image
            key={idx}
            src={img}
            alt={`Resume page ${idx + 1}`}
            width={900}
            height={1273}
            style={{ width: '100%', maxWidth: '900px', height: 'auto', display: 'block', margin: '2rem auto', boxShadow: '0 2px 16px #0002' }}
          />
        ))}
      </main>
    </>
  );
};

export default Resume;
