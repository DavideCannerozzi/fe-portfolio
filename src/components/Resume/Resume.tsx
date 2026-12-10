import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.js?url";
import Buttons from "../Buttons/Buttons";

export default function Resume() {
  const openResume = () => {
    if (window.gtag) {
      window.gtag("event", "open_resume");
    }
  };
  return (
    <section id="resume">
      <h2>
        <span role="img" aria-label="resume" className="text-3xl">
          📄
        </span>
        Resume
      </h2>
      <div className="w-full max-w-[800px] h-[600px] border border-gray-300 shadow-xl">
        <Worker workerUrl={pdfWorkerUrl}>
          <Viewer fileUrl="/DavideCannerozziFE_eng.pdf" />
        </Worker>
      </div>

      <div className="flex justify-center mt-12">
        <Buttons
          text="Download my Resume"
          href="/DavideCannerozziFE_eng.pdf"
          onClick={openResume}
        />
      </div>
    </section>
  );
}
