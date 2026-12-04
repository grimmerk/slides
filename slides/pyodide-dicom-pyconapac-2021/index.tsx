// Migrated from slides.com (PyConAPAC 2021 - Use Pyodide to run Python in browsers - rendering medical DICOM files), generated from its offline export.
// Each block keeps the original position and computed styles; edit freely, nothing regenerates it.
// Original canvas 1280x720, scaled by 1.5 into 1920x1080.
import type { CSSProperties, ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import font_montserrat_regular from '@assets/fonts/slidescom/montserrat-regular.woff';
import font_montserrat_bold from '@assets/fonts/slidescom/montserrat-bold.woff';
import font_opensans_regular from '@assets/fonts/slidescom/opensans-regular.woff';
import font_opensans_bold from '@assets/fonts/slidescom/opensans-bold.woff';
import font_opensans_italic from '@assets/fonts/slidescom/opensans-italic.woff';
import font_opensans_bolditalic from '@assets/fonts/slidescom/opensans-bolditalic.woff';
import img_7f2a011d38 from './assets/7f2a011d38efbff7e00241c9f64a63dc.png';
import img_511c4baa7f from './assets/511c4baa7f2cd518004289ff59e431a4.png';
import img_fbb90e6e10 from './assets/fbb90e6e10b62552ff89b825dfbc3728.png';
import img_0290f08d2e from './assets/0290f08d2e41a7c439baa9052a113a17.png';
import img_6091b3ceeb from './assets/6091b3ceeb835ee3d6976d0f11be05cc.png';
import img_b270ee1d66 from './assets/b270ee1d66f5fc126894258540c54c11.png';
import img_f23ec38c8d from './assets/f23ec38c8d5a67f887cf22d6a24444b2.png';
import img_a7a7e06255 from './assets/a7a7e0625532cb6296d53b1ea71ef521.png';
import img_504d43092f from './assets/504d43092f5d0e071738cde780edd9ae.png';
import vid_ec3b2ff65d from './assets/ec3b2ff65d012c21c7c5560c3608e359.mp4';
import img_8ba78af243 from './assets/8ba78af2438dd7e59f73df6014515dfa.jpg';
import img_8d49ec8d1e from './assets/8d49ec8d1e0c69cb3ecbe8012f0bf9ad.png';
import img_a2fb49a8b6 from './assets/a2fb49a8b624444832d929bf54f7cd3c.png';
import img_8f8502b777 from './assets/8f8502b777983be8a750328344317543.png';

const FONT_STYLE_ID = 'osd-fonts-pyodide-dicom-pyconapac-2021';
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
    <B x={105.29} y={171} w={1710.02} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          <span>
            Use Pyodide to run Python in browsers - rendering medical DICOM files
          </span>
        </h2>
      </div>
    </B>
    <B x={327.17} y={532.5} w={1266.25} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          Grimmer Kang @Taiwan
        </p>
        <p>
          2021.11 @
          <a href="https://th.pycon.org/pages/speakers#Grimmer-Kang" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            PyCon APAC
          </a>
          {", "}
          <a href="https://youtu.be/kd4C6KNbHT4" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            video
          </a>
          {" "}
        </p>
      </div>
    </B>
    <B x={0} y={120} w={1920} h={960} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_7f2a011d38} alt="" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 2
const P02: Page = () => (
  <Stage bg={BG}>
    <B x={143.63} y={166.5} w={828.38} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          Outline
        </h2>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Motivation
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Pyodide's features"}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            How Pyodide works
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            How to use Pyodide
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <a href="http://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              Embedded Pydicom React Viewer
            </a>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                What is DICOM
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Features
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Implementation
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"Usage notes & tips"}
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Conclusion
          </li>
        </ul>
      </div>
    </B>
    <B x={997.5} y={192} w={696} h={696} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_511c4baa7f} alt="" style={{ position: "absolute", left: 0, top: 0, width: 696, height: 696, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 3
const P03: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={132.75} w={1069.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          Motivation
        </h2>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
              Used JavaScript DICOM parser library in is not maintained
            </h3>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
              Others are too heavy to use or less documented
            </h3>
          </li>
        </ul>
      </div>
    </B>
    <B x={1035.3} y={196.5} w={857.39} h={815.7} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_fbb90e6e10} alt="" style={{ position: "absolute", left: 0, top: 0, width: 857.39, height: 815.7, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1030.8} y={142.5} w={866.39} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "36.75px", color: "rgb(32, 33, 36)", lineHeight: "47.78px", textAlign: "start", fontWeight: "400" }}>
          <span style={{ color: "rgb(255, 255, 255)" }}>
            Chrome extension: DICOM image viewer
          </span>
        </h1>
      </div>
    </B>
  </Stage>
);

// page 4
const P04: Page = () => (
  <Stage bg={BG}>
    <B x={258.75} y={40.5} w={1402.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          Comparison of visualization + parsing solutions
        </h3>
      </div>
    </B>
    <B x={0} y={170.25} w={1920} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "33.75px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "43.88px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <table style={{ borderCollapse: "collapse", tableLayout: "fixed", borderSpacing: "0px", width: "1920px" }}>
          <tbody>
            <tr>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "100.5px" }} />
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "366px" }}>
                Pure JS (JavaScript)
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "364.5px" }}>
                JS + Py Server
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "312px" }}>
                {"Pure Py - Jupyter "}
              </th>
              <th style={{ fontWeight: "700", wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", textAlign: "left", width: "775.5px" }}>
                JS + Pyodide
              </th>
            </tr>
            <tr>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "100.5px" }}>
                Pros
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "366px" }}>
                - strong interactive
                <br />
                {" - high customizable UI"}
                <br />
                {" - easy distribution"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "364.5px" }}>
                - strong interactive
                <br />
                {" - high customizable UI"}
                <br />
                {" - extensibility (any Python package)"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "312px" }}>
                fast prototyping
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "775.5px" }}>
                - strong interactive
                <br />
                {" - high customizable UI"}
                <br />
                {" - easy distribution"}
                <br />
                {" - scientific Python stack & any Python wheel package installable"}
                <br />
                {" - offload Python server CPU loading (serverless)"}
              </td>
            </tr>
            <tr>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "100.5px" }}>
                Cons
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "366px" }}>
                - possibly no suitable JS data/scientific libraries
                <br />
                {" - JS libraries may have different implementations with Python's "}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "364.5px" }}>
                {"- heavier: "}
                <strong style={{ fontWeight: "700" }}>
                  more effort
                </strong>
                {" on data move, API and distribution"}
              </td>
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "312px" }} />
              <td style={{ wordBreak: "break-word", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", verticalAlign: "top", width: "775.5px" }}>
                - download size (30~150MB)
                <br />
                {" - downloading + loading time (3~4s)"}
                <br />
                {" - Python in WebAssembly is slower than local Python, using NumPy to speed up for compensation"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </B>
    <B x={387.75} y={913.5} w={1144.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 165, 0)" }}>
            <strong style={{ fontWeight: "700" }}>
              So I tried to switch to use Pyodide with Pydicom lib
            </strong>
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 5
const P05: Page = () => (
  <Stage bg={BG}>
    <B x={558.75} y={13.5} w={802.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", textAlign: "left", fontWeight: "400" }}>
          {"Pyodide's features"}
        </h2>
      </div>
    </B>
    <B x={0} y={216} w={918} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <span style={{ color: "rgb(255, 165, 0)" }}>
            <strong style={{ fontWeight: "700" }}>
              Support
            </strong>
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              JavaScript can access Python objects, methods, and functions
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Python can access JavaScript objects, methods, and functions
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Python Packages:
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  Pyodide package: Scientific stack:, e.g. NumPy, Pandas, Matplotlib, SciPy, and scikit-learn, etc.
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  any pure
                  <span>
                    {" "}
                  </span>
                  {"Python "}
                  <strong style={{ fontWeight: "700" }}>
                    wheel
                  </strong>
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              web worker compatible
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={960} y={216} w={847.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              Not support yet
            </span>
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"native Python web: urllib.request /http.client. Instead,  use JavaScript "}
              <a href="https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                XMLHttpRequest
              </a>
              /
              <a href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                fetch
              </a>
              {" in Python"}
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={960} y={540} w={847.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              Need effort
            </span>
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              import your own Python files one by one
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              config interactive debugger
            </p>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 6
const P06: Page = () => (
  <Stage bg={BG}>
    <B x={146.32} y={33} w={1600.43} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          {"An Web application to plot Taiwan covid19 vaccinated via "}
          <a href="https://jupyterlite.readthedocs.io/en/latest/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            JupyterLite
          </a>
          {". Another Matplotlib ver: "}
          <strong style={{ fontWeight: "700" }}>
            <a href="https://starboard.gg/nb/ntpvkBP" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              link
            </a>
          </strong>
        </h3>
      </div>
    </B>
    <B x={798} y={664.54} w={1083.27} h={280.46} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_0290f08d2e} alt="" style={{ position: "absolute", left: 0, top: 0, width: 1083.26, height: 280.45, maxWidth: "none" }} />
      </div>
    </B>
    <B x={133.16} y={216} w={1653.69} h={828.98} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_6091b3ceeb} alt="" style={{ position: "absolute", left: 0, top: 0, width: 1653.68, height: 828.96, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 7
const P07: Page = () => (
  <Stage bg={BG}>
    <B x={528} y={12} w={864} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", textAlign: "left", fontWeight: "400" }}>
          How Pyodide works
        </h2>
      </div>
    </B>
    <B x={922.5} y={594} w={997.5} h={270} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>{"import js\n\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"div"}</span>{" = js"}<span>{".document"}</span>{".createElement("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"div\""}</span>{")\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"div"}</span><span>{".innerHTML"}</span>{" = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"<h1>This element was created from Python</h1>\""}</span>{"\njs"}<span>{".document"}</span><span>{".body"}</span>{".prepend(div)"}</code>
        </pre>
      </div>
    </B>
    <B x={922.5} y={373.5} w={902.25} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"Even Python can operate HTML DOM via JavaScript: append text example "}
        </p>
      </div>
    </B>
    <B x={48.77} y={342.9} w={828.85} h={521.1} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_b270ee1d66} alt="" style={{ position: "absolute", left: 0, top: 0, width: 828.84, height: 521.09, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 8
const P08: Page = () => (
  <Stage bg={BG}>
    <B x={521.15} y={15} w={877.71} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          How to use Pyodide
        </h2>
      </div>
    </B>
    <B x={326.25} y={309} w={966.94} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          download Pyodide main js from URL or *NPM
        </p>
      </div>
    </B>
    <B x={326.25} y={367.5} w={1353.75} h={105} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"<!-- <script src=\"pyodide/pyodide.js\"></script> -->"}</span>{"\n "}<span style={{ color: "rgb(117, 113, 94)" }}>{"<!-- <script src=\"https://cdn.jsdelivr.net/pyodide/dev/full/pyodide.js\"></script> -->"}</span>{"\n"}<span style={{ color: "rgb(249, 38, 114)" }}>{"<"}<span>{"script"}</span>{" "}<span>{"src"}</span>{"="}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"https://cdn.jsdelivr.net/pyodide/v0.18.1/full/pyodide.js\""}</span>{">"}</span><span style={{ color: "rgb(249, 38, 114)" }}>{"</"}<span>{"script"}</span>{">"}</span></code>
        </pre>
      </div>
    </B>
    <B x={326.25} y={616.5} w={900} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          load Pyodide main WebAssembly build:
        </p>
      </div>
    </B>
    <B x={323.44} y={682.5} w={1356.56} h={141} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"/* download followings \n   package.json, pyodide.asm.data, pyodide.asm.js,  distutils.js, distutils.data */"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// use globalThis.pyodide or local variable "}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyodide = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" loadPyodide({ indexURL: baseURL + "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"pyodide/\""}</span>{" });"}</code>
        </pre>
      </div>
    </B>
    <B x={326.25} y={479.25} w={1353.75} h={99} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"// OR"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// execute `npm install pyodide` first, then"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyodide_pkg = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{"("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"pyodide/pyodide.js\""}</span>{");"}</code>
        </pre>
      </div>
    </B>
    <B x={510} y={187.5} w={900} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          minimal example
        </h3>
      </div>
    </B>
    <B x={180} y={420.75} w={120} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          1
        </p>
      </div>
    </B>
    <B x={180} y={711.75} w={120} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          2
        </p>
      </div>
    </B>
    <B x={324.84} y={836.25} w={1353.75} h={135.75} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"// OR use pyodide_pkg from npm"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyodide = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide_pkg.loadPyodide({\n  indexURL: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"https://cdn.jsdelivr.net/pyodide/v0.18.1/full/\""}</span>{",\n});"}</code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 9
const P09: Page = () => (
  <Stage bg={BG}>
    <B x={270.38} y={579} w={1551.18} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          load Pyodide python packages imported in your Python code
        </p>
      </div>
    </B>
    <B x={270.38} y={652.5} w={1409.63} h={88.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"// it will download pillow.js pillow.data"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.loadPackagesFromImports(pythonCode);"}</code>
        </pre>
      </div>
    </B>
    <B x={270.38} y={814.5} w={1587.09} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          {"run Python code: \"hello world\" will be printed in your browser console,"}
        </p>
        <p style={{ textAlign: "left" }}>
          then return value to JavaScript
        </p>
      </div>
    </B>
    <B x={270.38} y={948} w={1409.63} h={73.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonVer = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(pythonCode);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(pythonVer) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 3.9.5 (default, Sep 16 2021, 15:37:13)..."}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={303.77} y={78.75} w={1399.45} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          get your Python scripts, either embed them in JavaScript string
        </p>
      </div>
    </B>
    <B x={270.38} y={141} w={1409.63} h={246} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonScript = "}<span style={{ color: "rgb(166, 226, 46)" }}><span>{"`"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    from PIL import Image"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    import micropip "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    await micropip.install('pydicom') # install wheel package. could be self hosted wheel url"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    print(\"hello world\")"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    import sys"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"    sys.version"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(166, 226, 46)" }}>{"`"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={490.59} y={357.75} w={939} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          or
          <span style={{ textAlign: "left" }}>
            {" put them in external .py file(s), then fetch"}
          </span>
        </p>
      </div>
    </B>
    <B x={270.38} y={416.25} w={1409.63} h={105} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"// if omit \"https://localhost://\"\" means fetching from same original"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" url = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'python/hello_world.py'"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pythonCode = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" fetch(url)).text();"}</code>
        </pre>
      </div>
    </B>
    <B x={181.5} y={234.75} w={99} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          3
        </p>
      </div>
    </B>
    <B x={171} y={618.75} w={120} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          4
        </p>
      </div>
    </B>
    <B x={171} y={918.75} w={120} z={20}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          5
        </p>
      </div>
    </B>
  </Stage>
);

// page 10
const P10: Page = () => (
  <Stage bg={BG}>
    <B x={213} y={15} w={1494} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          Lifetime
        </h2>
        <p>
          <span style={{ fontSize: "58.5px", lineHeight: "76.05px" }}>
            {"Pyodide is working as REPL or Jupyter, once it's loaded, the added script can load previous memory"}
          </span>
        </p>
      </div>
    </B>
    <B x={537.75} y={326.25} w={949.88} h={103.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"# Python_code_1"}</span>{"\nnum = "}<span>{"1"}</span>{"\nnum"}</code>
        </pre>
      </div>
    </B>
    <B x={537.75} y={573.75} w={949.88} h={135.75} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"# Python_code_2"}</span>{"\nprint(num) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 1"}</span>{"\nnum += "}<span>{"1"}</span>{" \nnum "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2"}</span></code>
        </pre>
      </div>
    </B>
    <B x={537.75} y={442.5} w={949.88} h={112.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"/* JS_1 */"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" num = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(python_code_1);\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(num); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 1"}</span></code>
        </pre>
      </div>
    </B>
    <B x={537.75} y={745.5} w={949.88} h={118.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"/* JS_2 */"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" num = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" pyodide.runPythonAsync(python_code_2);\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(num); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 2"}</span></code>
        </pre>
      </div>
    </B>
    <B x={377.25} y={348.75} w={64.5} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          1
        </p>
      </div>
    </B>
    <B x={332.25} y={469.5} w={154.5} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          2
        </p>
      </div>
    </B>
    <B x={258} y={775.5} w={303} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          4
        </p>
      </div>
    </B>
    <B x={240} y={612.38} w={339} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          3
        </p>
      </div>
    </B>
  </Stage>
);

// page 11
const P11: Page = () => (
  <Stage bg={BG}>
    <B x={591.75} y={33} w={765} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          JavaScript access Python
        </h3>
      </div>
    </B>
    <B x={28.5} y={135} w={1891.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Convert Python objects
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  immutable object:
                </p>
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      {"int, float, str, bool, None (->undefined) -> memory copied to JS value"}
                    </p>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      {"tuple, bytes/bytearray "}
                      <span style={{ color: "rgb(238, 130, 238)" }}>
                        <strong style={{ fontWeight: "700" }}>
                          {"-> PyProxy object in JS"}
                        </strong>
                      </span>
                    </p>
                  </li>
                </ul>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  mutable object: function, dict, set, your own class, etc
                  <span style={{ color: "rgb(238, 130, 238)" }}>
                    {" "}
                    <strong style={{ fontWeight: "700" }}>
                      <span>
                        {"-> PyProxy"}
                      </span>
                    </strong>
                  </span>
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Access ways
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  get PyProxy/value from pyodide.runPythonAsync last line
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"call a "}
                  <span>
                    {"PyProxy "}
                  </span>
                  {"Python function, get PyProxy/value from a function's return. "}
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  <span style={{ color: "rgb(238, 130, 238)" }}>
                    <strong style={{ fontWeight: "700" }}>
                      <span>
                        access a mutable object (get/set) via its PyProxy, e.g. list element
                      </span>
                    </strong>
                  </span>
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  directly access object (get/set)
                </p>
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      {"global namespace: pyodide.globals.get('num') & pyodide.globals.set('num', 2)"}
                    </p>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      custom namespace, example JS code:
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={1099.5} y={905.25} w={681} h={112.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" my_namespace = pyodide.globals.dict();\npyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}>{"`y = 4`"}</span>{", my_namespace);\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(my_namespace.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"y\""}</span>{")); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ==> 4"}</span>{"\n"}</code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 12
const P12: Page = () => (
  <Stage bg={BG}>
    <B x={580.5} y={33} w={759} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          Python access JavaScript
        </h3>
      </div>
    </B>
    <B x={102} y={138} w={1698} z={11} t="rotate(0deg)">
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Convert JavaScript Data
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"primitive value: number, string, boolean, "}
                  <span>
                    {"null, "}
                  </span>
                  undefined
                  <span style={{ color: "rgb(255, 165, 0)" }}>
                    {" "}
                  </span>
                  <strong style={{ fontWeight: "700" }}>
                    <span style={{ color: "rgb(238, 130, 238)" }}>
                      <span>
                        {"-> memory copied to Python immutable object"}
                      </span>
                    </span>
                  </strong>
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"object: built-in objects, "}
                  <span>
                    {"function, "}
                  </span>
                  {"ArrayBuffers, "}
                  <span>
                    ArrayBuffer View (
                  </span>
                  {"Int8Array) and your own class, etc "}
                  <strong style={{ fontWeight: "700" }}>
                    <span style={{ color: "rgb(238, 130, 238)" }}>
                      {"-> "}
                      <span>
                        {" "}
                      </span>
                      <span>
                        JsProxy
                      </span>
                    </span>
                  </strong>
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Access ways "}
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"call a JsProxy JavaScript function, get object from a function's return. "}
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  <strong style={{ fontWeight: "700" }}>
                    <span style={{ color: "rgb(238, 130, 238)" }}>
                      access an object (get/set) via its JsProxy
                    </span>
                  </strong>
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  direct access object:
                </p>
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      global: import js
                    </p>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      module scope example:
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={980.25} y={898.5} w={879.75} h={168} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" my_js_module "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" num\nprint(num) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# read"}</span>{"\n\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" my_js_module\nmy_js_module.num = "}<span>{"10"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# write"}</span></code>
        </pre>
      </div>
    </B>
    <B x={980.25} y={756} w={879.75} h={99} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" my_js_module = {num: "}<span>{"3"}</span>{"}\npyodide.registerJsModule("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"my_js_module\""}</span>{", my_js_module);\n"}</code>
        </pre>
      </div>
    </B>
    <B x={864} y={776.25} w={96} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          JS
        </p>
      </div>
    </B>
    <B x={864} y={933.75} w={96} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          Py
        </p>
      </div>
    </B>
  </Stage>
);

// page 13
const P13: Page = () => (
  <Stage bg={BG}>
    <B x={180} y={427.5} w={1560} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          {"if an accessed data is not JsProxy & PyProxy, get/set is straightforward, same as the normal way in that language. Done by "}
          <a href="https://pyodide.org/en/stable/usage/type-conversions.html#type-translations" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            implicit conversion of Pyodide
          </a>
          {". "}
        </h3>
      </div>
    </B>
  </Stage>
);

// page 14
const P14: Page = () => (
  <Stage bg={BG}>
    <B x={684} y={33} w={552} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          {"JsProxy & PyProxy"}
        </h3>
      </div>
    </B>
    <B x={0} y={171} w={960} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          in Python: use JsProxy
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              get/set: obj dot notation (a.b) supported. Subscript x[y] on array/object
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  for-in on array
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"proxy.new(...) = "}
            <strong style={{ fontWeight: "700" }}>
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
            </strong>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              deep conversion (copy): to_py. e.g. JS array [1,2,3] to Python list [1,2,3]
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              pyodide.
              <a href="https://pyodide.org/en/stable/usage/api/python-api.html#pyodide.to_js" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                to_js
              </a>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"pyodide.create_proxy & destory()"}
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={960} y={171} w={960} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          in JavaScript: use PyProxy
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              get/set: obj dot notation (a.b) supported. Use proxyObj.get/set on list/dict
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  <span>
                    ​for-of on list
                  </span>
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            deep conversion (copy): toJs
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              pyodide.
              <a href="https://pyodide.org/en/stable/usage/api/js-api.html#pyodide.toPy" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                toPy
              </a>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                use destroy() to avoid memory leak
              </span>
            </p>
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
    <B x={353.25} y={892.5} w={1213.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"print(obj) & console.log(obj) will auto trigger to_py()/toJs()"}
        </p>
      </div>
    </B>
  </Stage>
);

// page 15
const P15: Page = () => (
  <Stage bg={BG}>
    <B x={525} y={39} w={870} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          Why PyProxy needs destroy()
        </h3>
      </div>
    </B>
    <B x={307.5} y={123} w={1237.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <blockquote style={{ fontStyle: "italic", marginBottom: "11.25px" }}>
          <p style={{ color: "rgb(36, 41, 47)", textAlign: "start", display: "inline" }}>
            <span style={{ color: "rgb(255, 255, 255)" }}>
              PyProxy needs the destroy method because even if all references to the PyProxy are removed, the PyProxy can hang around for a very long time because of the way the browser garbage collector work
            </span>
          </p>
        </blockquote>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginTop: "11.25px", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          {" "}
        </ol>
      </div>
    </B>
    <B x={212.25} y={512.25} w={855} h={448.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" test_fun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'test_fun'"}</span>{")\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// count + 1 for the memory "}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// in WebAssembly Python heap"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" list = test_fun()\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Python list in WASM memory is 1"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// even not use list anymore"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// need some way to decrease 1"}</span>{"\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Either"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 1. explictly call list.destory()"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// 2. Pyodide register destory() in FinalizationRegistr"}</span>{"\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// when Browser finally recycles it"}</span>{"\nlist.destory()\n"}</code>
        </pre>
      </div>
    </B>
    <B x={1186.88} y={512.25} w={539.25} h={301.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"test_fun"}</span>{"():"}</span>{"\n  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# count + 1, allocate memory "}</span>{"\n  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# in WebAssembly heap"}</span>{"\n  list_ = ["}<span>{"1"}</span>{","}<span>{"2"}</span>{","}<span>{"3"}</span>{"]   \n  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# count -1 when leaving this fun"}</span>{"\n  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" list_"}</code>
        </pre>
      </div>
    </B>
    <B x={962.25} y={423} w={900} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          Python
        </p>
      </div>
    </B>
    <B x={167.25} y={423} w={900} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          JavaScript
        </p>
      </div>
    </B>
    <B x={1645.13} y={560.25} w={81} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              +1
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={1645.13} y={678} w={81} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              -1
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={548.25} y={604.5} w={81} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              +1
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={411.75} y={902.25} w={81} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              -1
            </span>
          </strong>
        </p>
      </div>
    </B>
  </Stage>
);

// page 16
const P16: Page = () => (
  <Stage bg={BG}>
    <B x={132.38} y={230.25} w={824.25} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          JS code of round trip1:
        </p>
        <p style={{ textAlign: "left" }}>
          {"Python Object -> PyProxy in JS -> same Python Object"}
        </p>
      </div>
    </B>
    <B x={1057.5} y={108} w={819} h={471} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" pyProxyObj = pyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}>{"`\n    import sys\n    sys.version\n    class TestObject:\n        num = 10\n    def test_object_type(test_obj):\n        print(type(test_obj)) # <class 'TestObject'>\n        print(test_obj.num) # 10\n        if test_obj is obj:\n            print(\"same object\")\n    obj = TestObject()    \n    obj\n`"}</span>{");\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(pyProxyObj) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Proxy"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" testFun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"test_object_type\""}</span>{")\ntestFun(pyProxyObj)"}</code>
        </pre>
      </div>
    </B>
    <B x={1057.5} y={608.25} w={819} h={414} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" obj = {\n      "}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"num\""}</span>{": "}<span>{"20"}</span>{"\n  }\n  pyodide.runPython("}<span style={{ color: "rgb(166, 226, 46)" }}>{"`\n      def echo_obj(obj):\n          print(type(obj)) # <class 'pyodide.JsProxy'>\n          return obj    \n  `"}</span>{");\n  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" echoFun = pyodide.globals.get("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"echo_obj\""}</span>{")\n  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" obj2 = echoFun(obj);\n  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log(obj2) "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// {num: 20}"}</span>{"\n  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (obj2 == obj) {\n      "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"same object2\""}</span>{")\n  }"}</code>
        </pre>
      </div>
    </B>
    <B x={132.38} y={692.25} w={799.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          JS code of round trip2:
        </p>
        <p style={{ textAlign: "left" }}>
          {"Js Object -> JsProxy in Python -> same Js Object"}
        </p>
      </div>
    </B>
    <B x={120} y={33} w={570} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          Roundtrip of Proxy
        </h3>
      </div>
    </B>
  </Stage>
);

// page 17
const P17: Page = () => (
  <Stage bg={BG}>
    <B x={387} y={37.5} w={1192.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          {"JavaScript ArrayBuffer & Python Buffer "}
        </h3>
      </div>
    </B>
    <B x={174.75} y={216} w={1570.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <a href="https://pyodide.org/en/stable/usage/type-conversions.html#using-javascript-typed-arrays-from-python" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                Using JavaScript Typed Arrays from Python
              </a>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <a href="https://pyodide.org/en/stable/usage/type-conversions.html#using-python-buffer-objects-from-javascript" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                Using Python Buffer objects from JavaScript
              </a>
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  PyProxy.toJs (copy)​
                </p>
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      <strong style={{ fontWeight: "700" }}>
                        <span style={{ color: "rgb(255, 255, 0)" }}>
                          1920 x 4 x 1080
                        </span>
                      </strong>
                      <span>
                        : copying speed is not slow, maybe acceptable
                      </span>
                    </p>
                    <ul style={{ marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "circle", listStylePosition: "outside" }}>
                      <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                        <p style={{ marginBottom: "11.25px" }}>
                          <span>
                            ​
                          </span>
                          <em style={{ fontStyle: "italic" }}>
                            Typically the innermost dimension won’t matter for performance
                          </em>
                        </p>
                      </li>
                    </ul>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      <strong style={{ fontWeight: "700" }}>
                        <span style={{ color: "rgb(255, 255, 0)" }}>
                          1920 x 1080 x 4
                        </span>
                      </strong>
                      : copying this bitmap buffer is not fast, could use getBuffer)
                    </p>
                  </li>
                </ul>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  ​PyProxy.getBuffer (no copy, fast) !!
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  Accessing element: for-of or pyProxyObject.get()
                </p>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 18
const P18: Page = () => (
  <Stage bg={BG}>
    <B x={153} y={411} w={1614} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            Embedded Pydicom React Viewer
          </a>
        </h2>
      </div>
    </B>
  </Stage>
);

// page 19
const P19: Page = () => (
  <Stage bg={BG}>
    <B x={29.25} y={42} w={487.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          {"What is DICOM "}
        </h3>
      </div>
    </B>
    <B x={9} y={159} w={1911} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(238, 130, 238)" }}>
              D
            </span>
            {"igital "}
            <span style={{ color: "rgb(238, 130, 238)" }}>
              I
            </span>
            {"maging and "}
            <span style={{ color: "rgb(238, 130, 238)" }}>
              C
            </span>
            {"ommunications in "}
            <span style={{ color: "rgb(238, 130, 238)" }}>
              M
            </span>
            {"edicine, includes "}
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                {"file format (p10 image, video, "}
              </span>
              DICOM-ECG...
              <span>
                {") "}
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                network protocol (
              </span>
              ​
              <a href="https://en.wikipedia.org/wiki/Picture_archiving_and_communication_system" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                picture archiving and communication system
              </a>
              {" (PACS))"}
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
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
            </p>
          </li>
        </ul>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          Need to handle below DICOM tags about image:
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                ​transferSyntax: uncompressed, ​jpeg baseline, jpeg lossless ...
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              modality: CT, MR, CR (x-ray), US...
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              photometric: MONOCHROME1/2, RGB, YBR_FULL, PALETTE...
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <a href="http://dicom.nema.org/dicom/2013/output/chtml/part04/sect_N.2.html" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                transforms
              </a>
              {" / LUT:  VOI (e.g. window center + window width (level), Modality, Palette ..."}
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              bits_allocated, bits_stored, pixel_representation
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              planar. 0: RGBRGBRGB..., 1:RRR...GGG...BBB...
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={804} y={982.5} w={996} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(255, 140, 0)" }}>
              {"So many => We need a good Parser library"}
            </span>
          </strong>
        </p>
      </div>
    </B>
  </Stage>
);

// page 20
const P20: Page = () => (
  <Stage bg={BG}>
    <B x={130.5} y={40.5} w={270} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          Features
        </h3>
      </div>
    </B>
    <B x={111} y={117} w={1728.75} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              View online DICOM files by clicking DICOM urls
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              View offline DICOM by dragging files onto Chrome, or use built-in file browser to select files.
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              In terminal, use https://www.npmjs.com/package/cli-open-dicom-with-chrome to open DICOM files via this extension.
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Shortcut (ctrl+u/cmd+u) to open extension viewer page. Or click extension icon.
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Support adjustable window center mode.
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"Support multi-frame, "}
              <span>
                {"uncompressed, "}
              </span>
              {"RGB & JPEG DICOM files"}
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Support different plane views mode
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Show basic DICOM information
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"Web & Chrome extension"}
            </p>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 21
const P21: Page = () => (
  <Stage bg={BG}>
    <B x={94.71} y={733.5} w={690.79} h={326.25} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_f23ec38c8d} alt="" style={{ position: "absolute", left: -72, top: 0, width: 835.5, height: 327, maxWidth: "none" }} />
      </div>
    </B>
    <B x={9} y={153.46} w={506.52} h={454.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_a7a7e06255} alt="" style={{ position: "absolute", left: 0, top: 0, width: 506.51, height: 454.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={666.56} y={153.46} w={512.27} h={454.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_504d43092f} alt="" style={{ position: "absolute", left: -10.5, top: 0, width: 532.5, height: 454.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={392.11} y={15.46} w={999.89} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(238, 130, 238)" }}>
              Adjust window
            </span>
          </strong>
        </p>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(238, 130, 238)" }}>
              center/ width via mouse move, 20~30+ fps
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={0} y={659.25} w={976.2} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(238, 130, 238)" }}>
              3 plane views, use slider to switch sections
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={40.5} y={27.46} w={283.5} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            <span style={{ color: "rgb(238, 130, 238)" }}>
              Show Information
            </span>
          </strong>
        </p>
      </div>
    </B>
    <B x={1178.82} y={408} w={729.87} h={672} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <video src={vid_ec3b2ff65d} controls playsInline preload="metadata" poster={img_8ba78af243} style={{ verticalAlign: "top", display: "inline-block", overflow: "clip", width: "100%", height: "100%" }} />
      </div>
    </B>
    <B x={1402} y={336} w={283.5} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <strong style={{ fontWeight: "700" }}>
            Demo Video
          </strong>
        </p>
      </div>
    </B>
  </Stage>
);

// page 22
const P22: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={228.75} w={1320} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"In TypeScript, load Pyodide and dicom_parser.py to get "}
              <strong style={{ fontWeight: "700" }}>
                <span style={{ color: "rgb(86, 156, 214)" }}>
                  class
                </span>
                {" "}
              </strong>
              <span style={{ color: "rgb(78, 201, 176)" }}>
                <strong style={{ fontWeight: "700" }}>
                  PyodideDicom
                </strong>
                {" "}
              </span>
              <span>
                constructor function
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Read local files / fetch online files
            </p>
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"In TypeScript, call "}
              <strong style={{ fontWeight: "700" }}>
                <span style={{ color: "rgb(78, 201, 176)" }}>
                  {"PyodideDicom(buffer, buffer_list, "}
                </span>
                <span style={{ color: "rgb(255, 215, 0)" }}>
                  jpegDecoder
                </span>
              </strong>
              <span style={{ color: "rgb(78, 201, 176)" }}>
                <strong style={{ fontWeight: "700" }}>
                  )
                </strong>
                {" "}
              </span>
              {"and store the returned PyProxy object, in "}
              <strong style={{ fontWeight: "700" }}>
                __init__
              </strong>
              , do
            </p>
            <ol style={{ marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "decimal", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"parse & store basic DICOM info. and pixel_data"}
                </p>
              </li>
              <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"use NumPy to do calculations and store results to "}
                  <strong style={{ fontWeight: "700" }}>
                    RGBA_1D_ndarray
                  </strong>
                </p>
              </li>
            </ol>
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              In TypeScript, access pyodideDicomObj (PyProxy) attributes to show DICOM info. and draw on Canvas.
            </p>
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              In TypeScript, reuse pyodideDicomObj (PyProxy) object for re-rendering
            </p>
          </li>
        </ol>
      </div>
    </B>
    <B x={49.5} y={15} w={750} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"Implementation "}
        </h2>
      </div>
    </B>
    <B x={49.5} y={145.75} w={1150.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.5px solid rgb(255, 255, 255)", borderRight: "1.5px solid rgb(255, 255, 255)", borderBottom: "1.5px solid rgb(255, 255, 255)", borderLeft: "1.5px solid rgb(255, 255, 255)", position: "relative", width: "100%" }}>
        <p>
          {"Use TypeScript React app & Python type annotations"}
        </p>
      </div>
    </B>
    <B x={1320} y={126} w={597.55} h={901.2} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_8d49ec8d1e} alt="" style={{ position: "absolute", left: 0, top: 0, width: 597.54, height: 901.2, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 23
const P23: Page = () => (
  <Stage bg={BG}>
    <B x={166.5} y={15} w={1659} h={390} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.5px solid rgb(74, 134, 232)", borderRight: "1.5px solid rgb(74, 134, 232)", borderBottom: "1.5px solid rgb(74, 134, 232)", borderLeft: "1.5px solid rgb(74, 134, 232)", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" jpegDecoder = {\n  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// baseline, jpeg2000, jpegls and this"}</span>{"\n  lossless: "}<span>{"("}<span>{"bytes: PyProxyBuffer"}</span>{") =>"}</span>{" {\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = bytes.getBuffer() "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// PyBufferData"}</span>{"\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoder = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" jpegLossless.lossless.Decoder();\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" data = buffer.data; "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Uint8Array"}</span>{"\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoded = decoder.decode(data, data.byteOffset, data.byteLength);\n    buffer.release()\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" decoded.buffer "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ArrayBuffer"}</span>{"\n  },\n}\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" dicomObj = PyodideDicom(buffer, bufferList, jpegDecoder)"}</code>
        </pre>
      </div>
    </B>
    <B x={166.5} y={405} w={1659} h={666} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.5px solid rgb(61, 133, 198)", borderRight: "1.5px solid rgb(61, 133, 198)", borderBottom: "1.5px solid rgb(61, 133, 198)", borderLeft: "1.5px solid rgb(61, 133, 198)", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"@dataclass"}</span>{"\n"}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(255, 255, 255)" }}>{"PyodideDicom"}</span>{":"}</span>{"\n    jpeg_decoder: Any = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"None"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# JsProxy"}</span>{"\n    final_rgba_1d_ndarray: Optional[np.ndarray] = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"None"}</span>{"\n    "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"__init__"}</span>{"("}<span>{"\n        self,\n        buffer: Any = None, "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# JSProxy of JS ArrayBuffer"}</span>{"\n        buffer_list: Any = None,\n        jpeg_decoder: Any = None, \n    "}</span>{"):"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# step1: buffer.to_py() result in memoryview, ds is DICOM object"}</span>{"\n    \tds = self.get_pydicom_dataset_from_js_buffer(buffer.to_py()) \n        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# setp2: do some pydicom parsing, after that, we call below function    "}</span>{"\n        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# step3: calling self.render_frame_to_rgba_1d() which will call below method initailly"}</span>{"\n    "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"decompress_compressed_data"}</span>{"("}<span>{"self, dicom_pixel_data: bytes"}</span>{"):"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# dicom file's pixel_data"}</span>{"\n        jsobj = pyodide.create_proxy(dicom_pixel_data)\n        uncompressed_jsproxy = jpeg_decoder.lossless( "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# ArrayBuffer's JsProxy"}</span>{"\n            jsobj,\n        )\n        jsobj.destroy()\n        uncompressed = uncompressed_jsproxy.to_py() "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# memoryview "}</span>{"\n        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"## .. skip the code using DICOM tags to detect it is uint16/int16/int8/uint8"}</span>{"\n        image: np.ndarray = np.frombuffer(uncompressed, dtype=np.uint16) "}</code>
        </pre>
      </div>
    </B>
    <B x={490.5} y={285} w={1356} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            Flow 3: instantiate
          </span>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            {" Python class with injected JS decoder object"}
          </span>
        </p>
      </div>
    </B>
    <B x={1357.5} y={25.5} w={294} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          In Typescirpt
        </p>
      </div>
    </B>
    <B x={1357.5} y={456} w={294} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          In Python
        </p>
      </div>
    </B>
  </Stage>
);

// page 24
const P24: Page = () => (
  <Stage bg={BG}>
    <B x={51} y={151.5} w={1821} h={904.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"render_frame_to_rgba_1d"}</span>{"():"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# total: 0.09 ~ 0.009s "}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# do"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 1. compressed jpeg: decompress & apply_modality_lut ~ 0.05. uncompressed: already uses apply_modality_lut before"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2. get ndarray min/max"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 3. inverse color for MONOCHROME1 case"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 4  if window center/width mode: apply np.clip"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 5. normalization to canvas 0~255, either use window center & width as min/max or original min/max"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 6. convert to rgba_1d_image_array, cases:"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    1. rgb_image1d: reshape to rgb_image2d first (~0.03s), then use 2. "}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#       using np.insert approach is 2~3 times slower"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    2. rgb_image2d: similar to 3. just np.dstack((image2d, alpha)) different "}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    3. grey_image2d #### 0.002s"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"#    4. grey_image1d which use 3. function"}</span>{"\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"# case 3 "}</span>{"\n"}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"flatten_grey_image_to_rgba_1d_image_array"}</span>{"("}<span>{"self, image: np.ndarray"}</span>{"):"}</span>{"\n    alpha = np.full(image.shape, "}<span>{"255"}</span>{")\n    stacked = np.dstack((image, image, image, alpha))\n    image = stacked.flatten()\n    image = image.astype("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"uint8\""}</span>{")\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" image \n    \n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"# old slow way of case 3"}</span>{"\n"}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"def"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"flatten_grey_image2d_to_rgba_1d_image_array_iterate_ndarray_way"}</span>{"():"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"# 2d -> 1d -> 1d *4 (each array value -copy-> R+G+B+A)    "}</span>{"\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" i_row "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"in"}</span>{" range("}<span>{"0"}</span>{", height):\n        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" j_col "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"in"}</span>{" range("}<span>{"0"}</span>{", width):"}</code>
        </pre>
      </div>
    </B>
    <B x={109.5} y={43.5} w={1242} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          Flow 3-2 use NumPy and its Performance
        </h3>
      </div>
    </B>
    <B x={317.25} y={442.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="565.5" height="1.5" viewBox="0 0 377 1" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#f1c232" strokeWidth="2" d="M0 0 L377 0" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L377 0" />
        </svg>
      </div>
    </B>
    <B x={840} y={471.75} w={981} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(221, 160, 221)", textAlign: "left" }}>
            NumPy efficient usage VS NumPy slow usage
          </span>
        </p>
      </div>
    </B>
    <B x={480} y={741.75} w={1249.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(221, 160, 221)", textAlign: "left" }}>
            NumPy efficient usage VS NumPy ndarray iteration usage
          </span>
        </p>
      </div>
    </B>
    <B x={793.5} y={246} w={558} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(221, 160, 221)", textAlign: "left" }}>
            DICOM visualization flow
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 25
const P25: Page = () => (
  <Stage bg={BG}>
    <B x={150} y={273} w={1620} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <span style={{ color: "rgb(221, 160, 221)", textAlign: "left" }}>
            {"Speed test: NumPy efficient usage VS NumPy ndarray iteration usage, "}
          </span>
        </p>
        <p style={{ marginBottom: "11.25px" }}>
          {"using "}
          <span style={{ textAlign: "start" }}>
            {"OT-MONO2-8-hip.dcm on "}
            <a href="https://barre.dev/medical/samples/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              https://barre.dev/medical/samples/
            </a>
            .
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"numpy + efficient usage (np.dstack) in "}
              <strong style={{ fontWeight: "700" }}>
                <span style={{ color: "rgb(255, 255, 0)" }}>
                  Pyodide
                </span>
              </strong>
              {" (0.02s) "}
            </span>
            <span>
              {">"}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                {"numpy.ndarray + manual iteration calculation in "}
              </span>
              <strong style={{ fontWeight: "700" }}>
                <span style={{ color: "rgb(255, 255, 0)" }}>
                  local python
                </span>
              </strong>
              <span>
                {" (0.65s)"}
              </span>
              {" >>"}
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              {"numpy.ndarray + manual iteration calculation in "}
              <strong style={{ fontWeight: "700" }}>
                <span style={{ color: "rgb(255, 255, 0)" }}>
                  Pyodide
                </span>
              </strong>
              . (4s)
            </p>
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
  </Stage>
);

// page 26
const P26: Page = () => (
  <Stage bg={BG}>
    <B x={120} y={37.5} w={1764} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          {"Flow 4: After instantiating, use Python object in TypeScript "}
        </h3>
      </div>
    </B>
    <B x={240} y={276} w={1440} h={562.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"/* get PyProxy obj of a PyodideDicom Python instance */"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" image = PyodideDicom(buffer, bufferList, decompressJPEG)\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"/* directly access Python object's attributes */"}</span>{"\nsetModality(image.modality)\n\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"/* get ndarray as canvas suitable data */"}</span>{" \n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// image.final_rgba_1d_ndarray <- will leak: pyodide/pyodide#1853. Fixed in main branch."}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ndarray = image.get_rgba_1d_ndarray() \n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = (ndarray "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" PyProxyBuffer).getBuffer("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"u8clamped\""}</span>{"); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// PyBufferData"}</span>{"\n(ndarray "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" PyProxyBuffer).destroy();\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" uncompressedData = buffer.data "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Uint8ClampedArray"}</span>{"\nbuffer.release()\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// draw on canvas"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" imgData = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" ImageData(uncompressedData, image.width, image.height);\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ctx = c.getContext("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"2d\""}</span>{");\nctx.putImageData(imgData, "}<span>{"0"}</span>{", "}<span>{"0"}</span>{");"}</code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 27
const P27: Page = () => (
  <Stage bg={BG}>
    <B x={135} y={324} w={1566} h={406.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(117, 113, 94)" }}>{"/* adjust windoe center/width & ask Python to update its ndarray */"}</span>{"\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// case1"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ndarray = image.render_frame_to_rgba_1d(newWindowCenter, newWindowWidth)\n\n"}<span style={{ color: "rgb(117, 113, 94)" }}>{"// case2"}</span>{"\n"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" ax_ndarray = image.render_axial_view.callKwargs({\n  normalize_window_center: newWindowCenter, normalize_window_width: newWindowWidth\n});"}</code>
        </pre>
      </div>
    </B>
    <B x={1011.21} y={471} w={617.58} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 215, 0)" }}>
            to Python Keyword argument
          </span>
        </p>
      </div>
    </B>
    <B x={759.75} y={527.25} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="160.18" height="1.5" viewBox="0 0 106.78503487634745 1" style={{ overflow: 'visible', display: 'block' }}>
          <line stroke="rgba(0,0,0,0)" strokeWidth="15" x1="0" y1="0" x2="106.78503487634745" y2="0" />
          <line stroke="#f1c232" strokeWidth="2" x1="0" y1="0" x2="106.78503487634745" y2="0" />
        </svg>
      </div>
    </B>
    <B x={120} y={39} w={1495.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          Flow 5: reuse PyProxy object to do re-rendering in TypeScript
        </h3>
      </div>
    </B>
  </Stage>
);

// page 28
const P28: Page = () => (
  <Stage bg={BG}>
    <B x={180} y={126} w={1581} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          An experiment code about my Python code calls JSProxy of a JS function, and pass bytes as PyProxy. In JS function, for-of is working since it is iterable.
        </h3>
      </div>
    </B>
    <B x={180} y={381} w={1560} h={577.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decompressJPEG = {\n  lossless: "}<span>{"("}<span>{"bytes: PyProxyBuffer"}</span>{") =>"}</span>{" {\t\n    "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"first byte:\""}</span>{", bytes["}<span>{"0"}</span>{"], bytes.get("}<span>{"0"}</span>{")); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// undefined, 255"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/* PyProxyBuffer of Python \"bytes\" can be accessable via get & for-of in JavaScript\n       so the below decoder function is working, although the function requires a ArrayBuffer parameter\n       the reason is that it willy iterates each byte to ocpy internally (if only one argument)*/"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// slow way: copy"}</span>{"\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// const decoded = decoder.decode(bytes); !!!!!!!!"}</span>{"\n\n    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// fast way: no copy"}</span>{"\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" buffer = bytes.getBuffer()\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoder = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" jpegLossless.lossless.Decoder();\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" data = buffer.data;\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" decoded = decoder.decode(data, data.byteOffset, data.byteLength); \n    buffer.release()\n    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" decoded.buffer\n  },\n}"}</code>
        </pre>
      </div>
    </B>
    <B x={109.5} y={15} w={825} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"Usage notes & tips"}
        </h2>
      </div>
    </B>
  </Stage>
);

// page 29
const P29: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={120} w={1843.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            Pyodide may affect Web UI thread updating due to the invoked long CPU calculation loading or frequent call
          </span>
        </h3>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <span>
                Even if the Python part only consumes some milliseconds, but it may still affect UI event update FPS. The FPS is Ok when the mouse moves + Python + canvas rerender. But the FPS of DICOM viewer obviously decreases if Chrome console is opened (since it uses UI main thread too)
              </span>
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={0} y={598.5} w={1843.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          {"Solution: Web workers!  But Keep in mind: "}
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"no web worker: FPS may become low in some cases but no serious UI update delay happens. "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"web worker: Better Performance. But it may result in a part of UI being updated on time but the other part will be enqueued and delayed more and more (e.g. 5s) as time pass if your request calculation is more than the performance bottleneck. "}
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"Apply some throttle on main/worker "}
                <span>
                  {"thread to drop if need. See "}
                  <a href="https://www.npmjs.com/package/d4c-queue" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                    d4c-queue
                  </a>
                </span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 30
const P30: Page = () => (
  <Stage bg={BG}>
    <B x={148.5} y={353.25} w={1623} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          Summary: three tips to use Pyodide
        </h2>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"REPL like Jupyter. "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"A group of functions, usually stateless. "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Define a Main Class and instantiate in JavaScript, for resuing and keeping internal states, like a program. "}
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 31
const P31: Page = () => (
  <Stage bg={BG}>
    <B x={355.5} y={916.21} w={1209} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "112.5px", lineHeight: "146.25px", fontWeight: "400" }}>
          {"Thank you! Q & A"}
        </h1>
      </div>
    </B>
    <B x={510} y={18} w={900} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          Conclusion
        </h2>
      </div>
    </B>
    <B x={0} y={129} w={1920} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              Pyodide might be useful and please evaluate if it fits your requirements.
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"It's a good community. I've submitted PRs, issues and been involved in discussions. Possible enhancements: debugger, module system, loading time, OpenCV, documentation, etc. "}
                </p>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.25px" }}>
              <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                Embedded Pydicom React Viewer
              </a>
              {" welcome contributions too.  "}
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  {"new "}
                  <a href="https://chrome.google.com/webstore/detail/dicom-image-viewer/ehppmcooahfnlfhhcflpkcjmonkoindc" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                    Chrome extension
                  </a>
                  {" is published, bundle with Pyodide core 20Mb + NumPy 10MB."}
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"To enhance the UX experience of waiting for Pyodide loading, use "}
                <a href="https://github.com/grimmer0125/d4c-queue" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                  d4c-queue
                </a>
                {" to allow loading Pyodide, dragging files (reading files & using Pyodide) running at the same time (partial concurrency and partial enqueue await functions)."}
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={846.7} y={741.38} w={306.11} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          grimmer0125
        </p>
      </div>
    </B>
    <B x={771.8} y={739.5} w={62.25} h={62.25} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_a2fb49a8b6} alt="" style={{ position: "absolute", left: 0, top: 0, width: 62.25, height: 62.25, maxWidth: "none" }} />
      </div>
    </B>
    <B x={767.2} y={832.1} w={79.5} h={67.61} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_8f8502b777} alt="" style={{ position: "absolute", left: 0, top: 0, width: 79.5, height: 67.59, maxWidth: "none" }} />
      </div>
    </B>
    <B x={846.7} y={836.66} w={306.11} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          tckang
        </p>
      </div>
    </B>
  </Stage>
);

export const meta: SlideMeta = {
  title: "PyCon APAC 2021 · Pyodide DICOM",
  createdAt: "2021-10-21T00:00:00.000Z",
};

export default [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P26, P27, P28, P29, P30, P31] satisfies Page[];
