import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'lucide-react';



export default function Journal() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#DDD0C8] p-4">
      <motion.div
        className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Call for Papers</h1>
        <p className="text-lg mb-4">
          <strong>Legal Empowerment Bangladesh-LEB</strong> invites original, unpublished, and high-quality scholarly manuscripts for the forthcoming issue of the <strong>LEB JOURNAL OF LAW AND POLICY</strong>.
        </p>
        <p className="mb-4">Submissions are invited on the following themes:</p>
        <ol className="list-decimal list-inside mb-4 space-y-2">
          <li>Constitutional reformation in the context of Bangladesh</li>
          <li>Abuse of sovereignty in international law</li>
          <li>The death penalty in the modern world</li>
          <li>The Special Powers Act, 1974 and its necessity in the present era</li>
          <li>Rights of Indigenous communities and the duty of protection under international law</li>
          <li>State versus corporate liability for cross border economic injury</li>
          <li>Economic Transition, Migration, and Refugee Law Regional and Domestic Challenges for Bangladesh</li>
          <li>The dichotomy between international relations and state responsibilities: Geopolitical aspect of international obligations</li>
          <li>Environment Climate Change and Governance Global Frameworks Local Responses</li>
        </ol>
        <p className="mb-4">
          • Submissions addressing allied or interdisciplinary issues within the scope of public law, international law, and human rights law are also welcomed.
        </p>

        {!isExpanded && (
          <button
            onClick={toggleExpand}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300 block mx-auto"
          >
            Read More
          </button>
        )}

        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden"
          >
            <h2 className="text-xl font-bold mb-2">Submission Categories</h2>
            <p className="mb-4">
              The Journal accepts submissions exclusively in the form of research articles. A manuscript may have a maximum of two authors.
            </p>

            <h2 className="text-xl font-bold mb-2">Submission Guidelines</h2>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Word limit: 3500 to 5500 words including footnotes</li>
              <li>Abstract: 200 to 300 words with 3 to 5 keywords</li>
              <li>Eligibility: Open to third year law students, final year students, graduates, academicians, researchers, and legal professionals from any jurisdiction</li>
              <li>Citation style: Bluebook/OSCOLA</li>
              <li>Formatting: Manuscripts must be submitted in editable format with uniform font and spacing. (Times New Roman font, and 1 space is highly preferable)</li>
            </ul>

            <h2 className="text-xl font-bold mb-2">Review and Publication Policy</h2>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>All submissions shall undergo a double blind peer review process</li>
              <li>Manuscripts must be original and not under consideration for publication elsewhere</li>
              <li>Submissions will be subjected to plagiarism detection and excessive similarity may result in rejection</li>
              <li>The Editorial Board reserves the right to make editorial revisions for clarity, language, and formatting.</li>
            </ul>

            <h2 className="text-xl font-bold mb-2">Artificial Intelligence Policy</h2>
            <p className="mb-4">
              The Journal strictly prohibits the substantive use of Generative Artificial Intelligence tools in drafting, structuring, or developing legal arguments. Any submission found to be in violation of this policy may be rejected at any stage of the review or editorial process. The decision of the Editorial Board shall be final and binding.
            </p>

            <h2 className="text-xl font-bold mb-2">Copyright</h2>
            <p className="mb-4">
              Authors shall retain copyright of their work. Upon publication, authors grant the Journal a nonexclusive license to publish and archive the manuscript in print and  electronic databases.
            </p>

            <h2 className="text-xl font-bold mb-2">Submission Email:</h2>
            <p className="mb-4">
             <span className='font-semibold'>editorialboard.leb@gmail.com   </span><br />

              (Please submit manuscripts via email with a separate short author biography   )
            </p>

            <p className="mb-4">
               <a
                   href='https://drive.google.com/file/d/1WqSOtlAuxps3cqSoIF9jEkI01MdA47ph/view?usp=sharing'
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-[#555555] mt-4 underline block transition-colors duration-200"
                  >
                   🔗 For detailed submission guidelines, please visit   
                  </a>
            </p>

            <h2 className="text-xl font-bold mb-2">Deadline: 28 March 2026</h2>

            <button
              onClick={toggleExpand}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300 block mx-auto"
            >
              Read Less
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
