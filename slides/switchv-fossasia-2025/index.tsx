// Migrated from slides.com (SwitchV: Streamlining Developer Workflow with an Open Source VS Code Launcher), generated from its offline export.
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
import img_399665b40e from './assets/399665b40e4c84bfbe96d2cd6b76ad0e.png';
import img_beae5543a6 from './assets/beae5543a62af94cc7f64a3bdb7926ad.png';
import img_8ed23f6e15 from './assets/8ed23f6e1575dca299bfb7dc131ad183.png';
import img_011d9c6aed from './assets/011d9c6aed72a7b110b1ead1cc4e199d.png';
import img_87784954b7 from './assets/87784954b77c242b8ec45e20393ab1cf.png';
import img_d12880c2d9 from './assets/d12880c2d9633691c23718b79af41fd8.png';
import img_e8465ba3fa from './assets/e8465ba3fa520ad31c0994fa35dbd759.png';
import img_0475cc95e7 from './assets/0475cc95e7ed7750df048a0ebf09a32c.png';
import img_459901c2eb from './assets/459901c2ebed5e30bac876c463ffd2ef.png';
import img_19a35fbeb9 from './assets/19a35fbeb940db73d97cd0ed5114dc58.png';
import img_cca915a4a5 from './assets/cca915a4a5a7675a123e8371c2649a69.png';
import img_8c4ea4d967 from './assets/8c4ea4d96767fe435614cb953c5032a4.png';
import img_e3c94cff53 from './assets/e3c94cff536bddc7a3cfc69a9766027a.png';
import img_cffbcc2d05 from './assets/cffbcc2d058238313c3e9eeb2e17232d.png';
import img_212d426b4e from './assets/212d426b4e8f53f1437bafb918f05538.png';
import img_1c57544afd from './assets/1c57544afd94dc3a911520b652870aba.png';
import img_30f4ce7dfa from './assets/30f4ce7dfa7ba1e96db464f668934e4b.png';
import img_3cf6fbc755 from './assets/3cf6fbc7552704ee030ed0bb6d8ad5c2.png';

const FONT_STYLE_ID = 'osd-fonts-switchv-fossasia-2025';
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
    <B x={105.29} y={171} w={1710.02} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          SwitchV: Streamlining Developer Workflow with an Open Source VS Code Launcher
        </h2>
      </div>
    </B>
    <B x={326.88} y={631.37} w={1266.25} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          Grimmer Kang @Taiwan | Fireflies.AI
        </p>
        <p style={{ marginBottom: "11.25px" }}>
          2025.03 @FOSSASIA Summit 2025
        </p>
        <p>
          <span>
            {"GitHub repo: "}
          </span>
          <a href="https://github.com/grimmerk/codev" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            <span style={{ color: "rgb(255, 255, 255)" }}>
              grimmerk/
            </span>
          </a>
          <a href="https://github.com/grimmerk/codev" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            switchv
          </a>
        </p>
      </div>
    </B>
    <B x={1465.8} y={584.12} w={292.5} h={292.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_399665b40e} alt="" style={{ position: "absolute", left: 0, top: 0, width: 292.5, height: 292.5, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 2
const P02: Page = () => (
  <Stage bg={BG}>
    <B x={59.25} y={216} w={1801.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            🚀 Features
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              <strong style={{ fontWeight: "700" }}>
                Instant project switching:
              </strong>
            </span>
            {" Quickly launch the right VS Code window ("}
            <a href="https://apps.apple.com/us/app/switchv/id1663612397" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
              macOS app
            </a>
            ).
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              <strong style={{ fontWeight: "700" }}>
                AI integration (alpha):
              </strong>
            </span>
            {" CodeV powered by Anthropic API "}
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                No subscription limits, bring your own API key
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Easily customizable prompts and behavior
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <span>
                  <strong style={{ fontWeight: "700" }}>
                    Privacy first:
                  </strong>
                </span>
                {" Manage your data locally and privately"}
              </li>
            </ul>
          </li>
        </ul>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            🛠 Technical Learnings
          </strong>
        </p>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          {"    •    Building Spotlight-like apps with Electron framework"}
        </p>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          {"    •    Publishing Electron apps to the macOS App Store"}
        </p>
        <p style={{ textAlign: "left" }}>
          {"    •    Integrating LLM APIs into desktop applications"}
        </p>
      </div>
    </B>
    <B x={104.99} y={58.5} w={1710.02} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "112.5px", lineHeight: "146.25px", fontWeight: "400" }}>
          {"Agenda "}
        </h1>
      </div>
    </B>
  </Stage>
);

// page 3
const P03: Page = () => (
  <Stage bg={BG}>
    <B x={96} y={79.5} w={768} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          Problem 1
        </h2>
      </div>
    </B>
    <B x={57} y={258} w={876} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          You are switching to another project in VS Code. How?
        </p>
        <ul style={{ marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Use built-in open recent UI (via ctrl+r) "}
            <span style={{ color: "rgb(255, 140, 0)", textAlign: "center" }}>
              Too Small !!
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Use ⌘+~ to navigate to the previous one? "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              What if it is not opened now
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={1080} y={79.5} w={768} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          Problem 2
        </h2>
      </div>
    </B>
    <B x={1080} y={258} w={831} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "left", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          {"You are launching some VS Code project folder when VS Code is not launched. "}
        </p>
        <ul style={{ marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"use terminal? "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              You need to remember and type correctly and quickly
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"move your cursor on VS Code to show the open recent list? "}
            <span style={{ color: "rgb(255, 140, 0)", textAlign: "center" }}>
              Too Slow!!
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={22.11} y={764.85} w={1057.89} h={198.3} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_beae5543a6} alt="" style={{ position: "absolute", left: -31.5, top: 0, width: 1120.5, height: 198, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 4
const P04: Page = () => (
  <Stage bg={BG}>
    <B x={236.63} y={49.5} w={1206.75} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"Solution: Just press "}
          <span style={{ textAlign: "left" }}>
            ⌘
          </span>
          <span>
            {" + Ctrl + R"}
          </span>
          {" to quickly launch the SwitchV launcher."}
        </p>
      </div>
    </B>
    <B x={840} y={196.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="1.5" height="88.5" viewBox="0 0 1 59" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L0 57" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 52.248 L 0 58.248 L -6 52.248 L 0 58.248" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L0 59" />
        </svg>
      </div>
    </B>
    <B x={843} y={204.75} w={234} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 255, 0)" }}>
            Instanly
          </span>
        </p>
      </div>
    </B>
    <B x={1379.09} y={296.25} w={540.91} h={381} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_8ed23f6e15} alt="" style={{ position: "absolute", left: 0, top: 0, width: 540.89, height: 381, maxWidth: "none" }} />
      </div>
    </B>
    <B x={325.5} y={512.25} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="57" height="17.25" viewBox="0 0 38 11.5" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M38 11.5 L1.914 0.579" />
          <path stroke="#ffe599" strokeWidth="2" d="M 4.725 7.698 L 0.72 0.218 L 8.2 -3.787 L 0.72 0.218" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M38 11.5 L0 0" />
        </svg>
      </div>
    </B>
    <B x={12} y={306} w={348} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            Recent Opened list, order by time, item could be outside working directory
          </span>
        </p>
      </div>
    </B>
    <B x={796.5} y={601.5} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="853.04" height="180" viewBox="0 0 568.6960000000001 120" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 120 L566.739 0.413" />
          <path stroke="#ffe599" strokeWidth="2" d="M 560.851 -4.477 L 567.96 0.155 L 563.328 7.265 L 567.96 0.155" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 120 L568.696 0" />
        </svg>
      </div>
    </B>
    <B x={403.75} y={301.8} w={895.11} h={670.2} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_011d9c6aed} alt="" style={{ position: "absolute", left: 0, top: 0, width: 895.1, height: 670.2, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1333.5} y={691.5} w={357} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          Preload list
        </p>
      </div>
    </B>
    <B x={1468.5} y={59.2} w={183} h={48.8} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_87784954b7} alt="" style={{ position: "absolute", left: 0, top: 0, width: 183, height: 48.8, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1358.09} y={127.5} w={513.72} z={20}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "22.5px", lineHeight: "29.25px" }}>
            Menu bar icon, clicking it would app SwitchV too
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 5
const P05: Page = () => (
  <Stage bg={BG}>
    <B x={104.2} y={12} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"Technical implementation "}
        </h2>
      </div>
    </B>
    <B x={63.75} y={117} w={512.25} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p>
          VS Code extension
        </p>
      </div>
    </B>
    <B x={1062} y={108} w={540} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p>
          <span>
            {"Electron UI renderer process - "}
          </span>
          Chromium
        </p>
      </div>
    </B>
    <B x={1083.75} y={506.25} w={622.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          <span>
            Electron main process
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"managing app lifecycle "}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"Node.js, "}
            </span>
            Electron C++ runtime
          </li>
        </ul>
      </div>
    </B>
    <B x={351.75} y={175.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="488.25" height="373.5" viewBox="0 0 325.5 249" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L323.911 247.785" />
          <path stroke="#ffe599" strokeWidth="2" d="M 323.783 240.132 L 324.903 248.543 L 316.492 249.663 L 324.903 248.543" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L325.5 249" />
        </svg>
      </div>
    </B>
    <B x={69} y={490.5} w={507} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p>
          VS Code
        </p>
      </div>
    </B>
    <B x={345.75} y={175.5} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="1.5" height="315" viewBox="0 0 1 210" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 210 L0 2" />
          <path stroke="#ffe599" strokeWidth="2" d="M -6 6.752 L 0 0.752 L 6 6.752 L 0 0.752" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 210 L0 0" />
        </svg>
      </div>
    </B>
    <B x={14.25} y={268.5} w={319.5} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span>
            listening opened window event
          </span>
        </p>
      </div>
    </B>
    <B x={448.5} y={207} w={513} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          Send opened window record to to NestJS server in main process of SwitchV app
        </p>
      </div>
    </B>
    <B x={483.75} y={587.25} w={600} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p>
          {"NestJS using Prisma to save info. to sqlite "}
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            (preference, recent open window path)
          </span>
        </p>
      </div>
    </B>
    <B x={1187.25} y={249} z={20}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="1.5" height="245.25" viewBox="0 0 1 163.5" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 2 L0 161.5" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 6.752 L 0 0.752 L -6 6.752 L 0 0.752" strokeLinecap="round" strokeLinejoin="round" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 156.748 L 0 162.748 L -6 156.748 L 0 162.748" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L0 163.5" />
        </svg>
      </div>
    </B>
    <B x={1165.5} y={303.75} w={478.5} z={21}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          IPC (shared memory based)
        </p>
      </div>
    </B>
    <B x={872.25} y={108} w={190.5} z={22}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p>
          React UI
        </p>
      </div>
    </B>
    <B x={1633.5} y={108} w={270} z={23}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", backgroundColor: "rgb(103, 78, 167)", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          {"OS Native "}
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            UI
          </span>
        </p>
        <p>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            /API: Menu bar
          </span>
        </p>
      </div>
    </B>
    <B x={1674} y={244.5} z={24}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="1.5" height="246" viewBox="0 0 1 164" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 2 L0 162" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 6.752 L 0 0.752 L -6 6.752 L 0 0.752" strokeLinecap="round" strokeLinejoin="round" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 157.248 L 0 163.248 L -6 157.248 L 0 163.248" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L0 164" />
        </svg>
      </div>
    </B>
    <B x={0} y={756} w={1840.5} z={25}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          When invoking the shortcut, react app request the list from server in electron,
          <br />
          {" When clicking one project item,"}
        </p>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginTop: "11.25px", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"react app -ipc-> main process"}
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"use child_process' "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              exec(
            </span>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              {"`"}
            </span>
            <span style={{ color: "rgb(206, 145, 120)" }}>
              open code://file/
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {"${"}
            </span>
            <span style={{ color: "rgb(79, 193, 255)" }}>
              path
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {"}"}
            </span>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              {"`"}
            </span>
            <span style={{ color: "rgb(255, 140, 0)" }}>
              )
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {" "}
            </span>
            or
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {" "}
            </span>
            <span style={{ color: "rgb(255, 140, 0)" }}>
              {"exec(`"}
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              <span style={{ color: "rgb(206, 145, 120)" }}>
                {"open -b "}
              </span>
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {"${"}
            </span>
            bundleId
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {"} ${"}
            </span>
            <span style={{ color: "rgb(79, 193, 255)" }}>
              path
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {"}"}
            </span>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              {"`"}
            </span>
            <span style={{ color: "rgb(255, 140, 0)" }}>
              )
            </span>
            <span style={{ color: "rgb(86, 156, 214)" }}>
              {" "}
            </span>
            to open VS Code
          </li>
        </ol>
      </div>
    </B>
    <B x={890.11} y={230.94} z={26}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="236.07" height="321.48" viewBox="0 0 157.377 214.323" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M157.377 0 L1.184 212.711" />
          <path stroke="#ffe599" strokeWidth="2" d="M 8.832 212.432 L 0.445 213.717 L -0.84 205.33 L 0.445 213.717" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M157.377 0 L0 214.323" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 6
const P06: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={82.5} w={1084.5} h={996} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}><span>{"/** webpack.main.config.ts : entry: './src/main.ts' "}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** main.ts: using electron\": 29.4.6 */"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" { app, BrowserWindow, ipcMain, Tray, Menu } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'electron'"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// window (Chromium)"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" createSwitcherWindow = (): "}<span><span>{"BrowserWindow"}</span>{" =>"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"window"}</span>{" = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" BrowserWindow({"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    height: "}<span>{"600"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    width: "}<span>{"800"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"    webPreferences: {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// webpack entry, inject by forge"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"      preload: SWITCHER_WINDOW_PRELOAD_WEBPACK_ENTRY, "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"      devTools: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"true"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"    },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"  });"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"};  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// app"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"app.dock.hide();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"app.once("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'before-quit'"}</span>{", "}<span><span>{"()"}</span>{" =>"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// clean up resources"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"});"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// macOS menu bar  "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" TrayGenerator {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tray = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" Tray(icon); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// in some method"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" menu = { "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/* */"}</span>{" }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"28"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tray.popUpContextMenu(Menu.buildFromTemplate(menu));"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"29"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"30"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"31"}</span>{"("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"32"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" app.whenReady(); "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// equivalent to old  app.on('ready)"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"33"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// some setup, e.g. createSwitcherWindow(), new TrayGenerator "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"34"}</span>{"})();  "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1093.13} y={756} w={818.25} h={324} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}><span>{"/** webpack.renderer.config.ts: "}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{" * some normal webpack compile setting */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** switcher-renderer.ts content: */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'./switcher-ui'"}</span>{"; "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** switcher-ui.tsx (react app) */"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" { FC, useCallback, useEffect, useRef, useState } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'react'"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// ..."}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1101.75} y={149.25} w={801} h={501} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" config: ForgeConfig = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  plugins: ["}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"   "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" WebpackPlugin({"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// from webpack.main.config.ts"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    mainConfig: mainConfig"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// from webpack.renderer.config.ts"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    renderer: rendererConfig,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    entryPoints: ["}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"          {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"            html: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'./src/switcher.html'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"            js: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'./src/switcher-renderer.ts'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"            name: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'switcher_window'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"            preload: {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"              js: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'./src/preload.ts'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"            },"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={431.25} y={13.5} w={222} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          main.ts
        </p>
      </div>
    </B>
    <B x={1080} y={20.25} w={801} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          forge.config.ts
        </p>
        <p>
          (Electron Forge all-in-one tool)
        </p>
      </div>
    </B>
    <B x={1101.75} y={674.25} w={813} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          UI entry files
        </p>
      </div>
    </B>
  </Stage>
);

// page 7
const P07: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={0} w={1906.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          IPC (
          <span style={{ textAlign: "left" }}>
            Inter-process communication)
          </span>
        </h2>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          {"renderer -> main"}
        </h2>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"main-> renderer"}
        </h2>
      </div>
    </B>
    <B x={42} y={367.5} w={1836} h={690} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// preload.ts where we set up IPC events"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"contextBridge.exposeInMainWorld("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'electronAPI'"}</span>{", {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// react -> main.ts "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// swithcer-ui.tsx: in popup event handler, calls"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//    (window as any).electronAPI.openFolderSelector()"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// main.ts: register  "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//    ipcMain.on('open-folder-selector', async (event) => {"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//    const result = await dialog.showOpenDialog({ "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  openFolderSelector: "}<span><span>{"()"}</span>{" =>"}</span>{" ipcRenderer.send("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'open-folder-selector'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// main -> react "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// main.ts"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//   switcherWindow.webContents.send('folder-selected', folderPath);"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// switcher-ui.tsx register"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//   (window as any).electronAPI.onFolderSelected("}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//     async (_event: any, folderPath: string) => {"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"           "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//if (!folderPath) {"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"           "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// return;        "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"  onFolderSelected: "}<span>{"("}<span>{"callback: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span></span>{") =>"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// we can add TS type !"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    ipcRenderer.on("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'folder-selected'"}</span>{", callback),  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//...  "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 8
const P08: Page = () => (
  <Stage bg={BG}>
    <B x={148.31} y={10.5} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"key notes "}
        </h2>
      </div>
    </B>
    <B x={0} y={108} w={1898.25} h={421.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "27px", lineHeight: "33px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "27px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(166, 226, 46)" }}>{"1."}</span>{" Background app: do not call "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`window.show()`"}</span>{"\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"2."}</span>{" DB: Using Prisma to get flexibility for easily migrating to cloud DB\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"3."}</span>{" macOS App version: Use "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`version`"}</span>{" field of "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`package.json`"}</span>{" to represent\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"4."}</span>{" Auto DB migration: \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"  1."}</span>{" Read app version while starting up, \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"  2."}</span>{" then compare it with the version stored in "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`${app.getPath('userData')}/dbUsedVersion.txt`"}</span>{", \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"      1."}</span>{" if not the same and not exist, execute Prisma migrate \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"          1."}</span>{" (important!) use "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`import { fork } from 'child_process')`"}</span>{" to let Prisma migration using Electron's node              \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"      2."}</span>{" if the same, not migrate\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"  3."}</span>{" Sync app version with the dbUsedVersion.txt\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"  4."}</span>{" You need to specifcy the SQLite path and Prisma binary path in the packaged app. e.g., \n\n\n\n\n"}</code>
        </pre>
      </div>
    </B>
    <B x={5.44} y={528.75} w={1898.25} h={132} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resourcePath = path.resolve("}<span style={{ color: "rgb(166, 226, 46)" }}>{"`"}<span>{"${app.getAppPath()}"}</span>{"/../`"}</span>{");\nprocess.env.PRISMA_MIGRATION_ENGINE_BINARY  = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"`"}<span>{"${resourcePath}"}</span>{"/migration-engine-darwin`"}</span>{"\n\nprocess.env.DATABASE_URL = "}<span style={{ color: "rgb(166, 226, 46)" }}>{"`file:"}<span>{"${app.getPath("}<span>{"'userData'"}</span>{"}"}</span>{"/"}<span>{"${dbFileName}"}</span>{"`"}</span>{";\n"}</code>
        </pre>
      </div>
    </B>
    <B x={23.63} y={660.75} w={1353.38} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            Tip1: Use Prisma Studio to debug DB: npm run db:view, which opens http://localhost:5555/
          </span>
        </p>
      </div>
    </B>
    <B x={47.24} y={728.25} w={274.52} h={271.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_d12880c2d9} alt="" style={{ position: "absolute", left: 0, top: 0, width: 274.5, height: 271.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={402.97} y={719.25} w={677.03} h={198} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_e8465ba3fa} alt="" style={{ position: "absolute", left: 0, top: 0, width: 677.02, height: 198, maxWidth: "none" }} />
      </div>
    </B>
    <B x={23.63} y={999.75} w={1861.88} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            {"Tip 2: Electron lifecycles need to be handled well. Window close, widow hide, or creating window without showing to speed up "}
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 9
const P09: Page = () => (
  <Stage bg={BG}>
    <B x={153.75} y={7.93} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          Packaging and publishing
        </h2>
      </div>
    </B>
    <B x={5.63} y={118.93} w={1908.75} h={475.37} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "27px", lineHeight: "33px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "27px", height: "100%", display: "block", overflow: "auto" }}><span style={{ color: "rgb(166, 226, 46)" }}>{"1."}</span>{" Set up app name, requested permission in the "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`parent.plist`"}</span>{" and "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`child.plist`"}</span>{" (below ref1)  \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"2."}</span>{" Execute "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`npm run make_mas`"}</span>{" to build switchv.app: "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`electron-forge make --platform=darwin -- --mas`"}</span>{"\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    1."}</span>{" invokes prebuild.sh: cp files you additinally use. Prisma binary files and index.js file  \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"3."}</span>{" Get macOS app embedded.provisionprofile on Apple developer site and put it the project root \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"4."}</span>{" Get the cerficate. ref: https://www.electronjs.org/docs/latest/tutorial/code-signing#signing--notarizing-macos-builds\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"5."}</span>{" Execute "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`sign.sh`"}</span>{" (customize it for your need, e.g. app name, cerficate name)\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    1."}</span>{" copy the provisionprofile\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    2."}</span>{" use "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`plutil`"}</span>{" to update "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`ElectronTeamID`"}</span>{" Contents/Info.plist`\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    3."}</span>{" "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`codesign`"}</span>{" for the Electron built-in binary files and your Prisma binary files\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    4."}</span>{" "}<span style={{ color: "rgb(102, 217, 239)" }}>{"`productbuild`"}</span>{" (app -> pkg) \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"6."}</span>{" Submit the pkg to app store (or TestFlight first). \n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"7."}</span>{" if you are not submitting to app store but want to share the app with others, one more step: "}<span style={{ color: "rgb(249, 38, 114)" }}>{"**notarization**"}</span>{", \nhttps://www.electronjs.org/docs/latest/tutorial/code-signing"}</code>
        </pre>
      </div>
    </B>
    <B x={5.63} y={574.5} w={1908.75} h={73.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>{"ref1: key>com.apple.security.files.user-selected.read-write</key> "}</code>
        </pre>
      </div>
    </B>
    <B x={24.75} y={657} w={1889.63} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            <span>
              Debugging tips of a packaged app (and also MAS built ver. for app store):
            </span>
          </span>
        </p>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            <span>
              {"Tip "}
            </span>
            {"1: Inject the log in the menu bar app icon title, like.               "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              SwitchV(project_log:...).
            </span>
          </span>
        </p>
        <p style={{ textAlign: "left" }}>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            {"Tip 2 (not for MAS): You can execute the built-in final executable file (e.g. "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              {"\"switchv/out/SwitchV-darwin arm64/SwitchV.app/Contents/MacOS/SwitchV\""}
            </span>
            {" to check log, rather than clicking the built-in macOS app."}
            <br />
            {" Tip 3: devtool. "}
          </span>
        </p>
      </div>
    </B>
    <B x={822} y={702} w={102} h={90} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_0475cc95e7} alt="" style={{ position: "absolute", left: 0, top: 0, width: 102, height: 90, maxWidth: "none" }} />
      </div>
    </B>
    <B x={360} y={958.5} w={1560} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "31.5px", lineHeight: "40.95px" }}>
            <span style={{ textAlign: "left" }}>
              I had tried to bundle an individual NestJS node.js program in electron, but the takeaway is the increased overhead and complexity resulted in it being harder to package the whole app
            </span>
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 10
const P10: Page = () => (
  <Stage bg={BG}>
    <B x={76.88} y={128.25} w={1766.25} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "112.5px", lineHeight: "146.25px", marginBottom: "16.88px", fontWeight: "400" }}>
          One more thing
        </h1>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
              Cursor integration is done
            </h3>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
              {"use VS Code and Cursor built-in sqlite instead of the workaround way (extension->server->our_own_sqlite), borrowing the idea from "}
              <a href="https://www.raycast.com/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                Raycast
              </a>
              {" "}
            </h3>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 11
const P11: Page = () => (
  <Stage bg={BG}>
    <B x={33} y={48} w={1767} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          Comparisons with
        </h2>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          Raycast Search Recent Project for vscode/cursor
        </h3>
      </div>
    </B>
    <B x={167.25} y={277.5} w={1666.86} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
              Raycast
            </h2>
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.25px" }}>
                  Pros:
                </p>
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      A lot of out-of-box extensions, and extensible
                    </p>
                  </li>
                </ul>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"Cons:  "}
                <ul style={{ listStyleType: "circle", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    <p style={{ marginBottom: "11.25px" }}>
                      {"core source is not open-source (not 100% customizable) "}
                    </p>
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    smaller UI
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    one more step (use shortcut to launch raycast, select vscode/cursor search command, then select item)
                  </li>
                  <li style={{ listStyleType: "circle", listStylePosition: "outside" }}>
                    no pre-loaded working folder
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
  </Stage>
);

// page 12
const P12: Page = () => (
  <Stage bg={BG}>
    <B x={153.75} y={139.5} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "112.5px", lineHeight: "146.25px", fontWeight: "400" }}>
          AI Assistant features powered by LLM
        </h1>
      </div>
    </B>
    <B x={1300.41} y={510.75} w={315.51} h={324} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_459901c2eb} alt="" style={{ position: "absolute", left: -4.5, top: 0, width: 324, height: 324, maxWidth: "none" }} />
      </div>
    </B>
    <B x={454.5} y={618.75} w={900} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          {"SwitchV -> CodeV "}
        </h3>
      </div>
    </B>
    <B x={240} y={526.5} w={292.5} h={292.5} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_399665b40e} alt="" style={{ position: "absolute", left: 0, top: 0, width: 292.5, height: 292.5, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 13
const P13: Page = () => (
  <Stage bg={BG}>
    <B x={153} y={105} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          {"Problem 3: "}
        </h2>
        <p style={{ marginBottom: "11.25px" }}>
          {"When you want to feed some code or text content to LLM AI to get some feedback or analysis, "}
        </p>
        <p style={{ marginBottom: "11.25px" }}>
          {" "}
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          {" "}
        </ul>
      </div>
    </B>
    <B x={153.75} y={414} w={1612.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            <span>
              {"You need to select content, copy, open LLM UI, and paste "}
              <span style={{ color: "rgb(255, 140, 0)" }}>
                ...slow
              </span>
            </span>
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"Or, you can select content, right mouse click, and trigger some pre-defined AI quickly, but this is limited to specific AI tools/IDEs. "}
            <span style={{ color: "rgb(255, 140, 0)" }}>
              ...limited
            </span>
            {" "}
          </li>
        </ol>
      </div>
    </B>
  </Stage>
);

// page 14
const P14: Page = () => (
  <Stage bg={BG}>
    <B x={109.5} y={12} w={1656.75} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "112.5px", lineHeight: "146.25px", fontWeight: "400" }}>
          {"Solution: AI Assistant "}
          <span style={{ fontSize: "56.25px", lineHeight: "73.13px" }}>
            (alpha)
          </span>
        </h1>
      </div>
    </B>
    <B x={0} y={495.99} w={1080} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Define your LLM API key on menu setting
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Use default prompt or define your prompt
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Flow "}
            <ul style={{ listStyleType: "square", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Select code or text
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"copy it to clipboard via "}
                <span>
                  [⌘] [C]
                </span>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"Trigger [⌘] [⌃] [E] for "}
                <strong style={{ fontWeight: "700" }}>
                  Insight Chat mode
                </strong>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                Streaming AI results
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <span style={{ color: "rgb(255, 140, 0)" }}>
                  Ask follow - up question !!
                </span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={224.68} y={211.5} w={536.95} h={198} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_19a35fbeb9} alt="" style={{ position: "absolute", left: 0, top: 0, width: 536.93, height: 198, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1154.97} y={169.5} w={542.42} h={408} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_cca915a4a5} alt="" style={{ position: "absolute", left: 0, top: 0, width: 542.41, height: 408, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1154.97} y={662.39} w={538.05} h={406.22} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_8c4ea4d967} alt="" style={{ position: "absolute", left: 0, top: 0, width: 538.03, height: 406.22, maxWidth: "none" }} />
      </div>
    </B>
    <B x={764.63} y={309} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="387" height="1.5" viewBox="0 0 258 1" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L256 0" />
          <path stroke="#ffe599" strokeWidth="2" d="M 251.248 -6 L 257.248 0 L 251.248 6 L 257.248 0" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L258 0" />
        </svg>
      </div>
    </B>
    <B x={1432.13} y={577.5} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="1.5" height="84" viewBox="0 0 1 56" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L0 54" />
          <path stroke="#ffe599" strokeWidth="2" d="M 6 49.248 L 0 55.248 L -6 49.248 L 0 55.248" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L0 56" />
        </svg>
      </div>
    </B>
    <B x={1432.13} y={591} w={270} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          auto-scroll
        </p>
      </div>
    </B>
  </Stage>
);

// page 15
const P15: Page = () => (
  <Stage bg={BG}>
    <B x={71.25} y={19.5} w={577.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          <span style={{ fontSize: "52.65px", lineHeight: "68.45px" }}>
            Insight Split mode
          </span>
        </h3>
      </div>
    </B>
    <B x={103.84} y={105.21} w={617.63} h={466.29} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_e3c94cff53} alt="" style={{ position: "absolute", left: 0, top: 0, width: 617.63, height: 466.29, maxWidth: "none" }} />
      </div>
    </B>
    <B x={984.88} y={525} w={652.24} h={526.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_cffbcc2d05} alt="" style={{ position: "absolute", left: 0, top: 0, width: 652.24, height: 526.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={95.08} y={571.5} w={593.42} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          <span style={{ fontSize: "52.65px", lineHeight: "68.45px" }}>
            Selection Chat mode
          </span>
        </h3>
      </div>
    </B>
    <B x={984.88} y={28.71} w={265.5} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          Settings
        </h3>
      </div>
    </B>
    <B x={961.76} y={432} w={666} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          <span style={{ fontSize: "52.65px", lineHeight: "68.45px" }}>
            {"Custom insight prompt "}
          </span>
        </h3>
      </div>
    </B>
    <B x={103.84} y={648} w={615.06} h={432} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_212d426b4e} alt="" style={{ position: "absolute", left: 0.02, top: -15, width: 615, height: 460.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={984.88} y={138} w={695.12} h={257.38} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_1c57544afd} alt="" style={{ position: "absolute", left: 0, top: 0, width: 695.11, height: 257.37, maxWidth: "none" }} />
      </div>
    </B>
  </Stage>
);

// page 16
const P16: Page = () => (
  <Stage bg={BG}>
    <B x={0} y={324} w={1005} h={688.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24px", lineHeight: "28.5px", textAlign: "left", whiteSpace: "pre-wrap", tabSize: "4", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.5px", paddingRight: "7.5px", paddingBottom: "7.5px", paddingLeft: "7.5px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" stream = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".anthropic.messages.create({"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  model: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'claude-3-7-sonnet-20250219'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  max_tokens: "}<span>{"4000"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  messages: ["}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"      role: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'user'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// // selected code/text"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"      content: prompt, "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  ],"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"  stream: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"true"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"});"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" chunk of stream) { "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// JavaScript AsyncIterator"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//.."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"window"}</span>{".webContents.send("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'detected-language'"}</span>{", detectedLanguage);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"window"}</span>{".webContents.send("}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"    "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'ai-assistant-insight-chunk'"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"     chunk.delta.text,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"  );"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//.."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={105.75} y={42} w={1612.5} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          {"Technical implementation "}
        </h2>
      </div>
    </B>
    <B x={502.5} y={582.75} w={769.5} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          AnthropicService.ts in main process
        </p>
      </div>
    </B>
    <B x={1005} y={299.25} w={900} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          main.ts in main process
        </p>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginTop: "11.25px", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"get shortcut trigger, "}
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"read clipboard "}
          </li>
        </ol>
      </div>
    </B>
    <B x={1020} y={864} w={900} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          renderer process (ai-assistant-ui.tsx)
        </p>
        <p>
          - get streaming resp and show it
        </p>
      </div>
    </B>
    <B x={1071} y={474} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="144" height="102" viewBox="0 0 96 68" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M96 0 L1.632 66.844" />
          <path stroke="#ffe599" strokeWidth="2" d="M 8.978 68.993 L 0.614 67.565 L 2.042 59.201 L 0.614 67.565" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M96 0 L0 68" />
        </svg>
      </div>
    </B>
    <B x={535.5} y={814.5} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="634.5" height="30" viewBox="0 0 423 20" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L421.002 19.906" />
          <path stroke="#ffe599" strokeWidth="2" d="M 416.539 13.688 L 422.249 19.964 L 415.972 25.674 L 422.249 19.964" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L423 20" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 17
const P17: Page = () => (
  <Stage bg={BG}>
    <B x={225} y={50.25} w={1455} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", marginBottom: "17.1px", fontWeight: "400" }}>
          {"One more thing:  "}
        </h2>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", fontWeight: "400" }}>
          {"Trigger [⌘] [⌃] [C] for "}
          <strong style={{ fontWeight: "700" }}>
            Smart Chat mode
          </strong>
        </h3>
      </div>
    </B>
    <B x={67.41} y={324} w={1065.18} h={720.58} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_30f4ce7dfa} alt="" style={{ position: "absolute", left: 0.07, top: -37.5, width: 1065, height: 796.5, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1464.05} y={324} w={386.95} h={354} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_3cf6fbc755} alt="" style={{ position: "absolute", left: -21, top: 0, width: 430.5, height: 354, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1122.05} y={357} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="342" height="13.5" viewBox="0 0 228 9" style={{ overflow: 'visible', display: 'block' }}>
          <path fill="rgba(0,0,0,0)" stroke="#ffe599" strokeWidth="2" strokeLinecap="round" d="M0 0 L226.002 8.921" />
          <path stroke="#ffe599" strokeWidth="2" d="M 221.49 2.738 L 227.249 8.97 L 221.017 14.729 L 227.249 8.97" strokeLinecap="round" strokeLinejoin="round" />
          <path fill="rgba(0,0,0,0)" stroke="rgba(0,0,0,0)" strokeWidth="15" d="M0 0 L228 9" />
        </svg>
      </div>
    </B>
    <B x={1132.59} y={390} w={412.41} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", lineHeight: "54px", textAlign: "left", whiteSpace: "pre-wrap", fontSize: "45px", height: "100%" }}>{"Chat/Insight history"}</pre>
      </div>
    </B>
    <B x={1020} y={834.75} w={900} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.25px" }}>
          You can use [⌘][n] to
        </p>
        <p>
          open a new chat quickly
        </p>
      </div>
    </B>
  </Stage>
);

// page 18
const P18: Page = () => (
  <Stage bg={BG}>
    <B x={37.5} y={54} w={1804.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "85.5px", lineHeight: "111.15px", fontWeight: "400" }}>
          <span>
            🛠 Technical Learnings
          </span>
          {" while implementing AI assistant"}
        </h2>
      </div>
    </B>
    <B x={48.14} y={306} w={1811.3} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ol style={{ textAlign: "left", listStyleType: "decimal", marginLeft: "67.5px", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            Creating multiple Electron windows is more straightforward than using the same Electron window for different UI
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            A lot of the AI assistant code was actually co-written by AI itself—I mostly helped debug and refine it.
          </li>
          <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
            {"We tried the below approaches, but we turned to ask users to copy the content to the clipboard manually first. "}
            <ol style={{ marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "decimal", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
                {"While pressing "}
                <span>
                  {"[⌘] [⌃] [E], try "}
                </span>
                simulating copy—
                <span style={{ color: "rgb(255, 140, 0)" }}>
                  {"slower and buggy for edge cases. "}
                </span>
              </li>
              <li style={{ listStyleType: "decimal", listStylePosition: "outside" }}>
                Use macOS accessibility API to get the selected text:
                <span style={{ color: "rgb(255, 140, 0)" }}>
                  {" It requires handling one case by case on different focused macOS apps (and its windows)."}
                </span>
              </li>
            </ol>
          </li>
        </ol>
      </div>
    </B>
  </Stage>
);

// page 19
const P19: Page = () => (
  <Stage bg={BG}>
    <B x={41.14} y={50.39} w={1837.73} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <strong style={{ fontWeight: "700" }}>
            ✅ What we learned
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginBottom: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              ☑️ Building a simple, efficient VS Code project switcher.
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            ☑️ Integrating AI smoothly into everyday dev workflow.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"☑️ Enhancing developer productivity through thoughtful UX. "}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"☑️ Publishing Electron apps to the macOS App Store。                                                  "}
          </li>
        </ul>
        <p style={{ textAlign: "left", marginBottom: "11.25px" }}>
          <br />
          {" "}
          <strong style={{ fontWeight: "700" }}>
            🔭 What’s next? (Future improvements)
          </strong>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.25px", marginLeft: "67.5px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <s style={{ textDecorationLine: "line-through", textDecorationColor: "rgb(255, 255, 255)" }}>
              <span>
                <strong style={{ fontWeight: "700" }}>
                  {"Support more IDE (e.g. Cursor) "}
                </strong>
                for quick swither
              </span>
            </s>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Keep improving UI and "}
            <strong style={{ fontWeight: "700" }}>
              UX (e.g. customize shortkey)
            </strong>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              <strong style={{ fontWeight: "700" }}>
                Better customization
              </strong>
            </span>
            {" for prompts (or even prompt caching), AI behaviors (e.g. search history, export, train your agent), and AI backends ("}
            <strong style={{ fontWeight: "700" }}>
              local models, GPT, etc.)
            </strong>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"Add more use cases beyond code—like "}
            <span>
              <strong style={{ fontWeight: "700" }}>
                template translation
              </strong>
            </span>
            {", "}
            <span>
              <strong style={{ fontWeight: "700" }}>
                text summarization
              </strong>
            </span>
            , etc.
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"Enhance "}
            </span>
            <strong style={{ fontWeight: "700" }}>
              cross-platform compatibility
            </strong>
            <span>
              {" beyond macOS."}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Community-driven plugins and extensions.
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 20
const P20: Page = () => (
  <Stage bg={BG}>
    <B x={153.75} y={180.78} w={1612.5} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "45px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "58.5px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"Thank You! "}
          </span>
          <span>
            {" "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"Special thanks to: "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"• Vivy for app icon design "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"• Fireflies.AI for support "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"• FOSSASIA Summit 2025 organizers and community "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {" "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", marginBottom: "14.63px", fontWeight: "400" }}>
          <span>
            {"GitHub: grimmerk/switchv "}
          </span>
        </h3>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "58.5px", lineHeight: "76.05px", textAlign: "left", fontWeight: "400" }}>
          <span>
            {"Contact: "}
          </span>
          https://linkedin.com/in/grimmerk
        </h3>
      </div>
    </B>
  </Stage>
);

export const meta: SlideMeta = {
  title: "FOSSASIA 2025 · SwitchV",
  createdAt: "2025-03-10T00:00:00.000Z",
};

export default [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20] satisfies Page[];
