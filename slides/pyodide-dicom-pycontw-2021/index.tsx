// Migrated from slides.com (PyConTW 2021 - Use Pyodide to run Python in browsers - rendering medical DICOM files), generated from its offline export.
// Each block keeps the original position and computed styles; edit freely, nothing regenerates it.
// Original canvas 960x700, scaled by 1.54 into 1920x1080 and centred.
import type { CSSProperties, ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import font_montserrat_regular from '@assets/fonts/slidescom/montserrat-regular.woff';
import font_montserrat_bold from '@assets/fonts/slidescom/montserrat-bold.woff';
import font_opensans_regular from '@assets/fonts/slidescom/opensans-regular.woff';
import font_opensans_bold from '@assets/fonts/slidescom/opensans-bold.woff';
import font_opensans_italic from '@assets/fonts/slidescom/opensans-italic.woff';
import font_opensans_bolditalic from '@assets/fonts/slidescom/opensans-bolditalic.woff';
import img_c45b740805 from './assets/c45b740805bc876679c033f631a2bd1c.png';
import img_bc914cc212 from './assets/bc914cc212468497f70b8b9f726ed54f.png';
import img_67d7a8f2a9 from './assets/67d7a8f2a945122bc0c42b76bc97887a.png';
import img_f23ec38c8d from './assets/f23ec38c8d5a67f887cf22d6a24444b2.png';
import img_a7a7e06255 from './assets/a7a7e0625532cb6296d53b1ea71ef521.png';
import img_504d43092f from './assets/504d43092f5d0e071738cde780edd9ae.png';

const FONT_STYLE_ID = 'osd-fonts-pyodide-dicom-pycontw-2021';
const FONT_CSS = [
  `@font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 400; src: url(${font_montserrat_regular}) format('woff'); }`,
  `@font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 700; src: url(${font_montserrat_bold}) format('woff'); }`,
  `@font-face { font-family: 'Open Sans'; font-style: normal; font-weight: 400; src: url(${font_opensans_regular}) format('woff'); }`,
  `@font-face { font-family: 'Open Sans'; font-style: normal; font-weight: 700; src: url(${font_opensans_bold}) format('woff'); }`,
  `@font-face { font-family: 'Open Sans'; font-style: italic; font-weight: 400; src: url(${font_opensans_italic}) format('woff'); }`,
  `@font-face { font-family: 'Open Sans'; font-style: italic; font-weight: 700; src: url(${font_opensans_bolditalic}) format('woff'); }`,
].join('\n');
if (typeof document !== 'undefined') {
  let style = document.getElementById(FONT_STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = FONT_STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== FONT_CSS) style.textContent = FONT_CSS;
}

// The slides.com theme background.
const BG: CSSProperties = { backgroundColor: "rgb(49, 53, 56)", backgroundImage: "radial-gradient(circle, rgb(85, 90, 95) 0%, rgb(28, 30, 32) 100%)" };

const Stage = ({ bg, children }: { bg: CSSProperties; children: ReactNode }) => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', ...bg }}>{children}</div>
);

// One slides.com block, absolutely positioned on the 1920x1080 canvas.
const B = ({ x, y, w, h, z, t, children }: { x: number; y: number; w?: number; h?: number; z?: number; t?: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, transform: t }}>{children}</div>
);

// page 1
const P01: Page = () => (
  <Stage bg={BG}>
    <B x={278.83} y={89.49} w={1362.35} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span>
            Use Pyodide to run Python in browsers - rendering medical DICOM files
          </span>
        </h2>
      </div>
    </B>
    <B x={308.79} y={720.51} w={1302.42} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          2021.10.02@
          <a href="https://tw.pycon.org/2021/en-us/conference/talk/214" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            PyconTW
          </a>
          {", "}
          <a href="https://www.youtube.com/watch?v=Wk6sePJb26o" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            video
          </a>
        </p>
        <p>
          Grimmer
        </p>
      </div>
    </B>
    <B x={266.87} y={478.29} w={1386.26} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
          Outline
        </h3>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Introduction to Pyodide
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Introduction to "}
            <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              embedded-pydicom-react-viewer
            </a>
          </li>
        </ul>
      </div>
    </B>
    <B x={266.87} y={881.74} w={1421.75} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"new ver. slide in PyConAPAC: "}
            <a href="https://slides.grimmer.io/s/pyodide-dicom-pyconapac-2021" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              https://slides.grimmer.io/s/pyodide-dicom-pyconapac-2021
            </a>
            {" "}
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 2
const P02: Page = () => (
  <Stage bg={BG}>
    <B x={271.89} y={77.91} w={1376.23} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          <span>
            {" "}
          </span>
          {"Aim - "}
          <span>
            {"Migrate "}
          </span>
          <span>
            {"parsing data part of "}
          </span>
          <span>
            {"my previous "}
          </span>
          <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            JavaScript DICOM Viewer
          </a>
          {" (Web/Chrome extension)"}
          <span>
            {" to "}
            <a href="https://github.com/pyodide/pyodide" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Pyodide
            </a>
            {" "}
            <span>
              {" "}
            </span>
          </span>
        </h3>
      </div>
    </B>
    <B x={342.86} y={498.34} w={1234.29} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Motivation: the used third-party JavaScript DICOM parser library but it seems not maintained. The other JavaScript DICOM parser library might be too heavy to use.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Why Pyodide?
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 3
const P03: Page = () => (
  <Stage bg={BG}>
    <B x={238.72} y={0} w={1442.57} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          Comparison of visualization + parsing solutions
        </h3>
      </div>
    </B>
    <B x={219.43} y={77.14} w={1481.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "34.71px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "45.13px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <table style={{ borderCollapse: "collapse", tableLayout: "fixed", borderSpacing: "0px", width: "1481.14px" }}>
          <tbody>
            <tr>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "103.37px" }} />
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "385.71px" }}>
                Pure JS (JavaScript)
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "276.17px" }}>
                JS + Py Server
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "194.4px" }}>
                {"Pure Py - Jupyter "}
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "519.94px" }}>
                JS + Pyodide
              </th>
            </tr>
            <tr>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "103.37px" }}>
                Pros
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "385.71px" }}>
                - strong interactive
                <br />
                {" - high customizable UI"}
                <br />
                {" - easy distribution"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "276.17px" }}>
                - strong interactive
                <br />
                {" - high customizable UI"}
                <br />
                {" - extensibility (any Python package)"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "194.4px" }}>
                {"Fast prototyping &  experiment"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "519.94px" }}>
                - same as Pure JS
                <br />
                {" - * scientific python stack supported & any pure Python package"}
                <br />
                {" - offload Python server CPU loading"}
              </td>
            </tr>
            <tr>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "103.37px" }}>
                Cons
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "385.71px" }}>
                - front-end skills
                <br />
                {" - may lack some JS data libraries"}
                <br />
                {" - JS parsing library may have different implementations with Python ver."}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "276.17px" }}>
                - front-end skills
                <br />
                {" - heavier: "}
                <strong style={{ fontWeight: "700" }}>
                  more effort
                </strong>
                {" on data move, API and distribution"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "194.4px" }}>
                {"No Pros of Pure JS "}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", verticalAlign: "top", width: "519.94px" }}>
                - front-end skills
                <br />
                {" - need to learn Pyodide"}
                <br />
                {" - Pyodide is under development"}
                <br />
                {" - download size (30~150MB)"}
                <br />
                {" - not every Python package / function is supported"}
                <br />
                {" - loading time (~3s)"}
                <br />
                {" - Python in WebAssembly is slower (2~5 times), using numpy to speed up compensation"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </B>
    <B x={250.29000000000002} y={990.04} w={925.71} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 140, 0)" }}>
            We can see why JS + Pyodide may benefit
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 4
const P04: Page = () => (
  <Stage bg={BG}>
    <B x={324.34000000000003} y={50.91} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          {"Pyodide can & can't"}
        </h2>
      </div>
    </B>
    <B x={219.43} y={154.29} w={726.69} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <span style={{ color: "rgb(255, 165, 0)" }}>
            Support
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            JavaScript access Python objects, methods, and functions
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Python access JavaScript "}
            <span>
              o
            </span>
            <span>
              {"bjects, "}
            </span>
            <span>
              methods, and functions
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"any pure "}
            </span>
            <span>
              <strong style={{ fontWeight: "700" }}>
                wheel
              </strong>
              {" "}
            </span>
            <span>
              Python package
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Pyodide Python "}
            <span>
              package (numpy.js/numpy.data) pure Python or including C/C++/Cython extensions.
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span style={{ textAlign: "start" }}>
              NumPy, Pandas, Matplotlib, SciPy, and scikit-learn etc
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={900.5999999999999} y={154.29} w={776.06} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <span style={{ color: "rgb(255, 165, 0)" }}>
            Not support yet
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"native Python web: urllib.request /http.client. Instead,  use JavaScript "}
            <a href="https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              XMLHttpRequest
            </a>
            /
            <a href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              fetch
            </a>
            {" in Python"}
          </li>
        </ul>
      </div>
    </B>
    <B x={924.52} y={516.86} w={643.37} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <span style={{ color: "rgb(255, 165, 0)" }}>
            Need effort
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            importing your own Python files is one by one
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            interactive debugger
          </li>
        </ul>
      </div>
    </B>
    <B x={900.5999999999999} y={848.57} w={799.97} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(255, 153, 0)", borderRight: "1.54px solid rgb(255, 153, 0)", borderBottom: "1.54px solid rgb(255, 153, 0)", borderLeft: "1.54px solid rgb(255, 153, 0)", position: "relative", width: "100%" }}>
        <p>
          {"Try Pyodide in a "}
          <a href="https://pyodide.org/en/latest/console.html" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            REPL
          </a>
          {" directly in your browser (no installation needed)."}
        </p>
      </div>
    </B>
  </Stage>
);

// page 5
const P05: Page = () => (
  <Stage bg={BG}>
    <B x={281.92} y={15.43} w={1356.17} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"An example to plot Taiwan covid19 vaccinated via serverless "}
          <a href="https://jupyterlite.readthedocs.io/en/latest/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            JupyterLite
          </a>
          {" (Pyodide based)"}
        </h3>
      </div>
    </B>
    <B x={713.14} y={756} w={975.97} h={216} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_c45b740805} alt="" style={{ position: "absolute", left: 0, top: 0, width: 975.95, height: 216, maxWidth: "none" }} />
      </div>
    </B>
    <B x={219.43} y={267.15} w={1342.76} h={804.9} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_bc914cc212} alt="" style={{ position: "absolute", left: 0, top: 0, width: 1342.74, height: 804.89, maxWidth: "none" }} />
      </div>
    </B>
    <B x={738.27} y={470.57} w={925.71} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            It uses plotly, pandas, fileio, http fetch
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 6
const P06: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={32.4} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          How Pyodide works
        </h2>
      </div>
    </B>
    <B x={239.49} y={783.77} w={1441.03} h={277.71} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"## https://pyodide"}<span>{"."}</span>{"org/en/stable/usage/quickstart"}<span>{"."}</span>{"html#accessing-javascript-scope-from-python"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"import "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"js"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"div"}</span>{" = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"js"}</span><span>{"."}</span>{"document"}<span>{"."}</span>{"createElement("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"div\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"div"}</span><span>{"."}</span>{"innerHTML = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"<h1>This element was created from Python</h1>\""}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"js"}</span><span>{"."}</span>{"document"}<span>{"."}</span>{"body"}<span>{"."}</span>{"prepend("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"div"}</span>{")"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={426.94} y={695.83} w={1056.86} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"Even Python operate HTML DOM via JavaScript "}
        </p>
      </div>
    </B>
    <B x={562.4100000000001} y={146.57} w={785.93} h={517.63} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_67d7a8f2a9} alt="" style={{ position: "absolute", left: 0, top: 0, width: 785.92, height: 517.63, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 7
const P07: Page = () => (
  <Stage bg={BG}>
    <B x={291.94} y={12.34} w={1285.2} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          How to use Pyodide (v0.18.0, v0.18.1)
        </h3>
      </div>
    </B>
    <B x={237.70000000000002} y={89.49} w={1082.51} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginLeft: "69.43px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            download Pyodide main js from URL or *NPM
          </li>
        </ol>
      </div>
    </B>
    <B x={264.61} y={149.66} w={1327.63} h={108} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"<!-- <script src=\"pyodide/pyodide.js\"></script> -->"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"<!-- <script src=\"https://cdn.jsdelivr.net/pyodide/dev/full/pyodide.js\"></script> -->"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(249, 38, 114)" }}>{"<"}<span>{"script"}</span>{" "}<span>{"src"}</span>{"="}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"https://cdn.jsdelivr.net/pyodide/v0.18.1/full/pyodide.js\""}</span>{">"}</span><span style={{ color: "rgb(249, 38, 114)" }}>{"</"}<span>{"script"}</span>{">"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={264.61} y={391.89} w={925.71} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          2. load Pyodide main WebAssembly build:
        </p>
      </div>
    </B>
    <B x={261.71000000000004} y={452.06} w={1336.89} h={145.03} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}><span>{"/* download followings "}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"   package.json, pyodide.asm.data, pyodide.asm,  distutils.js, distutils.data */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// use globalThis.pyodide or local variable "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyodide = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" loadPyodide({ indexURL: baseURL + "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"pyodide/\""}</span>{" });"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={261.14} y={610.97} w={1439.44} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          3. get your Python scripts, either embed them in JavaScript string,
        </p>
      </div>
    </B>
    <B x={261.14} y={679.63} w={1331.1} h={222.94} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonScript = "}<span style={{ color: "rgb(166, 226, 46)" }}><span>{"`"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    print(\"hello world\")"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    import micropip "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    await micropip.install('pydicom') # or self hosted wheel url"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    import sys"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    sys.version"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"`"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={273.29} y={893.31} w={1027.54} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          or
          <span style={{ textAlign: "left" }}>
            {" put them in external .py file(s), then fetch"}
          </span>
        </p>
      </div>
    </B>
    <B x={264.61} y={266.91} w={1327.63} h={94.11} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// execute `npm install pyodide` first, then"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyodide = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{"("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"pyodide/pyodide.js\""}</span>{");"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={264.61} y={953.49} w={1327.63} h={108} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// if omit \"https://localhost://\"\" means fetching from same original"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" url = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'python/hello_world.py'"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonCode = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" fetch(url)).text();"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 8
const P08: Page = () => (
  <Stage bg={BG}>
    <B x={342.67} y={35.49} w={1348.65} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          4. (optional) load Pyodide python packages imported in your Python code
        </p>
      </div>
    </B>
    <B x={342.67} y={170.49} w={1348.65} h={91.03} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// it will download pillow.js pillow.data if `from PIL import Image` in your python code"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.loadPackagesFromImports(pythonCode);"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={333.41} y={281.57} w={1228.11} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"5. run your Python code and you will "}
          <span style={{ color: "rgb(255, 165, 0)" }}>
            hello world
          </span>
          {" in your browser console, download pydicom from PyPI and get "}
          <span style={{ color: "rgb(255, 165, 0)" }}>
            return value from the last line
          </span>
        </p>
      </div>
    </B>
    <B x={342.86} y={474.43} w={1348.46} h={75.6} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonVer = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(pythonCode);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(pythonVer) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 3.9.5 (default, Sep 16 2021, 15:37:13)..."}</span></span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 9
const P09: Page = () => (
  <Stage bg={BG}>
    <B x={243.34} y={9.26} w={1433.31} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          <span style={{ fontSize: "78.22px", lineHeight: "101.69px" }}>
            {"Pyodide is working as a Python-built-in interpreter/jupyter, once it's loaded, the added script can load previous memory"}
          </span>
        </h3>
      </div>
    </B>
    <B x={447} y={462.86} w={1026} h={106.46} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# test1.py"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"num = "}<span>{"1"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"num"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={447} y={719.74} w={1026} h={139.63} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# test2.py"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"print(num) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 1"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"num += "}<span>{"1"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"num "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={447} y={586.29} w={1026} h={114.17} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* in js file */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" num = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(pythonCodeTest1);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(num); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 1"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={447} y={896.4} w={1026} h={121.89} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* in js file */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" num = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(pythonCodeTest2);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(num); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 2"}</span></span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 10
const P10: Page = () => (
  <Stage bg={BG}>
    <B x={497.14} y={0} w={925.71} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"JavaScript access Python, "}
          <a href="https://pyodide.org/en/stable/usage/type-conversions.html" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            ref
          </a>
        </h3>
      </div>
    </B>
    <B x={219.43} y={60.17} w={1481.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Python object types "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"immutable: "}
                <ul style={{ listStyleType: "circle", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    {"int, float, str, bool, None (->undefined) -> memory copied to JS data"}
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    {"tuple, bytes/bytearray "}
                    <span style={{ color: "rgb(255, 140, 0)" }}>
                      {"-> PyProxy which forward request to Python target object"}
                    </span>
                  </li>
                </ul>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"mutable: function, dict, set, your own class, etc "}
                <span style={{ color: "rgb(255, 140, 0)" }}>
                  {"-> PyProxy"}
                </span>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"access ways "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                get object/value from pyodide.runPythonAsync last line
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"call a "}
                <span>
                  {"PyProxy "}
                </span>
                {"Python function, get object/value from a function's return. Then read/write it"}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"directly access object (read/write) "}
                <ul style={{ listStyleType: "circle", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    {"global namespace: pyodide.globals.get('num') & pyodide.globals.set('num', 2)"}
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    custom namespace
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={927.5999999999999} y={961.2} w={772.97} h={118.8} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" my_namespace = pyodide.globals.dict();"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"pyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}>{"`y = 4`"}</span>{", my_namespace);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(my_namespace.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"y\""}</span>{")); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ==> 4"}</span></span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 11
const P11: Page = () => (
  <Stage bg={BG}>
    <B x={497.14} y={0} w={925.71} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          Python access JavaScript
        </h3>
      </div>
    </B>
    <B x={219.43} y={77.14} w={1481.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"JavaScript Data types "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                primitive: number, string, boolean, undefined, null
                <span style={{ color: "rgb(255, 165, 0)" }}>
                  {" "}
                  <span>
                    {"-> memory copied"}
                  </span>
                  <span>
                    {" to Python immutable object (null/undefined are None, number->int/float)"}
                  </span>
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"object: built-in objects, ArrayBuffers, "}
                <span>
                  ArrayBuffer View (
                </span>
                {"Int8Array) and your own class, etc -> "}
                <span style={{ color: "rgb(51, 51, 51)" }}>
                  {" "}
                </span>
                <span style={{ color: "rgb(255, 165, 0)" }}>
                  <span>
                    JsProxy
                  </span>
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"function "}
                <span>
                  {"-> "}
                </span>
                <span style={{ color: "rgb(51, 51, 51)" }}>
                  {" "}
                </span>
                <span style={{ color: "rgb(255, 165, 0)" }}>
                  <span>
                    JsProxy
                  </span>
                </span>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"access ways "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"call a JsProxy JavaScript function, get object from a function's return. Then read/write it"}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"direct access object: "}
                <ul style={{ listStyleType: "circle", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    global: import js
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    module scope:
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={795.69} y={768.34} w={904.89} h={311.66} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# const my_js_module = {num: 3} // in JS"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# pyodide.registerJsModule(\"my_js_module\", my_js_module);"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# in Python: read"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" my_js_module "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" num"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"print(num) "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# write"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" my_js_module"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"my_js_module.num = "}<span>{"10"}</span>{" "}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 12
const P12: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={370.29} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"if an accessed data is not JsProxy & PyProxy, read/write is straightforward, same as the normal way in that language. Done by "}
          <a href="https://pyodide.org/en/stable/usage/type-conversions.html#type-translations" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            implicit conversion of Pyodide
          </a>
          {". "}
        </h3>
      </div>
    </B>
  </Stage>
);

// page 13
const P13: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={9.26} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          {"JsProxy & PyProxy"}
        </h1>
      </div>
    </B>
    <B x={219.43} y={160.46} w={740.57} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.57px" }}>
          in Python: use JsProxy
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="http://pyodide.org/en/stable/usage/type-conversions.html#proxying-from-javascript-into-python" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              supported operations
            </a>
            {", e.g. "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"read/write: subscript x[y] (array/object) & obj dot notation is supported"}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"proxy.new(...) = "}
                <span style={{ color: "rgb(232, 62, 140)" }}>
                  new
                </span>
                <span style={{ color: "rgb(232, 62, 140)" }}>
                  {" "}
                </span>
                <span style={{ color: "rgb(232, 62, 140)" }}>
                  X(...)
                </span>
                {" "}
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            deep conversion (copy): to_py. e.g. JS array [1,2,3] to Python list [1,2,3]
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            *pyodide.
            <a href="https://pyodide.org/en/stable/usage/api/python-api.html#pyodide.to_js" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              to_js
            </a>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"pyodide.create_proxy & destory()"}
          </li>
        </ul>
      </div>
    </B>
    <B x={960} y={160.46} w={740.57} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.57px" }}>
          in JavaScript: use PyProxy
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="https://pyodide.org/en/stable/usage/type-conversions.html#proxying-from-python-into-javascript" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              supported operations
            </a>
            {", e.g. "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"read/write: "}
                <span>
                  dot notation is supported. Use proxy.get/set on list/dict
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                deep conversion (copy): toJs
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              use destroy() to avoid memory leak
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            *pyodide.
            <a href="https://pyodide.org/en/stable/usage/api/js-api.html#pyodide.toPy" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              toPy
            </a>
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
    <B x={774.8599999999999} y={885.6} w={925.71} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", position: "relative", width: "100%" }}>
        <p>
          {"print(obj) & console.log(obj) will auto trigger to_py()/toJs()"}
        </p>
      </div>
    </B>
  </Stage>
);

// page 14
const P14: Page = () => (
  <Stage bg={BG}>
    <B x={241.03} y={13.89} w={1488.86} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"round trip: PythonObj -> PyProxy in JavaScript -> same PythonObj"}
        </p>
      </div>
    </B>
    <B x={282.69} y={74.06} w={1243.54} h={484.46} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyProxyObj = pyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}><span>{"`"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    import sys"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    sys.version"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    class TestObject:"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"        num = 10"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    def test_object_type(test_obj):"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"        print(type(test_obj)) # <class 'TestObject'>"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"        print(test_obj.num) # 10"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"        if test_obj is obj:"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"            print(\"same object\")"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    obj = TestObject()    "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    obj"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"`"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(pyProxyObj) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Proxy"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" testFun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"test_object_type\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"testFun(pyProxyObj)"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={282.69} y={648} w={1243.54} h={425.83} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" obj = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"      "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"num\""}</span>{": "}<span>{"20"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  pyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}><span>{"`"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"      def echo_obj(obj):"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"          print(type(obj)) # <class 'pyodide.JsProxy'>"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"          return obj    "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"  `"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" echoFun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"echo_obj\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" obj2 = echoFun(obj);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(obj2) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// {num: 20}"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (obj2 == obj) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"      "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"same object2\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"  }"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={281.92} y={569.31} w={1109.31} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"round trip: JsObj -> JsProxy in Python -> same JsObj"}
        </p>
      </div>
    </B>
  </Stage>
);

// page 15
const P15: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={23.14} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          {"Why PyProxy needs destroy(), "}
          <a href="https://github.com/pyodide/pyodide/discussions/1833#discussioncomment-1321407" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            ref
          </a>
        </h2>
      </div>
    </B>
    <B x={333.6} y={251.49} w={1272.86} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ color: "rgb(36, 41, 47)", textAlign: "start", marginBottom: "11.57px" }}>
          <em style={{ fontStyle: "italic" }}>
            <span style={{ color: "rgb(255, 255, 255)" }}>
              PyProxy needs the destroy method because even if all references to the PyProxy are removed, the PyProxy can hang around for a very long time because of the way the browser garbage collector work
            </span>
          </em>
        </p>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginTop: "11.57px", marginLeft: "69.43px", listStylePosition: "outside", display: "inline-block" }}>
          {" "}
        </ol>
      </div>
    </B>
    <B x={235.63} y={504.51} w={910.29} h={575.49} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// in JavaScript"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" test_fun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'test_fun'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// count + 1 for the memory "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// in WebAssembly Python heap"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" list = test_fun()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// so total reference count referring the "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// Python list in WASM memory is 1, "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// even not use list anymore"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// need some way to decrease 1 "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// Either "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// 1. explictly call list.destory()"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// 2. Pyodide register destory() in FinalizationRegistry "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// when Browser finally recycles it "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"list.destory()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{" "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1145.92} y={635.66} w={554.66} h={305.49} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"## in python, "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"test_fun"}</span>{"():"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# count + 1, allocate memory "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# in WebAssembly heap"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  list_ = ["}<span>{"1"}</span>{","}<span>{"2"}</span>{","}<span>{"3"}</span>{"]   "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# count -1 when leaving this fun"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" list_"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 16
const P16: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={83.31} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          {"JavaScript ArrayBuffer & Python Buffer "}
        </h2>
      </div>
    </B>
    <B x={237.17000000000002} y={347.14} w={1463.4} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="https://pyodide.org/en/stable/usage/type-conversions.html#using-javascript-typed-arrays-from-python" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Using JavaScript Typed Arrays from Python
            </a>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="https://pyodide.org/en/stable/usage/type-conversions.html#using-python-buffer-objects-from-javascript" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Using Python Buffer objects from JavaScript
            </a>
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                ​PyProxy.getBuffer (no copy, fast) !!
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"PyProxy.toJs (copy)​ "}
                <ul style={{ listStyleType: "circle", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <span style={{ color: "rgb(255, 255, 0)" }}>
                      1920 x 1080 x 4
                    </span>
                    : copying this bitmap buffer is not fast, could use getBuffer)
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <span style={{ color: "rgb(255, 255, 0)" }}>
                      1920 x 4 x 1080
                    </span>
                    : copying speed is faster, maybe acceptable
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <em style={{ fontStyle: "italic" }}>
                      <span>
                        <span>
                          Typically the innermost dimension won’t matter for performance
                        </span>
                      </span>
                    </em>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 17
const P17: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={0} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          {"What is DICOM "}
        </h1>
      </div>
    </B>
    <B x={240.26} y={134.23} w={1420.97} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <strong style={{ fontWeight: "700" }}>
            {"Digital Imaging and Communications in Medicine, includes "}
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"file format (p10 image, video, "}
            </span>
            DICOM-ECG...
            <span>
              {") "}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              network protocol (
            </span>
            ​
            <a href="https://en.wikipedia.org/wiki/Picture_archiving_and_communication_system" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              picture archiving and communication system
            </a>
            {" (PACS))"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"store information: study, series, "}
            <span>
              patent info., o
            </span>
            {"rientation, DICOM RT "}
            <span>
              (
              <span>
                radiation therapy)...
              </span>
            </span>
          </li>
        </ul>
        <p style={{ textAlign: "left", marginBottom: "11.57px" }}>
          Need to handle below DICOM tags about image:
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              ​transferSyntax: uncompressed, ​jpeg baseline, jpeg lossless ...
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            modality: CT, MR, CR (x-ray), US...
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            photometric: MONOCHROME1, RGB, YBR_FULL, PALETTE...
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="http://dicom.nema.org/dicom/2013/output/chtml/part04/sect_N.2.html" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              transforms
            </a>
            {" / LUT:  VOI (e.g. window center + window width (level), Modality, Palette ..."}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            bit_allocated, bites_stored, high bit, pixel_representation
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            planar. 0: RGBRGBRGB..., 1:RRR...GGG...BBB...
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 18
const P18: Page = () => (
  <Stage bg={BG}>
    <B x={251.83} y={30.86} w={1416.34} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            Embedded Pydicom React Viewer
          </a>
        </h3>
      </div>
    </B>
    <B x={241.8} y={132.69} w={1436.4} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          Features
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            View online DICOM files by clicking DICOM urls
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            View offline DICOM by dragging files onto Chrome, or use built-in file browser to select files.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            In terminal, use https://www.npmjs.com/package/cli-open-dicom-with-chrome to open DICOM files via this extension.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Shortcut (ctrl+u/cmd+u) to open extension viewer page. Or click extension icon.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Support adjustable window center mode.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Support multi-frame, RGB & JPEG DICOM files"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Support different plane views mode
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Show basic DICOM information
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Web & Chrome extension"}
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 19
const P19: Page = () => (
  <Stage bg={BG}>
    <B x={357.98} y={498.81} w={1180.59} h={557.57} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_f23ec38c8d} alt="" style={{ position: "absolute", left: -123.43, top: 0, width: 1427.14, height: 556.97, maxWidth: "none" }} />
      </div>
    </B>
    <B x={244.12} y={12.81} w={520.99} h={467.49} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_a7a7e06255} alt="" style={{ position: "absolute", left: 0, top: 0, width: 520.98, height: 467.49, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1142.81} y={12.81} w={526.9} h={467.49} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_504d43092f} alt="" style={{ position: "absolute", left: -10.8, top: 0, width: 547.71, height: 467.49, maxWidth: "none" }} />
      </div>
    </B>
    <B x={772.3900000000001} y={45.51} w={351.77} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <span style={{ color: "rgb(255, 215, 0)" }}>
            Adjust window
          </span>
        </p>
        <p>
          <span style={{ color: "rgb(255, 215, 0)" }}>
            center/ width via mouse move, 20~30+ fps
          </span>
        </p>
      </div>
    </B>
    <B x={772.3900000000001} y={574.41} w={519.94} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            3 plane views, use slider to switch sections
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 20
const P20: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={20.06} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          {"The implementation "}
        </h1>
      </div>
    </B>
    <B x={219.43} y={171.26} w={1481.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Types: TypeScript (JavaScript superset) in React & Python type annotations"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"DICOM parser: use well-documented lib, "}
            <a href="https://pydicom.github.io/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Pydicom
            </a>
            {" "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Flow: "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"In TypeScript, load Pyodide and dicom_parser.py to get "}
                <span style={{ color: "rgb(86, 156, 214)" }}>
                  class
                </span>
                {" "}
                <span style={{ color: "rgb(78, 201, 176)" }}>
                  {"PyodideDicom "}
                </span>
                <span>
                  constructor function
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Read local files / fetch online files
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"In TypeScript, call "}
                <span style={{ color: "rgb(78, 201, 176)" }}>
                  {"PyodideDicom(buffer, "}
                </span>
                <span style={{ color: "rgb(255, 215, 0)" }}>
                  <span>
                    jpegDecoder
                  </span>
                </span>
                <span style={{ color: "rgb(78, 201, 176)" }}>
                  {") "}
                </span>
                <span>
                  <span>
                    {"and store the returned PyProxy object, in "}
                    <strong style={{ fontWeight: "700" }}>
                      __init__
                    </strong>
                    , do
                  </span>
                </span>
                <ul style={{ listStyleType: "circle", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <span>
                      <span>
                        {"parse & store basic DICOM info. and pixel_data"}
                      </span>
                    </span>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <span>
                      <span>
                        {"use "}
                      </span>
                    </span>
                    <span>
                      {"NumPy to do "}
                    </span>
                    <span>
                      <span>
                        calculations and store results to RGBA 1D ndarry
                      </span>
                    </span>
                  </li>
                </ul>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                In TypeScript, access dicomObj attributes to show DICOM info. and draw on Canvas. Reuse this object for several actions.
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 21
const P21: Page = () => (
  <Stage bg={BG}>
    <B x={234.86} y={0} w={1436.4} h={401.14} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(241, 194, 50)", borderRight: "1.54px solid rgb(241, 194, 50)", borderBottom: "1.54px solid rgb(241, 194, 50)", borderLeft: "1.54px solid rgb(241, 194, 50)", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" jpegDecoder = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// baseline, jpeg2000, jpegls and this"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  lossless: "}<span>{"("}<span>{"bytes: PyProxyBuffer"}</span>{") =>"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = bytes.getBuffer() "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// PyBufferData"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoder = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" jpegLossless.lossless.Decoder();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" data = buffer.data; "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Uint8Array"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoded = decoder.decode(data, data.byteOffset, data.byteLength);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    buffer.release()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" decoded.buffer "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ArrayBuffer"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" dicomObj = PyodideDicom(buffer, bufferList, jpegDecoder)"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={234.86} y={421.2} w={1436.4} h={634.11} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(61, 133, 198)", borderRight: "1.54px solid rgb(61, 133, 198)", borderBottom: "1.54px solid rgb(61, 133, 198)", borderLeft: "1.54px solid rgb(61, 133, 198)", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"@dataclass"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(255, 255, 255)" }}>{"PyodideDicom"}</span>{":"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    jpeg_decoder: Any = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"None"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# JsProxy"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    final_rgba_1d_ndarray: Optional[np.ndarray] = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"None"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"__init__"}</span>{"("}<span><span>{" "}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span>{"        self,"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span>{"        buffer: Any = None, "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# JSProxy of JS ArrayBuffer"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span>{"        buffer_list: Any = None,"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span>{"        jpeg_decoder: Any = None, "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span>{"    "}</span>{"):  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# buffer.to_py() result in memoryview, ds is DICOM object"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    \tds = self.get_pydicom_dataset_from_js_buffer(buffer.to_py()) "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"## then go some pydicom parsing, after that, we call below function    "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"    "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"decompress_compressed_data"}</span>{"("}<span>{"self, dicom_pixel_data: bytes"}</span>{"):"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# dicom file's pixel_data"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"        jsobj = pyodide.create_proxy(dicom_pixel_data)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"        uncompressed_jsproxy = jpeg_decoder.lossless( "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# ArrayBuffer's JsProxy"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"            jsobj,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"        )"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"        jsobj.destroy()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"        uncompressed = uncompressed_jsproxy.to_py() "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# memoryview "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"## .. ignore the code using DICOM tags to detect it is uint16/int16/int8/uint8"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"        image: np.ndarray = np.frombuffer(uncompressed, dtype=np.uint16) "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={620.5699999999999} y={273.96} w={925.71} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            {"Use Python class & inject JS function"}
          </span>
        </p>
      </div>
    </B>
    <B x={1356.52} y={13.89} w={302.4} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          In Typescirpt
        </p>
      </div>
    </B>
    <B x={1356.52} y={421.2} w={302.4} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          In Python
        </p>
      </div>
    </B>
  </Stage>
);

// page 22
const P22: Page = () => (
  <Stage bg={BG}>
    <B x={229.46} y={94.11} w={1461.09} h={806.91} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"render_frame_to_rgba_1d"}</span>{"():"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# total: 0.09 ~ 0.009s "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# do "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 1. (optional) decompress jpeg & apply_modality_lut (uncompressed alreayd done) ~ 0.05"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2. get ndarray max/min"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 3. inverse color for MONOCHROME1"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 4. normalization for 1) color bite to 8 bit 2) windoe center mode (possible np.clip)   "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 5. convert to rgba_1d_image_array, cases:"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    1. rgb_image1d: reshape to rgb_image2d first (~0.03s), then use 2. "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#       using np.insert approach is 2~3 times slower"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    2. rgb_image2d: similar to 3. just np.dstack((image2d, alpha)) different "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    3. grey_image2d #### 0.002s"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    4. grey_image1d which use 3. function"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# case 3 "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"flatten_grey_image_to_rgba_1d_image_array"}</span>{"("}<span>{"self, image: np.ndarray"}</span>{"):"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"    alpha = np.full(image.shape, "}<span>{"255"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"    stacked = np.dstack((image, image, image, alpha))"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"    image = stacked.flatten()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"    image = image.astype("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"uint8\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" image "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"# old slow way "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"flatten_grey_image2d_to_rgba_1d_image_array_iterate_ndarray_way"}</span>{"():"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"\t"}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2d -> 1d -> 1d *4 (each array value -copy-> R+G+B+A)    "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" i_row "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"in"}</span>{" range("}<span>{"0"}</span>{", height):"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" j_col "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"in"}</span>{" range("}<span>{"0"}</span>{", width):"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{" "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={466.29} y={0} w={925.71} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          Performance
        </h2>
      </div>
    </B>
    <B x={546.52} y={365.66} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="581.66" height="1.54" viewBox="0 0 377 1" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#f1c232" strokeWidth="2" d="M0 0 L377 0" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L377 0" />
        </svg>
      </div>
    </B>
    <B x={960} y={392.66} w={740.57} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(221, 160, 221)", textAlign: "left" }}>
            numpy efficient usage is  faster than numpy some usage
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 23
const P23: Page = () => (
  <Stage bg={BG}>
    <B x={219.43} y={123.43} w={1454.91} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          {"A speed test result on "}
          <span style={{ textAlign: "start" }}>
            {"OT-MONO2-8-hip.dcm on "}
            <a href="https://barre.dev/medical/samples/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              https://barre.dev/medical/samples/
            </a>
            .
          </span>
        </p>
        <p style={{ marginBottom: "11.57px" }}>
          {"convert \"grey_image2d\" to \"rgba_1d_image\" numpy.ndarray"}
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"numpy + efficient usage (np.dstack) in "}
              <span style={{ color: "rgb(255, 255, 0)" }}>
                Pyodide
              </span>
              {" (0.02s) "}
            </span>
            {">"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"numpy.ndarray + manual iteration calculation in "}
            </span>
            <span style={{ color: "rgb(255, 255, 0)" }}>
              local python
            </span>
            <span>
              {" (0.65s)"}
            </span>
            {" >>"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"numpy.ndarray + manual iteration calculation in "}
            <span style={{ color: "rgb(255, 255, 0)" }}>
              Pyodide
            </span>
            . (4s)
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
  </Stage>
);

// page 24
const P24: Page = () => (
  <Stage bg={BG}>
    <B x={219.43} y={15.43} w={1456.46} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"After instantiating, use Python object in TypeScript "}
        </h3>
      </div>
    </B>
    <B x={219.43} y={171.26} w={1481.14} h={578.57} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* get PyProxy obj of a PyodideDicom Python instance */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" image = PyodideDicom(buffer, bufferList, decompressJPEG)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* directly access Python object's attributes */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"setModality(image.modality)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* get ndarray as canvas suitable data */"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// image.final_rgba_1d_ndarray <- will leak: pyodide/pyodide#1853. Fixed in main branch."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ndarray = image.get_rgba_1d_ndarray() "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = (ndarray "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" PyProxyBuffer).getBuffer("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"u8clamped\""}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"(ndarray "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" PyProxyBuffer).destroy();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" uncompressedData = buffer.data "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Uint8ClampedArray"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// draw on canvas"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" imgData = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" ImageData(uncompressedData, image.width, image.height);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ctx = c.getContext("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"2d\""}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"ctx.putImageData(imgData, "}<span>{"0"}</span>{", "}<span>{"0"}</span>{");"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={219.43} y={794.57} w={1481.14} h={285.43} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/* adjust windoe center/width & ask Python to update its ndarray */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// case1"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ndarray = image.render_frame_to_rgba_1d(newWindowCenter, newWindowWidth)"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// case2"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ax_ndarray = image.render_axial_view.callKwargs({"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  normalize_window_center: newWindowCenter, normalize_window_width: newWindowWidth"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"});"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1054.36} y={922.27} w={635.22} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 215, 0)" }}>
            to Python Keyword argument
          </span>
        </p>
      </div>
    </B>
    <B x={889.6099999999999} y={1005.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="164.75" height="1.54" viewBox="0 0 106.78503487634745 1" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#f1c232" strokeWidth="2" d="M0 0 L106.785 0" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L106.785 0" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 25
const P25: Page = () => (
  <Stage bg={BG}>
    <B x={267.26} y={62.49} w={1309.89} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          Another case about PyProxy, for-of is working if it is iterable, besides x.get(i)
        </h2>
      </div>
    </B>
    <B x={219.43} y={444.34} w={1481.14} h={513.77} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decompressJPEG = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  lossless: "}<span>{"("}<span>{"bytes: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span></span>{") =>"}</span>{" {\t"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"first byte:\""}</span>{", bytes["}<span>{"0"}</span>{"], bytes.get("}<span>{"0"}</span>{")); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// undefined, 255"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}><span>{"/* PyProxy of Python \"bytes\" can be accessable via get & for-of in JavaScript"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"       so the below line works, too, although the function requires a ArrayBuffer parameter"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"       below iterate each byte (& implicte copy to number at the same time) is slow, "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"       so use getBuffer */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// const decoded = decoder.decode(bytes);"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = bytes.getBuffer()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoder = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" jpegLossless.lossless.Decoder();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" data = buffer.data;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoded = decoder.decode(data, data, data.byteOffset, data.byteLength);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"    buffer.release()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" decoded.buffer"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"  },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 26
const P26: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={0} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          Development note
        </h3>
      </div>
    </B>
    <B x={214.8} y={38.57} w={1481.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Pyodide
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <a href="https://pyodide.org/en/stable/development/new-packages.html" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                  Creating a Pyodide package
                </a>
                {" (either pure Python or C/C++/Cython extension, the author suggest only add the previous one, pure Python can be loaded from URL)"}
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Pydicom
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Some DICOM miss some tags and fail to open
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                happens that opening a specific DICOM takes longer than JS.
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Embedded Pydicom React Viewer
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"new ver. of the "}
                <a href="https://chrome.google.com/webstore/detail/dicom-image-viewer/ehppmcooahfnlfhhcflpkcjmonkoindc" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                  Chrome extension
                </a>
                {" is published, bundle with Pyodide core 20Mb+NumPy 10MB. Original: 176MB. "}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <span>
                  {"To enhance the experience of waiting for Pyodide loading, use "}
                  <a href="https://github.com/grimmer0125/d4c-queue" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                    d4c-queue
                  </a>
                  {" to enqueue loading Pyodide & dragging files."}
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"todo: use "}
                <a href="https://github.com/GoogleChromeLabs/comlink" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                  comlink
                </a>
                , a web worker lib to speed up.
                <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
                  {" "}
                </span>
                <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
                  {"Even if Python part only consumes some milliseconds, but it may still affect UI event update FPS. The FPS is Ok when mouse move + Python + canvas rerender. But fps obviously dropdown if Chrome console is opened (since It uses UI main thread too) "}
                </span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 27
const P27: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={756} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", marginBottom: "17.36px", fontWeight: "400" }}>
          Thank you!
        </h1>
        <p style={{ marginBottom: "11.57px" }}>
          <span>
            <a href="http://app.sli.do/event/gk1xvgcv" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              {"slido Q & A"}
            </a>
          </span>
        </p>
        <p>
          <span>
            <a href="https://hackmd.io/71yIjZJqQ9GXAhW_4lqq9Q" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              hackmd
            </a>
          </span>
        </p>
      </div>
    </B>
    <B x={466.29} y={51.69} w={925.71} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          Summary
        </h2>
      </div>
    </B>
    <B x={219.43} y={164.31} w={1470.34} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Pyodide is funny and might be useful. Evaluate it to fit your requirements.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Pyodide welcome contributions. I've been submitted small PRs and involved in discussions. A lot of things can be improved, e.g. TypeScript typing, web worker, debugger, Python module, loading time, OpenCV, etc. "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Embedded Pydicom React Viewer
            </a>
            {" welcome contributions too.   "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Disclaimer: t
                <span style={{ textAlign: "start" }}>
                  his is not for clinical use.
                </span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

export const meta: SlideMeta = {
  title: "PyConTW 2021 · Pyodide DICOM",
  createdAt: "2021-09-29T00:00:00.000Z",
};

export default [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P26, P27] satisfies Page[];
