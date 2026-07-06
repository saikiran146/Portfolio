"use client";

import { motion } from "framer-motion";
import { FaUserGraduate, FaCloud, FaServer } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="bg-gray-50 py-20 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-3 text-center text-4xl font-bold">
            About Me
          </h2>

          <div className="mx-auto mb-12 h-1 w-24 rounded bg-blue-600"></div>

          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Left Side */}
            <div className="flex justify-center">
              <img
                src="/profile.jpg"
                alt="Narendra Sai"
                className="h-80 w-80 rounded-full border-4 border-blue-600 object-cover shadow-xl"
              />
            </div>

            {/* Right Side */}
            <div>
              <h3 className="mb-4 text-3xl font-bold text-blue-600">
                Hi, I'm Narendra Sai 👋
              </h3>

              <p className="mb-5 leading-8 text-gray-700 dark:text-gray-300">
                I'm passionate about Cloud Computing, DevOps, Site Reliability
                Engineering (SRE), and building scalable infrastructure.
                I enjoy solving technical problems, automating workflows, and
                continuously learning modern cloud technologies.
              </p>

              <p className="mb-8 leading-8 text-gray-700 dark:text-gray-300">
                I completed my MSc in Cloud Technologies and have professional
                experience as a System Administrator and Growth Sales Executive.
                My goal is to build reliable, secure, and efficient cloud
                solutions while expanding my expertise in DevOps and platform
                engineering.
              </p>

              <div className="grid gap-5 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-5 text-center shadow-lg dark:bg-gray-800">
                  <FaCloud className="mx-auto mb-3 text-4xl text-blue-600" />
                  <h4 className="font-semibold">Cloud</h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Azure • AWS
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 text-center shadow-lg dark:bg-gray-800">
                  <FaServer className="mx-auto mb-3 text-4xl text-green-600" />
                  <h4 className="font-semibold">DevOps</h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Docker • Kubernetes • Jenkins
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 text-center shadow-lg dark:bg-gray-800">
                  <FaUserGraduate className="mx-auto mb-3 text-4xl text-purple-600" />
                  <h4 className="font-semibold">Education</h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    MSc Cloud Technologies
                  </p>
                </div>
              </div>

              <button className="mt-10 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
                Download Resume
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
