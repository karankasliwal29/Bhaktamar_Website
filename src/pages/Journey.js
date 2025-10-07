// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const API_KEY = "YOUR_GOOGLE_API_KEY"; // 🔑 Replace with your key
// // 🔹 Replace these folder IDs with your own year folders
// const yearFolders = [
//   { year: "2024", id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" },
//   { year: "2023", id: "1T2shD2wv79Z-ExampleID-1234abcd" },
// ];

// export default function Journey() {
//   const [journeyData, setJourneyData] = useState([]);
//   const [selectedMedia, setSelectedMedia] = useState(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [currentFiles, setCurrentFiles] = useState([]);

//   // ✅ Fetch all year folders
//   useEffect(() => {
//     const fetchData = async () => {
//       const allYears = [];
//       for (const folder of yearFolders) {
//         const res = await fetch(
//           `https://www.googleapis.com/drive/v3/files?q='${folder.id}'+in+parents&fields=files(id,name,mimeType)&key=${API_KEY}`
//         );
//         const data = await res.json();
//         const files = data.files.map((f) => ({
//           name: f.name,
//           type: f.mimeType.includes("video") ? "video" : "image",
//           url: `https://drive.google.com/uc?id=${f.id}`,
//         }));
//         allYears.push({ year: folder.year, files });
//       }
//       setJourneyData(allYears);
//     };
//     fetchData();
//   }, []);

//   // ✅ Lightbox controls
//   const openMedia = (file, files, index) => {
//     setSelectedMedia(file);
//     setCurrentFiles(files);
//     setCurrentIndex(index);
//   };
//   const closeMedia = () => setSelectedMedia(null);
//   const nextMedia = () =>
//     setSelectedMedia(currentFiles[(currentIndex + 1) % currentFiles.length]) ||
//     setCurrentIndex((i) => (i + 1) % currentFiles.length);
//   const prevMedia = () =>
//     setSelectedMedia(
//       currentFiles[(currentIndex - 1 + currentFiles.length) % currentFiles.length]
//     ) || setCurrentIndex((i) => (i - 1 + currentFiles.length) % currentFiles.length);

//   return (
//     <div className="container mt-5 mb-5">
//       {/* Hero */}
//       <motion.section
//         className="text-center text-white"
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         style={{
//           background: "linear-gradient(to right, #0099f7, #f11712)",
//           padding: "60px 20px",
//           borderRadius: "20px",
//           boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
//         }}
//       >
//         <motion.h1
//           className="display-4"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, delay: 0.3 }}
//           style={{ fontWeight: "800", fontSize: "3rem", textShadow: "0 0 10px rgba(0,0,0,0.4)" }}
//         >
//           Journey – Year Wise Gallery
//         </motion.h1>
//         <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
//           Explore Chaturmas Journey of Acharya Dr. Pranamsagarji Maharaj
//         </p>
//       </motion.section>

//       {/* Year-wise galleries */}
//       <div className="mt-5">
//         {journeyData.map((year) => (
//           <motion.div
//             key={year.year}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="mb-5"
//           >
//             <h2
//               style={{
//                 textAlign: "center",
//                 color: "#333",
//                 fontWeight: 700,
//                 marginBottom: "25px",
//               }}
//             >
//               {year.year}
//             </h2>

//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
//                 gap: "25px",
//               }}
//             >
//               {year.files.map((file, i) => (
//                 <motion.div
//                   key={file.id}
//                   whileHover={{
//                     scale: 1.05,
//                     boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
//                   }}
//                   style={{
//                     backgroundColor: "#fff",
//                     borderRadius: "15px",
//                     overflow: "hidden",
//                     cursor: "pointer",
//                     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//                   }}
//                   onClick={() => openMedia(file, year.files, i)}
//                 >
//                   {file.type === "video" ? (
//                     <video
//                       src={file.url}
//                       muted
//                       style={{ width: "100%", height: "240px", objectFit: "cover" }}
//                     />
//                   ) : (
//                     <img
//                       src={file.url}
//                       alt={file.name}
//                       style={{ width: "100%", height: "240px", objectFit: "cover" }}
//                     />
//                   )}
//                   <div
//                     style={{
//                       padding: "10px",
//                       textAlign: "center",
//                       fontWeight: "600",
//                       color: "#444",
//                       fontSize: "1rem",
//                     }}
//                   >
//                     {file.name.replace(/\.[^/.]+$/, "")}
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Lightbox */}
//       <AnimatePresence>
//         {selectedMedia && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             style={{
//               position: "fixed",
//               inset: 0,
//               background: "rgba(0,0,0,0.9)",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               zIndex: 9999,
//             }}
//           >
//             {/* Close */}
//             <button
//               onClick={closeMedia}
//               style={{
//                 position: "absolute",
//                 top: "25px",
//                 right: "35px",
//                 background: "transparent",
//                 border: "none",
//                 color: "#fff",
//                 fontSize: "2.5rem",
//                 cursor: "pointer",
//               }}
//             >
//               &times;
//             </button>
//             {/* Prev / Next */}
//             <button
//               onClick={prevMedia}
//               style={{
//                 position: "absolute",
//                 left: "40px",
//                 color: "#fff",
//                 fontSize: "2rem",
//                 background: "transparent",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               ❮
//             </button>
//             <button
//               onClick={nextMedia}
//               style={{
//                 position: "absolute",
//                 right: "40px",
//                 color: "#fff",
//                 fontSize: "2rem",
//                 background: "transparent",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               ❯
//             </button>

//             {selectedMedia.type === "video" ? (
//               <motion.video
//                 key={selectedMedia.url}
//                 src={selectedMedia.url}
//                 controls
//                 autoPlay
//                 style={{
//                   maxWidth: "90%",
//                   maxHeight: "85%",
//                   borderRadius: "10px",
//                 }}
//               />
//             ) : (
//               <motion.img
//                 key={selectedMedia.url}
//                 src={selectedMedia.url}
//                 alt={selectedMedia.name}
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ duration: 0.4 }}
//                 style={{
//                   maxWidth: "90%",
//                   maxHeight: "85%",
//                   borderRadius: "10px",
//                   objectFit: "contain",
//                 }}
//               />
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }






// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const API_KEY = "YOUR_GOOGLE_API_KEY"; // 🔑 Replace with your key

// // 🔹 Replace these folder IDs with your Google Drive folder IDs for each year
// const yearFolders = [
//   { year: "2024", id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" },
//   { year: "2023", id: "1T2shD2wv79Z-ExampleID-1234abcd" },
//   { year: "2022", id: "1nSomeOtherExampleFolderId5678" },
// ];

// export default function Journey() {
//   const [journeyData, setJourneyData] = useState([]);
//   const [expandedYear, setExpandedYear] = useState(null);
//   const [selectedMedia, setSelectedMedia] = useState(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [currentFiles, setCurrentFiles] = useState([]);

//   // ✅ Fetch files for all year folders
//   useEffect(() => {
//     const fetchData = async () => {
//       const allYears = [];
//       for (const folder of yearFolders) {
//         const res = await fetch(
//           `https://www.googleapis.com/drive/v3/files?q='${folder.id}'+in+parents&fields=files(id,name,mimeType)&key=${API_KEY}`
//         );
//         const data = await res.json();
//         const files = data.files.map((f) => ({
//           name: f.name,
//           type: f.mimeType.includes("video") ? "video" : "image",
//           url: `https://drive.google.com/uc?id=${f.id}`,
//         }));
//         allYears.push({ year: folder.year, files });
//       }
//       setJourneyData(allYears);
//     };
//     fetchData();
//   }, []);

//   // ✅ Lightbox controls
//   const openMedia = (file, files, index) => {
//     setSelectedMedia(file);
//     setCurrentFiles(files);
//     setCurrentIndex(index);
//   };
//   const closeMedia = () => setSelectedMedia(null);
//   const nextMedia = () =>
//     setSelectedMedia(currentFiles[(currentIndex + 1) % currentFiles.length]) ||
//     setCurrentIndex((i) => (i + 1) % currentFiles.length);
//   const prevMedia = () =>
//     setSelectedMedia(
//       currentFiles[(currentIndex - 1 + currentFiles.length) % currentFiles.length]
//     ) || setCurrentIndex((i) => (i - 1 + currentFiles.length) % currentFiles.length);

//   return (
//     <div className="container mt-5 mb-5">
//       {/* 🎉 Hero Section */}
//       <motion.section
//         className="text-center text-white"
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         style={{
//           background: "linear-gradient(135deg, #8e2de2, #4a00e0)",
//           padding: "60px 20px",
//           borderRadius: "20px",
//           boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
//         }}
//       >
//         <motion.h1
//           className="display-4"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, delay: 0.3 }}
//           style={{
//             fontWeight: "800",
//             fontSize: "3rem",
//             textShadow: "0 0 10px rgba(0,0,0,0.4)",
//           }}
//         >
//           Journey – Year Wise Gallery
//         </motion.h1>
//         <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
//           Explore the Chaturmas Journey of Acharya Dr. Pranamsagarji Maharaj
//         </p>
//       </motion.section>

//       {/* 📅 Year-wise Accordion */}
//       <div className="mt-5">
//         {journeyData.map((yearData, index) => (
//           <motion.div
//             key={yearData.year}
//             className="mb-4"
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7, delay: index * 0.1 }}
//           >
//             {/* Header Card */}
//             <motion.div
//               whileHover={{
//                 scale: 1.02,
//                 boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
//               }}
//               onClick={() =>
//                 setExpandedYear(expandedYear === yearData.year ? null : yearData.year)
//               }
//               style={{
//                 background:
//                   expandedYear === yearData.year
//                     ? "linear-gradient(135deg, #4a00e0, #8e2de2)"
//                     : "linear-gradient(135deg, #ff9966, #ff5e62)",
//                 color: "white",
//                 borderRadius: "12px",
//                 padding: "20px",
//                 cursor: "pointer",
//                 fontWeight: "700",
//                 textAlign: "center",
//                 fontSize: "1.5rem",
//                 boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
//               }}
//             >
//               {yearData.year}{" "}
//               <span style={{ fontSize: "1.2rem" }}>
//                 {expandedYear === yearData.year ? "▲" : "▼"}
//               </span>
//             </motion.div>

//             {/* Collapsible Gallery */}
//             <AnimatePresence>
//               {expandedYear === yearData.year && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   exit={{ opacity: 0, height: 0 }}
//                   transition={{ duration: 0.6 }}
//                   style={{
//                     overflow: "hidden",
//                     background: "#f9f9f9",
//                     borderRadius: "0 0 12px 12px",
//                     padding: "25px",
//                     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//                     marginTop: "-5px",
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "grid",
//                       gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
//                       gap: "20px",
//                     }}
//                   >
//                     {yearData.files.map((file, i) => (
//                       <motion.div
//                         key={i}
//                         whileHover={{
//                           scale: 1.05,
//                           boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//                         }}
//                         style={{
//                           backgroundColor: "#fff",
//                           borderRadius: "12px",
//                           overflow: "hidden",
//                           cursor: "pointer",
//                           transition: "all 0.3s ease",
//                           boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//                         }}
//                         onClick={() => openMedia(file, yearData.files, i)}
//                       >
//                         {file.type === "video" ? (
//                           <video
//                             src={file.url}
//                             muted
//                             style={{
//                               width: "100%",
//                               height: "240px",
//                               objectFit: "cover",
//                             }}
//                           />
//                         ) : (
//                           <img
//                             src={file.url}
//                             alt={file.name}
//                             style={{
//                               width: "100%",
//                               height: "240px",
//                               objectFit: "cover",
//                             }}
//                           />
//                         )}
//                         <div
//                           style={{
//                             padding: "10px",
//                             textAlign: "center",
//                             fontWeight: "600",
//                             color: "#444",
//                             fontSize: "1rem",
//                           }}
//                         >
//                           {file.name.replace(/\.[^/.]+$/, "")}
//                         </div>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         ))}
//       </div>

//       {/* 🌌 Lightbox Viewer */}
//       <AnimatePresence>
//         {selectedMedia && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             style={{
//               position: "fixed",
//               inset: 0,
//               background: "rgba(0,0,0,0.9)",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               zIndex: 9999,
//             }}
//           >
//             {/* Close */}
//             <button
//               onClick={closeMedia}
//               style={{
//                 position: "absolute",
//                 top: "25px",
//                 right: "35px",
//                 background: "transparent",
//                 border: "none",
//                 color: "#fff",
//                 fontSize: "2.5rem",
//                 cursor: "pointer",
//               }}
//             >
//               &times;
//             </button>

//             {/* Prev / Next */}
//             <button
//               onClick={prevMedia}
//               style={{
//                 position: "absolute",
//                 left: "40px",
//                 color: "#fff",
//                 fontSize: "2rem",
//                 background: "transparent",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               ❮
//             </button>
//             <button
//               onClick={nextMedia}
//               style={{
//                 position: "absolute",
//                 right: "40px",
//                 color: "#fff",
//                 fontSize: "2rem",
//                 background: "transparent",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               ❯
//             </button>

//             {/* Display */}
//             {selectedMedia.type === "video" ? (
//               <motion.video
//                 key={selectedMedia.url}
//                 src={selectedMedia.url}
//                 controls
//                 autoPlay
//                 style={{
//                   maxWidth: "90%",
//                   maxHeight: "85%",
//                   borderRadius: "10px",
//                 }}
//               />
//             ) : (
//               <motion.img
//                 key={selectedMedia.url}
//                 src={selectedMedia.url}
//                 alt={selectedMedia.name}
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ duration: 0.4 }}
//                 style={{
//                   maxWidth: "90%",
//                   maxHeight: "85%",
//                   borderRadius: "10px",
//                   objectFit: "contain",
//                 }}
//               />
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 🗝️ Replace with your Google Drive API key
const API_KEY = "YOUR_GOOGLE_API_KEY";

// 🔹 Replace with your actual folder IDs
const yearFolders = [
  { year: "2024", id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" },
  { year: "2023", id: "1T2shD2wv79Z-ExampleID-1234abcd" },
  { year: "2022", id: "1nSomeOtherExampleFolderId5678" },
];

// 🎨 Unique gradient theme for each year
const yearThemes = [
  "linear-gradient(135deg, #ff512f, #dd2476)",
  "linear-gradient(135deg, #36d1dc, #5b86e5)",
  "linear-gradient(135deg, #ff9a9e, #fad0c4)",
  "linear-gradient(135deg, #8e2de2, #4a00e0)",
];

export default function Journey() {
  const [journeyData, setJourneyData] = useState([]);
  const [expandedYear, setExpandedYear] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentFiles, setCurrentFiles] = useState([]);

  // ✅ Fetch Drive data for each year folder
  useEffect(() => {
    const fetchData = async () => {
      const allYears = [];
      for (const folder of yearFolders) {
        const res = await fetch(
          `https://www.googleapis.com/drive/v3/files?q='${folder.id}'+in+parents&fields=files(id,name,mimeType)&key=${API_KEY}`
        );
        const data = await res.json();
        const files = data.files.map((f) => ({
          name: f.name,
          type: f.mimeType.includes("video") ? "video" : "image",
          url: `https://drive.google.com/uc?id=${f.id}`,
        }));
        allYears.push({ year: folder.year, files });
      }
      setJourneyData(allYears);
    };
    fetchData();
  }, []);

  // ✅ Lightbox Controls
  const openMedia = (file, files, index) => {
    setSelectedMedia(file);
    setCurrentFiles(files);
    setCurrentIndex(index);
  };
  const closeMedia = () => setSelectedMedia(null);
  const nextMedia = () =>
    setSelectedMedia(currentFiles[(currentIndex + 1) % currentFiles.length]) ||
    setCurrentIndex((i) => (i + 1) % currentFiles.length);
  const prevMedia = () =>
    setSelectedMedia(
      currentFiles[(currentIndex - 1 + currentFiles.length) % currentFiles.length]
    ) || setCurrentIndex((i) => (i - 1 + currentFiles.length) % currentFiles.length);

  return (
    <div className="container mt-5 mb-5">
      {/* 🌟 Hero Section */}
      <motion.section
        className="text-center text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          background: "linear-gradient(135deg, #fc466b, #3f5efb)",
          padding: "70px 20px",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Floating glow orb animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)",
            top: "-80px",
            left: "-60px",
            filter: "blur(60px)",
          }}
        />

        <motion.h1
          className="display-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            fontWeight: "800",
            fontSize: "3rem",
            textShadow: "0 0 20px rgba(0,0,0,0.4)",
          }}
        >
          Journey of Chaturmas
        </motion.h1>
        <motion.p
          className="lead"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ fontSize: "1.25rem", opacity: 0.9 }}
        >
          Experience the sacred journeys of <b>Acharya Dr. Pranamsagarji Maharaj</b> — year by year.
        </motion.p>
      </motion.section>

      {/* 📅 Year Accordion */}
      <div className="mt-5">
        {journeyData.map((yearData, index) => (
          <motion.div
            key={yearData.year}
            className="mb-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
          >
            {/* Year Header */}
            <motion.div
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
              }}
              onClick={() =>
                setExpandedYear(expandedYear === yearData.year ? null : yearData.year)
              }
              style={{
                background: yearThemes[index % yearThemes.length],
                color: "white",
                borderRadius: "15px",
                padding: "25px",
                cursor: "pointer",
                textAlign: "center",
                fontWeight: "700",
                fontSize: "1.7rem",
                boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
                transition: "all 0.4s ease",
              }}
            >
              {yearData.year}{" "}
              <motion.span
                initial={{ rotate: 0 }}
                animate={{ rotate: expandedYear === yearData.year ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ display: "inline-block", marginLeft: "10px" }}
              >
                ⯆
              </motion.span>
            </motion.div>

            {/* Expandable Gallery */}
            <AnimatePresence>
              {expandedYear === yearData.year && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{
                    overflow: "hidden",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(245,245,245,0.9))",
                    borderRadius: "0 0 15px 15px",
                    padding: "25px",
                    marginTop: "-5px",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                      gap: "25px",
                    }}
                  >
                    {yearData.files.map((file, i) => (
                      <motion.div
                        key={i}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                        }}
                        style={{
                          backgroundColor: "#fff",
                          borderRadius: "15px",
                          overflow: "hidden",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                          position: "relative",
                        }}
                        onClick={() => openMedia(file, yearData.files, i)}
                      >
                        {file.type === "video" ? (
                          <video
                            src={file.url}
                            muted
                            style={{
                              width: "100%",
                              height: "240px",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <motion.img
                            src={file.url}
                            alt={file.name}
                            whileHover={{ scale: 1.07 }}
                            transition={{ duration: 0.3 }}
                            style={{
                              width: "100%",
                              height: "240px",
                              objectFit: "cover",
                            }}
                          />
                        )}
                        <div
                          style={{
                            padding: "10px",
                            textAlign: "center",
                            fontWeight: "600",
                            color: "#444",
                            fontSize: "1rem",
                          }}
                        >
                          {file.name.replace(/\.[^/.]+$/, "")}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* 🌌 Lightbox Viewer */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(0,0,0,0.95), rgba(20,0,40,0.9))",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Close */}
            <motion.button
              onClick={closeMedia}
              whileHover={{ scale: 1.2 }}
              style={{
                position: "absolute",
                top: "25px",
                right: "35px",
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "2.5rem",
                cursor: "pointer",
              }}
            >
              &times;
            </motion.button>

            {/* Prev / Next */}
            <motion.button
              onClick={prevMedia}
              whileHover={{ scale: 1.2 }}
              style={{
                position: "absolute",
                left: "40px",
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "2rem",
                cursor: "pointer",
              }}
            >
              ❮
            </motion.button>
            <motion.button
              onClick={nextMedia}
              whileHover={{ scale: 1.2 }}
              style={{
                position: "absolute",
                right: "40px",
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "2rem",
                cursor: "pointer",
              }}
            >
              ❯
            </motion.button>

            {/* Media Display */}
            {selectedMedia.type === "video" ? (
              <motion.video
                key={selectedMedia.url}
                src={selectedMedia.url}
                controls
                autoPlay
                style={{
                  maxWidth: "90%",
                  maxHeight: "85%",
                  borderRadius: "10px",
                  boxShadow: "0 0 40px rgba(255,255,255,0.2)",
                }}
              />
            ) : (
              <motion.img
                key={selectedMedia.url}
                src={selectedMedia.url}
                alt={selectedMedia.name}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  maxWidth: "90%",
                  maxHeight: "85%",
                  borderRadius: "12px",
                  boxShadow: "0 0 40px rgba(255,255,255,0.3)",
                  objectFit: "contain",
                }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
