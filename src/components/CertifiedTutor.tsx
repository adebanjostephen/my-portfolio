"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaYoutube, FaXTwitter, FaInstagram } from "react-icons/fa6";


const CertifiedTutor = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      aria-labelledby="certified-tutor-heading"
      className="pt-6 pb-2 px-1"
    >
      <div ref={ref} className="pb-20 px-4 sm:px-6 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-sm text-gray-500">Mentorship</div>
          <div className="mt-1 text-lg font-semibold text-black/90 leading-snug">
            Certified Tutor
          </div>

          <div className="relative group mt-6 rounded-2xl p-5 sm:p-6">

            <p className="mt-2 text-gray-600 text-sm">
              Mentor beginners and career changers in machine learning, 
              from fundamentals to advanced neural networks. 
              Taught 3 students one-on-one. 
              Deliver Python and machine learning workshops for schools.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <video
                controls
                preload="metadata"
                className="h-auto w-full rounded-md bg-gray-100 shadow-sm"
              >
                <source
                  src="/video/certified_tutor_video1.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        </motion.div>
      </div>
    </section>


  );
};

export default CertifiedTutor;
