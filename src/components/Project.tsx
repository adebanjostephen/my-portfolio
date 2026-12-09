"use client";

import React, { useRef } from "react";
import { projects } from "../../_data/data";
import Image from "next/image";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const Project = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div id="projects" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-10 py-2 px-1 grid font-bold md:text-3xl text-3xl"
      >
        <div className="text-center prose">
          <h1 className="text-[40px] max-md:text-[30px] mt-1 font-semibold text-black/90 leading-snug">Shipped Projects.</h1>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 px-3 sm:px-4 md:px-6">
          {projects.slice(0, 5).map((data, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="border rounded-2xl"
            >
              <div className="p-5 space-y-2">
                <div className="bg-gray-50/85 border rounded-md overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Image
                      src={`/img/${data.img}`}
                      alt={data.name}
                      width={900}
                      height={900}
                      sizes="(max-width: 640px) 100vw, 380px"
                      className="rounded-sm w-full h-auto shadow-md"
                    />
                  </motion.div>
                </div>

                <h2 className="text-2xl mt-6 tracking-[0.10px] font-semibold text-black/90 leading-snug">
                  {data.name}
                </h2>

                <p className="text-[15px] text-gray-500 prose font-light line-clamp-2 mt-4">
                  {data.desc}
                </p>
                <Link href={`/project/${data.slug}`}>
                  <motion.div
                    whileHover={{ width: "60%" }}
                    initial={{ width: "fit-content" }}
                    transition={{ duration: 0.3 }}
                  >
                    <Button className="!cursor-pointer !bg-gray-100 hover:!bg-gray-200 !px-6 !py-6 text-[15px] font-medium mt-5 rounded-xl w-full">
                      <motion.div
                        whileHover={{ gap: "20px" }}
                        className="flex items-center gap-2"
                      >
                        <span>View Project</span>

                        <motion.span whileHover={{ scale: 1.1 }}>
                          <ChevronRight className="size-5" />
                        </motion.span>
                      </motion.div>
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center mt-12 gap-10 px-3 sm:px-4 md:px-6">
          <Link href="/projects">
            <motion.div
              whileHover={{ width: "100%" }}
              initial={{ width: "fit-content" }}
              transition={{ duration: 0.3 }}
            >
              <Button className="!cursor-pointer !bg-[#000000] hover:!bg-[#000000]/90 !px-6 !py-6 text-[15px] font-medium rounded-xl w-full text-white">
                <motion.div
                  whileHover={{ gap: "20px" }}
                  className="flex items-center gap-2"
                >
                  <span>View All</span>

                  <motion.span whileHover={{ scale: 1.1 }}>
                    <ChevronRight className="size-5" />
                  </motion.span>
                </motion.div>
              </Button>
            </motion.div>
          </Link>


        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto pt-28 pb-20 px-4 sm:px-6 lg:px-4">
        <div className="text-sm text-gray-500">Certificates</div>
        <div className="mt-1 text-lg font-semibold text-black/90 leading-snug">
          Certificates
        </div>
        <div className="text-sm text-gray-500 py-5">
          Earned two Coursera certifications in Supervised and Advanced Machine Learning,
          building and evaluating models in Python with scikit-learn and XGBoost (linear regression, decision trees, neural networks)
          on a heart disease and poland house pricing datasets, applying feature engineering and hyperparameter tuning, and scoring 100% on all graded assignments.
        </div>

        <div className="w-full md:w-full lg:w-[1100px] relative right-0 md:right-0 lg:right-50 grid md:grid lg:flex max-lg:items-center gap-10 rounded-2xl py-4">
          <div className="">
            <Image
              src="/img/deeplearning_certificate.jpg"
              width={2160}
              height={1628}
              sizes="(max-width: 1200px) 100vw, 1100px"
              alt="DeepLearning.AI Supervised Machine Learning Certificate"
              className="w-full h-auto border bg-gray-50/85 p-3 sm:p-5 rounded-md shadow-md"
            />
          </div>
          <div>
            <Image
              src="/img/deeplearning_certificate.jpg"
              width={2160}
              height={1628}
              sizes="(max-width: 1200px) 100vw, 1100px"
              alt="DeepLearning.AI Supervised Machine Learning Certificate"
              className="w-full h-auto border bg-gray-50/85 p-3 sm:p-5 rounded-md shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
