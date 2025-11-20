import React from "react";
import { motion } from "framer-motion";

function EmployeeInformation() {
  const links = [
   
  ];

  return (
    <div className="page-container">
      <motion.section
        className="policy-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="policy-hero-content">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Employee Information
          </motion.h1>
          {/* Decorative graphic behind the intro text - replace src as needed */}
          <img
            className="policy-hero-graphic"
            src="https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=60"
            alt="Documents and information resources"
            aria-hidden="true"
          />

          <motion.p
            className="policy-intro"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Important policies and employee documents
          </motion.p>
        </div>
      </motion.section>

      <section className="policy-content">
        <div className="policy-block">
          <h2>Employee Information links</h2>
          <ul className="employee-links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.title}
                </a>
              </li>
            ))}
          </ul>
          
          <ul>
            <li>
              <a href="https://www.legislation.gov.uk/ukpga/2015/30/section/54" target="_blank" rel="noopener noreferrer">
                Modern Slavery Act 2015 (legislation.gov.uk)
              </a>
            </li>
            <li>
              <span className="nolink" aria-disabled="true">Protecting children from trafficking and modern slavery | NSPCC Learning</span>
            </li>
            <li>
              <span className="nolink" aria-disabled="true">Child Labour Prevention & Remediation – The Centre for Child Rights and Business</span>
            </li>
          </ul>
          <p className="links-note">
            
          </p>
        </div>
        <div className="policy-block reporting-card">
          <h2>Reporting & Emergency</h2>
          <ul>
            <li>Reporting suspected modern slavery or forced child labour as a member of the public</li>
            <li>If an emergency situation, call the police (<strong>999</strong>)</li>
            <li>
              Online: <a href="https://www.modernslaveryhelpline.org/report" target="_blank" rel="noopener noreferrer">File a report</a> (modernslaveryhelpline.org) — Helpline: <strong>0800 0121 700</strong>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default EmployeeInformation;
