// app/components/About.tsx
'use client'; 

import React from 'react';
import Image from 'next/image';
import { motion, Transition } from 'framer-motion';

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Jeda sedikit diperpanjang
    },
  },
};

// --- PERUBAHAN DI SINI ---
const springTransition: Transition = {
  type: 'spring',
  stiffness: 80, // Dulu 120, diturunkan agar tidak terlalu kaku
  damping: 15,   // Dulu 10, dinaikkan agar lebih teredam
};
// -------------------------

const photoVariant = {
  hidden: { opacity: 0, scale: 0.8, x: -100 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: springTransition,
  },
};

// --- PERUBAHAN DI SINI ---
const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0, // Dulu 0.6, sekarang menjadi 1 detik
    },
  },
};
// -------------------------


const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        
        <motion.div 
          className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700 p-8 md:p-12"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.4 }}
        >
          <div className="grid grid-cols-1 items-center">
            
            <motion.div 
              className="relative w-48 h-48 md:w-60 md:h-60 mx-auto"
              variants={photoVariant}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full blur opacity-75"></div>
              <Image
                src="/profile.jpg"
                alt="Foto Dena Surya Gumilah"
                width={240}
                height={240}
                className="relative rounded-full object-cover object-top w-full h-full border-4 border-slate-800"
              />
            </motion.div>

            <motion.div 
              className="w-full text-center mt-12"
              variants={textVariant}
            >
              <h2 className="text-4xl font-bold text-brand-light mb-4 font-heading">
                Tentang Saya
              </h2>
              <p className="text-brand-muted leading-relaxed mb-4 text-justify">
                Saya adalah IT Solution Analyst dengan latar belakang Sarjana Informatika, berfokus pada implementasi solusi sistem dan automasi untuk meningkatkan efisiensi operasional. Saya terbiasa bekerja end-to-end mulai dari analisis kebutuhan pengguna, perancangan solusi, implementasi sistem, hingga pendampingan adopsi dan evaluasi dampak.
            </p>
            <p className="text-brand-muted leading-relaxed mb-4 text-justify">
            Melalui pengalaman mengembangkan dan mengimplementasikan solusi seperti Cipta Ajar AI dan VOCALITY sebagai inisiatif mandiri, saya berperan memastikan solusi yang dibangun mudah digunakan, relevan dengan kebutuhan pengguna, dan benar-benar dipakai di lapangan.
          </p>
            <p className="text-brand-muted leading-relaxed mb-4 text-justify">
           Saat ini, saya ingin berkontribusi di lingkungan industri teknologi dengan peran IT Solution Analyst | System Implementation, membantu organisasi menerapkan solusi sistem yang efektif, mengurangi inefisiensi proses, dan mendorong transformasi digital yang berdampak nyata.
          </p>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;