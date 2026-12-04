// Migrated from slides.com (COSCUP 2021 - Introduce TypeScript Task Queue - D4C), generated from its offline export.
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
import img_6db3d4d130 from './assets/6db3d4d130f02b202f9e6cd48eded10b.png';
import img_c934aed2aa from './assets/c934aed2aacf249d53288c4890564906.png';
import img_682628449a from './assets/682628449a799e5aca65f0e3b3ceddd7.png';

const FONT_STYLE_ID = 'osd-fonts-d4c-queue-coscup-2021';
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
    <B x={338.23} y={279.26} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"What is synchronization & concurrency in JavaScript - Use a TypeScript task queue library to introduce"}
        </h3>
      </div>
    </B>
    <B x={309.61} y={708.17} w={1302.42} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          2021.08.01@
          <a href="https://coscup.org/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            COSCUP
          </a>
          {" in Taiwan"}
        </p>
        <p style={{ marginBottom: "11.57px" }}>
          <span>
            {"Grimmer "}
          </span>
        </p>
        <p style={{ marginBottom: "11.57px" }}>
          <a href="https://github.com/grimmer0125" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            {" https://github.com/grimmer0125"}
          </a>
        </p>
        <p>
          <a href="https://youtu.be/_wxSAEts35w" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            video (Mandarin)
          </a>
        </p>
      </div>
    </B>
  </Stage>
);

// page 2
const P02: Page = () => (
  <Stage bg={BG}>
    <B x={240.26} y={66.34} w={452.06} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          Outline
        </h1>
      </div>
    </B>
    <B x={249.52} y={314.74} w={1327.63} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginBottom: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              Introduce what is async and concurrency in JavaScript
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              Introduce why do we need a task queue library
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"Introduce to more code usage "}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              Introduce the code
            </span>
            <span>
              {" "}
            </span>
            implementation
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"Q & A"}
            </span>
          </li>
        </ul>
        <p>
          {" "}
        </p>
      </div>
    </B>
  </Stage>
);

// page 3
const P03: Page = () => (
  <Stage bg={BG}>
    <B x={281.14} y={63.26} w={1172.57} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", textAlign: "left", fontWeight: "400" }}>
          <a href="https://www.npmjs.com/package/d4c-queue" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            d4c-queue
          </a>
          {" task queue lib features"}
        </h2>
      </div>
    </B>
    <B x={230.23000000000002} y={313.2} w={1366.97} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              {"Wrap an async/promise-returning/sync function as a queue-ready async function for "}
              <span style={{ textAlign: "start" }}>
                reusing
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              <span>
                {"Sub queues system & extra config"}
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              <span>
                TypeScript / JavaScript / Node.js / Browser
              </span>
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              Two usages
            </p>
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.57px" }}>
                  <span>
                    {"D4C instance: synchronization                                              &"}
                  </span>
                  {" "}
                  <span>
                    concurrency mode.
                  </span>
                </p>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <p style={{ marginBottom: "11.57px" }}>
                  {"@synchronized & @concurrent decorators on classes"}
                </p>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </B>
    <B x={245.66} y={909.51} w={745.2} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          <span style={{ color: "rgb(255, 215, 0)" }}>
            {"Key: "}
            <span style={{ textAlign: "left" }}>
              concurrent !!
            </span>
          </span>
        </h3>
      </div>
    </B>
    <B x={1021.72} y={648} w={678.86} h={137.31} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C([{ limit: "}<span>{"100"}</span>{" }]);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fetchGitHub = d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{"()=>{"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" fetch("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'https://api.github.com/'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"})"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1003.2} y={864} w={678.86} h={200.57} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" TestController {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" fetchGitHub(url: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" fetch("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'https://api.github.com/'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 4
const P04: Page = () => (
  <Stage bg={BG}>
    <B x={279.6} y={38.57} w={1360.8} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ fontSize: "79.15px", lineHeight: "102.89px" }}>
            {"What is async in JavaScript "}
          </span>
        </h2>
      </div>
    </B>
    <B x={219.43} y={206.74} w={864} h={612.99} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "21.6px", lineHeight: "26.23px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "21.6px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun3 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// or trigger UI/Network action"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun3\""}</span>{") "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun1 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun1_start\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" fun3(); "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'fun1_end'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"};"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"testAsync"}</span>{"("}<span />{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"  fun1();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"testAsync();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun1_start: execution 1 of event loop"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun3"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// .."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// .. may include other microtask, "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// .. e.g. network msgs"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// .."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun1_end: not execution 1 of event loop"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={856.1400000000001} y={206.74} w={844.44} h={543.09} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_6db3d4d130} alt="" style={{ position: "absolute", left: 0.24, top: -21.6, width: 843.94, height: 586.29, maxWidth: "none" }} />
      </div>
    </B>
    <B x={219.43} y={864} w={1481.14} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              macrotasks: setTimeout, setInterval, UI event, XMLHttpRequest ...
            </p>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              <span style={{ color: "rgb(255, 165, 0)" }}>
                microtasks (=
                <a href="https://262.ecma-international.org/6.0/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                  PromiseJobs
                </a>
                {" in ECMAScript)"}
              </span>
              {": "}
              <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                promise
              </a>
              {" (e.g. fetch.then) / "}
              <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                async
              </a>
              , queueMicrotask ...
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={1053.34} y={462.86} w={60.17} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 0, 0)" }}>
            T
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              0
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={1341.8600000000001} y={540} w={60.17} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 0, 0)" }}>
            T
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              1
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={1024.8} y={290.06} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="450.51" height="141.94" viewBox="0 0 292 92" style={{ overflow: 'visible', display: 'block' }}>
          <line stroke="rgba(0,0,0,0)" strokeWidth="15" x1="0" y1="92" x2="290.0924401534652" y2="0.6010120064424807" />
          <line stroke="#e69138" strokeWidth="2" x1="0" y1="92" x2="290.0924401534652" y2="0.6010120064424807" />
          <path style={{ fill: "rgba(0,0,0,0)" }} stroke="#e69138" strokeWidth="2" transform="translate(290.0924401534652,0.6010120064424807) rotate(72.512)" d="M 6 6 L 0 0 L -6 6" />
        </svg>
      </div>
    </B>
    <B x={1071.61} y={229.89} w={413.49} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "23.14px", lineHeight: "30.09px" }}>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              May trigger some UI/Network actions
            </span>
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 5
const P05: Page = () => (
  <Stage bg={BG}>
    <B x={242.57} y={26.23} w={1434.86} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ fontSize: "79.15px", lineHeight: "102.89px" }}>
            {"What is concurrency in JavaScript "}
          </span>
        </h2>
      </div>
    </B>
    <B x={219.43} y={205.2} w={864} h={873.26} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "21.6px", lineHeight: "26.23px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "21.6px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun3 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun3\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun4 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun4\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun1 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun1_start\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" fun3();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'fun1_end'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"};"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun2 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun2_start\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" fun4();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'fun2_end'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"};"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"testConcurrency"}</span>{"("}<span />{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"  fun1();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"  fun2();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{"testConcurrency();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun1_start"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun3"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"28"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun2_start"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"29"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun4"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"30"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun1_end"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "16.2px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"31"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// fun2_end"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={507.94} y={793.01} w={1192.63} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 160, 122)" }}>
            {"fun2 is started as fun1 is not finished. They are not really executed simultaneously in main thread (a.k.a. parallelly). "}
            <strong style={{ fontWeight: "700" }}>
              Concurrency
            </strong>
            {": "}
          </span>
          <span style={{ color: "rgb(255, 160, 122)" }}>
            Multiple tasks are started but not finished within a time span.
          </span>
        </p>
      </div>
    </B>
    <B x={445.15} y={893.87} w={62.79} h={122.22} z={13} t="rotate(180deg)">
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 41 79" style={{ overflow: 'visible', display: 'block' }}>
          <polygon points="0,23.76561 20.3484,23.76561 20.3484,0 40.6968,39.60935 20.3484,79.2187 20.3484,55.453089999999996 0,55.453089999999996" fill="rgb(74, 134, 232)" />
        </svg>
      </div>
    </B>
    <B x={865.25} y={195.94} w={824.93} h={572.4} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_c934aed2aa} alt="" style={{ position: "absolute", left: 0, top: 0, width: 824.92, height: 572.4, maxWidth: "none" }} />
      </div>
    </B>
    <B x={985.46} y={385.71} w={60.17} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 0, 0)" }}>
            T
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              0
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={1192.2} y={540} w={60.17} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 0, 0)" }}>
            T
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              1
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={1330.29} y={540} w={60.17} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 0, 0)" }}>
            T
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              2
            </span>
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 6
const P06: Page = () => (
  <Stage bg={BG}>
    <B x={295.03} y={33.17} w={1329.94} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          {"Concurrency is good "}
        </h1>
      </div>
    </B>
    <B x={340.54} y={203.66} w={1238.91} h={205.2} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" promiseList = [];"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" i="}<span>{"0"}</span>{"; i<"}<span>{"100"}</span>{"; i++) {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  promiseList.push(fetch("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'https://api.github.com/'"}</span>{"));"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" results = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{".all(promiseList);"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={322.8} y={432} w={1208.06} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
              Network thread may wait for more than one response at the same time. Performant built-in network ability.
            </h3>
          </li>
        </ul>
      </div>
    </B>
    <B x={1111.34} y={671.14} w={589.24} h={408.86} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <img src={img_682628449a} alt="" style={{ position: "absolute", left: 0, top: 0, width: 589.23, height: 408.86, maxWidth: "none" }} />
      </div>
    </B>
    <B x={1500} y={635.66} w={200.57} h={201.34} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 130 131" style={{ overflow: 'visible', display: 'block' }}>
          <defs>
            <clipPath id="shape-mask-1-1626252350246">
              <ellipse rx="65" ry="65.25" cx="65" cy="65.25" fill="rgba(0, 0, 0, 0)" stroke="#ff0000" strokeWidth="6" />
            </clipPath>
          </defs>
          <ellipse rx="65" ry="65.25" cx="65" cy="65.25" fill="rgba(0, 0, 0, 0)" stroke="#ff0000" strokeWidth="6" clipPath="url(#shape-mask-1-1626252350246)" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 7
const P07: Page = () => (
  <Stage bg={BG}>
    <B x={359.06} y={66.34} w={1249.71} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", textAlign: "left", fontWeight: "400" }}>
          <span>
            But some issues you may encounter and a task queue lib can solve
          </span>
        </h2>
      </div>
    </B>
    <B x={650.27} y={487.54} w={619.46} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
              Concurrency
            </h3>
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
                  rate limit
                </h3>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
                  <span style={{ fontSize: "78.22px", lineHeight: "101.69px" }}>
                    {"causality "}
                  </span>
                </h3>
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
                  race condition
                </h3>
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", marginBottom: "15.04px", fontWeight: "400" }}>
              Convenience
            </h3>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 8
const P08: Page = () => (
  <Stage bg={BG}>
    <B x={310.46000000000004} y={0} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", marginBottom: "17.36px", fontWeight: "400" }}>
          Rate limit:
        </h1>
        <p>
          just config d4c-queue limit parameter
        </p>
      </div>
    </B>
    <B x={334.37} y={288.51} w={1129.37} h={311.66} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C([{ limit: "}<span>{"10"}</span>{" }]);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fetchGitHub = d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{"()=>{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" fetch("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'https://api.github.com/'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"})"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" promiseList = [];"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" i="}<span>{"0"}</span>{"; i<"}<span>{"100"}</span>{"; i++) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  promiseList.push(fetchGitHub);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" results = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{".all(promiseList);"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={334.37} y={648} w={1146.34} h={427.37} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"@QConcurrency"}</span>{"(["}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  { limit: "}<span>{"10"}</span>{" },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"])"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" TestController {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@concurrent"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" fetchGitHub(url: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" test = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" TestController()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" promiseList = [];"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" i="}<span>{"0"}</span>{"; i<"}<span>{"100"}</span>{"; i++) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"  promiseList.push(test.fetchGitHub);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" results = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{".all(promiseList);"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={342.86} y={228.34} w={925.71} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          <span style={{ color: "rgb(255, 140, 0)" }}>
            {"way1: d4c instance "}
          </span>
        </p>
      </div>
    </B>
    <B x={345.17} y={587.83} w={925.71} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          <span style={{ color: "rgb(255, 140, 0)" }}>
            way2: decorator
          </span>
        </p>
      </div>
    </B>
    <B x={940.72} y={677.96} w={759.86} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.57px" }}>
          <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
            alternatives:
          </span>
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              <a href="https://www.npmjs.com/package/p-queue" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                p-queue
              </a>
              {" (fixed time interval)"}
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
              <a href="https://www.npmjs.com/package/p-throttle" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
                p-throttle
              </a>
              {" w/ its strict mode (time interval between arbitrary two)"}
            </span>
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 9
const P09: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={66.34} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          Causality
        </h1>
      </div>
    </B>
    <B x={228.69} y={232.97} w={1458} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          {"E.g. initConnect & sendMessage while using a client"}
        </h2>
      </div>
    </B>
    <B x={450.09000000000003} y={506.83} w={1019.83} h={282.34} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"sendMessage(msg: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".connectingStatus === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'Connected'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// send message"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".connectingStatus === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'Connecting'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Um...how to wait for connecting successfully?"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".connectingStatus === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'Disconnected'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// try to re-connect"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1304.8300000000002} y={851.66} w={297.77} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 160, 122)" }}>
            How?
          </span>
        </p>
      </div>
    </B>
    <B x={1291.72} y={648} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="80.23" height="177.43" viewBox="0 0 52 115" style={{ overflow: 'visible', display: 'block' }}>
          <line stroke="rgba(0,0,0,0)" strokeWidth="15" x1="0.824022524402828" y1="1.8223575058908694" x2="52" y2="115" />
          <line stroke="#ff9900" strokeWidth="2" x1="0.824022524402828" y1="1.8223575058908694" x2="52" y2="115" />
          <path style={{ fill: "rgba(0,0,0,0)" }} stroke="#ff9900" strokeWidth="2" transform="translate(0.824022524402828,1.8223575058908694) rotate(155.669)" d="M -6 -6 L 0 0 L 6 -6" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 10
const P10: Page = () => (
  <Stage bg={BG}>
    <B x={323.57} y={133.46} w={1272.86} h={813.09} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" ServiceAdapter {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" send_message(msg: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".connectingStatus === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'Connected'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** send message */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" send_message_without_wait_connect(msg);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".connectingStatus === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'Connecting'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** send message */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" send_message_wait_connect(msg);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//.."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" initConnect() {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ..."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" send_message_wait_connect(msg: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ..."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" send_message_without_wait_connect(msg: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ..."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={308.92} y={951.94} w={1055.31} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(255, 140, 0)" }}>
            @synchronized
          </span>
          {" is equal to Concurrency limit =1"}
        </p>
      </div>
    </B>
    <B x={323.57} y={47.83} w={925.71} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left" }}>
          Using d4c-queue, you can
        </p>
      </div>
    </B>
  </Stage>
);

// page 11
const P11: Page = () => (
  <Stage bg={BG}>
    <B x={253.37} y={50.91} w={1422.51} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", textAlign: "left", marginBottom: "15.04px", fontWeight: "400" }}>
          Real world case:
        </h3>
        <p style={{ textAlign: "left" }}>
          <span style={{ textAlign: "start" }}>
            code snippet is from
          </span>
          <span style={{ color: "rgb(51, 51, 51)", textAlign: "start" }}>
            {" "}
          </span>
          <a href="https://github.com/grimmer0125/embedded-pydicom-react-viewer" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            embedded-pydicom-react-viewer
          </a>
          {" which runs python in Browser. I'll give a talk in 2021 pycontw talk  "}
        </p>
      </div>
    </B>
    <B x={413.83000000000004} y={419.66} w={1092.34} h={401.14} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" initPyodide = d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** init Pyodide*/"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"});"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ color: "rgb(117, 113, 94)" }}><span>{"/** without d4c-queue, it will throw exception while being called"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{" * before 'initPyodide' is finished */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" parseByPython = d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" (buffer: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"ArrayBuffer"}</span>{") => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** execute python code in browser */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"});"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 12
const P12: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={66.34} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          Race condition
        </h1>
      </div>
    </B>
    <B x={251.83} y={678.86} w={1416.34} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", textAlign: "start", fontWeight: "400" }}>
          sometimes two tasks would access the same resources that are not atomic. Use Database transaction or this d4c-queue lib to lock
        </h3>
      </div>
    </B>
    <B x={574.29} y={246.86} w={771.43} h={370.29} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun1 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun1_start\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" dbOperation();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'fun1_end'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"};"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" fun2 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"\"fun2_start\""}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" dbOperation();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'fun2_end'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"};"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 13
const P13: Page = () => (
  <Stage bg={BG}>
    <B x={270.34000000000003} y={43.2} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", textAlign: "left", marginBottom: "15.04px", fontWeight: "400" }}>
          {"Real world case: "}
        </h3>
        <p style={{ textAlign: "left" }}>
          {"Express routing vs "}
          <a href="https://www.apollographql.com/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            Apollo
          </a>
          /
          <a href="https://nestjs.com/" target="_blank" rel="noreferrer" style={{ color: "rgb(19, 218, 236)", textDecorationLine: "none" }}>
            NestJS
          </a>
          {" "}
          <span>
            {"GraphQL "}
          </span>
          resolver
        </p>
      </div>
    </B>
    <B x={261.09000000000003} y={209.83} w={1011.34} h={197.49} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** Express case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"app.post("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'/testing'"}</span>{", "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" (req, res) => {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// Do something here"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"});"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={261.09000000000003} y={432} w={1011.34} h={283.89} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** Apollo server case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resolvers = {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  Mutation: {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    orderBook: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" (_, { email, book }, { dataSources }) => {},"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  },"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  Query: {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    books: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => books,"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  },"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"};"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1272.43} y={209.83} w={405.77} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"two API callbacks "}
          <span style={{ color: "rgb(255, 140, 0)" }}>
            will not
          </span>
          {" be run  concurrently"}
        </p>
      </div>
    </B>
    <B x={1272.43} y={449.74} w={405.77} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"two API callbacks "}
          <span style={{ color: "rgb(255, 140, 0)" }}>
            will
          </span>
          {" be run  concurrently"}
        </p>
      </div>
    </B>
    <B x={244.89000000000001} y={733.63} w={1161.77} h={346.37} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"/** Apollo server case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resolvers = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  Mutation: {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    orderBook: d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" (_, { email, book }, { dataSources }) => {},"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  }),"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  Query: {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    books: d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => books),"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  },"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"};"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1206.86} y={779.14} w={405.77} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"use "}
          <span style={{ color: "rgb(255, 140, 0)" }}>
            d4.wrap
          </span>
          {" "}
        </p>
      </div>
    </B>
    <B x={1041.77} y={658.03} w={253.03} h={151.2} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 164 98" style={{ overflow: 'visible', display: 'block' }}>
          <polygon points="82,98 164,49 114.8,49 114.8,0 49.199999999999996,0 49.199999999999996,49 0,49 82,98" fill="rgb(60, 120, 216)" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 14
const P14: Page = () => (
  <Stage bg={BG}>
    <B x={321.26} y={47.83} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          NestJS GraphQL synchronized resolver example with this d4c-queue
        </p>
      </div>
    </B>
    <B x={332.83000000000004} y={216} w={1254.34} h={715.89} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" { Query } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'@nestjs/graphql'"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"import"}</span>{" { synchronized } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"from"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'d4c-queue'"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"delay"}</span>{"("}<span />{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{"<"}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{">("}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" ("}<span>{"resolve, reject"}</span>{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"    setTimeout("}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" ("}<span />{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"      resolve("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'world'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    }, "}<span>{"10"}</span>{" * "}<span>{"1000"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  });"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" TestsResolver {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@Query"}</span>{"("}<span>{"("}<span>{"returns"}</span>{") =>"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}><span>{"/** without @synchronized, two resolver may print 1/2 1/2 2/2 2/2"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"   *  with @synchronized, it prints: 1/2 2/2 2/2 2/2"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"   */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" hello() {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"    "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'hello graphql resolver part: 1/2'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resp = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" delay();"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    "}<span style={{ color: "rgb(166, 226, 46)" }}>{"console"}</span>{".log("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'hello graphql resolver part: 2/2'"}</span>{");"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" resp;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 15
const P15: Page = () => (
  <Stage bg={BG}>
    <B x={227.92000000000002} y={1.54} w={816.17} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          Convenience
        </h1>
      </div>
    </B>
    <B x={1074.94} y={1.54} w={625.63} h={248.4} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" wrap_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun1()"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun2()"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" current_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  wrap_function()"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1071.09} y={317.83} w={629.49} h={166.63} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"current_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C();"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  d4c.apply(async_fun1);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  d4c.apply(async_fun2);"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1092.69} y={560.06} w={592.46} h={195.94} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"current_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span><span>{"("}<span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" ("}<span />{")=>{"}</span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span><span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun1("}<span />{");"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span><span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun2("}<span />{");"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span><span>{"  }"}</span></span>{")"}<span>{"()"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span>{"}"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1150.54} y={490.63} w={155.06} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          OR
        </p>
      </div>
    </B>
    <B x={243.34} y={125.74} w={800.74} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ textAlign: "left", marginBottom: "11.57px" }}>
          Target:
        </p>
        <ul style={{ textAlign: "left", marginTop: "11.57px", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span style={{ textAlign: "start" }}>
              {"start "}
            </span>
            <span>
              async_func2 after async_fun1 is finished
            </span>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              d
            </span>
            <span style={{ textAlign: "start" }}>
              o not want to wait for these two to finish,
            </span>
            <span style={{ textAlign: "start" }}>
              {" as they will block the current event loop"}
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={1189.1200000000001} y={257.66} w={421.97} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(238, 130, 238)" }}>
            OR (use d4c-queue)
          </span>
        </p>
      </div>
    </B>
    <B x={957.69} y={469.8} w={155.83} h={140.4} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 101 91" style={{ overflow: 'visible', display: 'block' }}>
          <polygon points="0,27.3 50.5,27.3 50.5,0 101,45.5 50.5,91 50.5,63.699999999999996 0,63.699999999999996" fill="rgb(255, 153, 0)" />
        </svg>
      </div>
    </B>
    <B x={231} y={511.46} w={716.66} h={302.4} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" current_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// if we do not want to wait these two and "}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// continue the following codes, how?"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun1()"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun2()"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// following code"}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// .."}</span>{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={1116.99} y={756} w={543.86} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          OR (will force next microtask)
        </p>
      </div>
    </B>
    <B x={1092.69} y={874.03} w={592.46} h={195.94} z={20}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" current_function() {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  queueMicrotask("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun1();"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" async_fun2();"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  });"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 16
const P16: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={324} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", fontWeight: "400" }}>
          More introduction to d4c-queue
        </h1>
      </div>
    </B>
  </Stage>
);

// page 17
const P17: Page = () => (
  <Stage bg={BG}>
    <B x={314.32} y={280.03} w={1203.43} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"pass "}
            </span>
            <span style={{ color: "rgb(255, 165, 0)" }}>
              sync
            </span>
            <span>
              {" function into a queue and treat it as async"}
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={356.74} y={357.17} w={1302.17} h={108} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resp = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" d4c.wrap("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{"()=>{"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" fetch("}<span style={{ color: "rgb(166, 226, 46)" }}>{"'https://github.com/'"}</span>{")"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"})();"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={318.94} y={32.4} w={1124.74} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span style={{ textAlign: "start" }}>
              {"Passing arguments and using "}
            </span>
            await
            <span style={{ textAlign: "start" }}>
              {" to get return values "}
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={314.32} y={164.31} w={378.77} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            wrap or Apply
          </li>
        </ul>
      </div>
    </B>
    <B x={691.54} y={224.49} w={1009.03} h={55.54} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" result = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" d4c.apply("}<span>{"("}<span>{"x:"}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span></span>{") =>"}</span>{" x+"}<span>{"1"}</span>{", { args: ["}<span>{"1"}</span>{"] });"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={356.74} y={485.23} w={1302.17} h={135.77} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" resp = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" d4c.wrap("}<span><span>{"()"}</span>{"=>"}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"for"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" i="}<span>{"0"}</span>{";i<"}<span>{"1000000000"}</span>{";i++){    "}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"})();"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={976.97} y={393.43} w={643.37} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          executed in execution n
        </p>
      </div>
    </B>
    <B x={976.97} y={536.91} w={643.37} z={17}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span>
            {"executed in "}
          </span>
          execution
          <span>
            {" n+m"}
          </span>
        </p>
      </div>
    </B>
    <B x={318.94} y={634.89} w={909.51} z={18}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            How to use on arrow function property
          </li>
        </ul>
      </div>
    </B>
    <B x={342.86} y={695.06} w={1251.26} h={384.94} z={19}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" TestController {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@autobind"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// way1 "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{" "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// should be the second line"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  arrowFunctionProperty1(msg: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  arrowFunctionProperty2 = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" () => {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  };"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"}"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"// way2"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C(); "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" res = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" d4c.apply(testController.arrowFunctionProperty2);"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 18
const P18: Page = () => (
  <Stage bg={BG}>
    <B x={313.54} y={47.83} w={478.29} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <p style={{ marginBottom: "11.57px" }}>
              <span style={{ color: "rgb(255, 140, 0)" }}>
                Sub queue system
              </span>
            </p>
          </li>
        </ul>
      </div>
    </B>
    <B x={342.86} y={151.2} w={1234.29} h={444.34} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>{"D4C queues (decorator) injected into your class:\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"-"}</span>{" instance method queues (per instance):\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" default queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" tag1 queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" tag2 queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"-"}</span>{" static method queues\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" default queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" tag1 queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"    -"}</span>{" tag2 queue\n\nD4C instance queues (per D4C object):\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"-"}</span>{" default queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"-"}</span>{" tag1 queue\n"}<span style={{ color: "rgb(166, 226, 46)" }}>{"-"}</span>{" tag2 queue"}</code>
        </pre>
      </div>
    </B>
    <B x={342.86} y={711.26} w={1160.23} h={194.4} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" ServiceAdapter {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"@synchronized"}</span>{"({ tag: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'world'"}</span>{", inheritPreErr: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"true"}</span>{", noBlockCurr: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"true"}</span>{" })"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"static"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" staticMethod(text: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" text;"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={318.94} y={631.03} w={566.23} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            Static method example
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 19
const P19: Page = () => (
  <Stage bg={BG}>
    <B x={492.52} y={216} w={675.77} z={10} t="rotate(0deg)">
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            <span>
              {"{ inheritPreErr: "}
              <span style={{ color: "rgb(255, 160, 122)" }}>
                true
              </span>
              {" }               task1 encounters fail "}
            </span>
            {"   "}
            <span>
              <span>
                <span>
                  task2 auto becomes fail
                </span>
              </span>
            </span>
          </li>
        </ul>
      </div>
    </B>
    <B x={480.17} y={47.83} w={438.17} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            setConcurrency
          </li>
        </ul>
      </div>
    </B>
    <B x={523.37} y={120.34} w={771.43} h={75.6} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" d4c = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" D4C();"}{"\n"}<span style={{ display: "inline-block", width: "1ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"d4c.setConcurrency([{ limit: "}<span>{"10"}</span>{" }]);"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={492.52} y={432} w={1061.49} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"{ noBlockCurr: "}
            <span style={{ color: "rgb(255, 160, 122)" }}>
              {"true "}
            </span>
            {"}                                               - task1 (pass sync) -> force another execution     of event loop, makre sure it becomes async   - task2 (pass async)"}
          </li>
        </ul>
      </div>
    </B>
  </Stage>
);

// page 20
const P20: Page = () => (
  <Stage bg={BG}>
    <B x={245.66} y={51.69} w={1400.91} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          Points of code implementation
        </h2>
      </div>
    </B>
    <B x={451.63} y={286.97} w={988.97} z={12} t="rotate(0deg)">
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <ul style={{ textAlign: "left", marginLeft: "69.43px", listStyleType: "disc", listStylePosition: "outside", display: "inline-block" }}>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"generic FIFO queue class "}
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"overloads method decorators:  "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"parentheses "}
                <span style={{ color: "rgb(238, 130, 238)" }}>
                  vs
                </span>
                {" no parentheses"}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"static "}
                <span style={{ color: "rgb(238, 130, 238)" }}>
                  vs
                </span>
                {" instance methods"}
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"class decorator (QConcurrency): "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"isStatic (static "}
                <span style={{ color: "rgb(238, 130, 238)" }}>
                  vs
                </span>
                {" instance methods)"}
              </li>
            </ul>
          </li>
          <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
            {"task queue implementation "}
            <ul style={{ listStyleType: "square", marginTop: "11.57px", marginBottom: "11.57px", marginLeft: "69.43px", listStylePosition: "outside" }}>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                {"D4C instance "}
                <span style={{ color: "rgb(238, 130, 238)" }}>
                  vs
                </span>
                {" your classes"}
              </li>
              <li style={{ listStyleType: "square", listStylePosition: "outside" }}>
                core algorithm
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
    <B x={764.8299999999999} y={354.86} w={843.94} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", borderTop: "1.54px solid rgb(255, 255, 255)", borderRight: "1.54px solid rgb(255, 255, 255)", borderBottom: "1.54px solid rgb(255, 255, 255)", borderLeft: "1.54px solid rgb(255, 255, 255)", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ color: "rgb(173, 216, 230)" }}>
            {"FIFO "}
            <span style={{ textAlign: "left" }}>
              O(1)
            </span>
            {" queue class"}
          </span>
        </h2>
      </div>
    </B>
    <B x={308.92} y={34.91} w={1334.57} h={1010.19} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"class"}</span>{" Queue<T> {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"private"}</span>{" head: Node<T> | "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{" = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"private"}</span>{" tail: Node<T> | "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{" = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"public"}</span>{" length = "}<span>{"0"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"public"}</span>{" push(data: T) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" node = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" Node(data);"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail.next = node;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"      node.prev = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail = node;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".head = node;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail = node;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".length += "}<span>{"1"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"public"}</span>{" shift() {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".length > "}<span>{"0"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".length -= "}<span>{"1"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" node = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".head;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (node.next) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".head = node.next;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".head.prev = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{"      } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"28"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".head = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"29"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{".tail = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"30"}</span>{"      }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"31"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" node.data;"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"32"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"33"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"undefined"}</span>{";"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"34"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"35"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 22
const P22: Page = () => (
  <Stage bg={BG}>
    <B x={354.87} y={0} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ textAlign: "left" }}>
            method decorators
          </span>
        </h2>
      </div>
    </B>
    <B x={338.23} y={102.52} w={1243.54} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"parentheses "}
          <span style={{ color: "rgb(238, 130, 238)" }}>
            vs
          </span>
          {" no parentheses"}
        </p>
      </div>
    </B>
    <B x={387.93} y={162.7} w={1177.43} h={917.3} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"synchronized"}</span>{"("}<span><span>{" "}</span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span><span>{"  target: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span>{","}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span><span>{"  propertyKey: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{","}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span><span>{"  descriptor: PropertyDescriptor"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span><span>{" "}</span></span>{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"void"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span><span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"export"}</span>{" "}<span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"synchronized"}</span>{"("}<span><span>{"option?: {"}</span></span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span><span><span>{"  tag?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{" | symbol"}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span><span><span><span>{"  inheritPreErr?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"boolean"}</span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span><span><span><span>{"  noBlockCurr?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"boolean"}</span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span><span><span><span>{"}"}</span></span>{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"MethodDecoratorType"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span><span><span><span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"export"}</span>{" "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"synchronized"}</span>{"("}<span><span>{" "}</span></span></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span><span><span><span>{"  targetOrOption?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span>{","}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span><span><span><span>{"  propertyKey?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{","}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span><span><span><span>{"  descriptor?: PropertyDescriptor"}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span><span><span><span>{" "}</span></span>{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"void"}</span>{" | "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"MethodDecoratorType"}</span>{" "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span><span><span>{"  "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"return"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"_methodDecorator"}</span>{"("}<span>{"targetOrOption, propertyKey, descriptor, "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"false"}</span></span>{")"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span><span><span>{"}"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span><span><span>{" "}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span><span><span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"_methodDecorator"}</span>{"("}<span /></span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span><span><span>{"  targetOrOption: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span>{","}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span><span><span>{"  propertyKey: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{","}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span><span><span>{"  descriptor: PropertyDescriptor,"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span><span><span>{"  isConcurrent: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"boolean"}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span><span><span />{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"void"}</span>{" | "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"MethodDecoratorType"}</span>{" "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span><span><span>{"  "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"if"}</span>{" ("}<span>{"checkIfDecoratorOptionObject(targetOrOption)"}</span>{") "}</span></span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span><span>{" "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span><span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"else"}</span>{" "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"28"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"29"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"30"}</span>{"}    "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={995.56} y={196.03} w={458.15} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(173, 216, 230)" }}>
            overload 1
          </span>
        </p>
      </div>
    </B>
    <B x={995.56} y={368.74} w={458.15} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(173, 216, 230)" }}>
            overload 2
          </span>
        </p>
      </div>
    </B>
    <B x={589.72} y={972} w={458.15} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(175, 238, 238)" }}>
            no parentheses case
          </span>
        </p>
      </div>
    </B>
    <B x={602.95} y={887.14} w={785.24} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ color: "rgb(175, 238, 238)" }}>
            parentheses case containing option
          </span>
        </p>
      </div>
    </B>
  </Stage>
);

// page 23
const P23: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={134.92} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          {"static "}
          <span style={{ color: "rgb(238, 130, 238)" }}>
            vs
          </span>
          {" instance methods"}
        </p>
      </div>
    </B>
    <B x={450.86} y={216} w={1018.29} h={668.52} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"injectQueue"}</span>{"("}<span><span>{" "}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span>{"  constructorOrPrototype,"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span>{"  tag: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{" | symbol,"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span>{"  isConcurrent: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"boolean"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span>{" "}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (constructorOrPrototype.prototype) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// constructor, means static method"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (!constructorOrPrototype[queueSymbol]) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"      constructorOrPrototype[queueSymbol] = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" Map<"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"        "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{" | symbol,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"        TaskQueue"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"      >()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// prototype, means instance method"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (constructorOrPrototype[queueSymbol] !== "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"      constructorOrPrototype[queueSymbol] = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// .."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={939.94} y={490.09} w={513.77} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span style={{ fontSize: "32.4px", lineHeight: "42.12px" }}>
            <span style={{ color: "rgb(173, 216, 230)" }}>
              inject queue, also using a symbol to avoid conflict
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={333.6} y={20.75} w={1243.54} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ textAlign: "left" }}>
            method decorators
          </span>
        </h2>
      </div>
    </B>
    <B x={922.97} y={449.2} w={186.69} h={57.09} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 121 37" style={{ overflow: 'visible', display: 'block' }}>
          <defs>
            <clipPath id="shape-mask-1-1626191512639">
              <ellipse rx="60.5" ry="18.5" cx="60.5" cy="18.5" fill="rgba(0, 0, 0, 0)" stroke="#cc0000" strokeWidth="4" />
            </clipPath>
          </defs>
          <ellipse rx="60.5" ry="18.5" cx="60.5" cy="18.5" fill="rgba(0, 0, 0, 0)" stroke="#cc0000" strokeWidth="4" clipPath="url(#shape-mask-1-1626191512639)" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 24
const P24: Page = () => (
  <Stage bg={BG}>
    <B x={229.41} y={19.97} w={1398.29} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ textAlign: "left" }}>
            class decorator
          </span>
        </h2>
      </div>
    </B>
    <B x={281.14} y={134.14} w={1357.71} h={902.93} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"export"}</span>{" "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"QConcurrency"}</span>{"("}<span><span>{" "}</span></span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span><span>{"  queuesParam: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Array"}</span>{"<{"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span><span>{"    limit: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"number"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span><span>{"    tag?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{" | symbol"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span><span>{"    isStatic?: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"boolean"}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span><span>{"  }>"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span><span>{" "}</span>{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"ClassDecorator"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// .. "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** target is constructor */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" "}<span>{"("}<span>{"target"}</span>{") =>"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"    queuesParam.forEach("}<span>{"("}<span>{"queueParam"}</span>{") =>"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (isStatic) {        "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// ** check if static method decorated applied"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"        "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** inject concurrency info for each tag in static method case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (target[concurrentSymbol]?.[usedTag]) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"          target[concurrentSymbol][usedTag] = limit"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"        }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"      } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"//** check if instance method decorated applied"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{"        "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** inject concurrency info for each tag in instance method case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (target.prototype[concurrentSymbol]?.[usedTag]) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{"          target.prototype[concurrentSymbol][usedTag] = limit"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"        }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{"      }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"28"}</span>{"    })"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"29"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"30"}</span>{"}"}</span>
          </code>
        </pre>
      </div>
    </B>
  </Stage>
);

// page 25
const P25: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={27} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ textAlign: "left" }}>
            task queue implementation
          </span>
        </h2>
      </div>
    </B>
    <B x={370.92} y={235.21} w={1168.91} h={817.02} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"async"}</span>{" "}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" ("}<span>{"...args: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"any"}</span>{"[]"}</span>{"): "}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{"<"}<span style={{ fontWeight: "700", color: "rgb(166, 226, 46)" }}>{"any"}</span>{"> "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// .."}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"  "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Assign queues */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" taskQueue: TaskQueue"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" currTaskQueues: TaskQueuesType"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"  "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (d4cObj) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** D4C instance case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    currTaskQueues = d4cObj.queues"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{" && ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[queueSymbol] || "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[queueSymbol] === "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{")) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" ("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[queueSymbol] === "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}><span>{"/** Decorator instance method first time case, using injected queues "}</span></span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span><span style={{ color: "rgb(117, 113, 94)" }}>{"       * in user defined objects*/"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[queueSymbol] = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" Map<"}<span style={{ color: "rgb(166, 226, 46)" }}>{"string"}</span>{" | symbol, TaskQueue>()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"    currTaskQueues = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[queueSymbol]"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"    decoratorConcurrencyLimit = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{"[concurrentSymbol]?.[tag]"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"throw"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Error"}</span>{"(ErrMsg.MissingThisDueBindIssue)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"  }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"22"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"23"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Get sub-queue */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"24"}</span>{"  taskQueue = currTaskQueues.get(tag)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"25"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"26"}</span>{"  "}<span style={{ color: "rgb(117, 113, 94)" }}>{"// .. "}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"27"}</span>{"}  "}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={466.29} y={141.17} w={925.71} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          {"D4C instance "}
          <span style={{ color: "rgb(238, 130, 238)" }}>
            vs
          </span>
          {" your classes"}
        </h3>
      </div>
    </B>
    <B x={995.49} y={432} w={690.43} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span>
            <span style={{ color: "rgb(173, 216, 230)" }}>
              case1: queue is closure variable
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={1041.77} y={823.89} w={641.83} z={14}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p>
          <span>
            <span style={{ color: "rgb(173, 216, 230)" }}>
              case2: instance method decorator
            </span>
          </span>
        </p>
      </div>
    </B>
    <B x={995.49} y={930.34} w={674.23} z={15}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <p style={{ marginBottom: "11.57px" }}>
          <span style={{ color: "rgb(173, 216, 230)" }}>
            {"case3: static method decorator "}
          </span>
        </p>
        <p>
          <span style={{ color: "rgb(173, 216, 230)" }}>
            already injects queue before
          </span>
        </p>
      </div>
    </B>
    <B x={1392} y={617.14} z={16}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="xMidYMid" width="61.71" height="206.74" viewBox="0 0 40 134" style={{ overflow: 'visible', display: 'block' }}>
          <line stroke="rgba(0,0,0,0)" strokeWidth="15" x1="39.42792894722313" y1="132.08356197319748" x2="0" y2="0" />
          <line stroke="#ff9900" strokeWidth="2" x1="39.42792894722313" y1="132.08356197319748" x2="0" y2="0" />
          <path style={{ fill: "rgba(0,0,0,0)" }} stroke="#ff9900" strokeWidth="2" transform="translate(39.42792894722313,132.08356197319748) rotate(-16.621)" d="M -6 -6 L 0 0 L 6 -6" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 26
const P26: Page = () => (
  <Stage bg={BG}>
    <B x={333.6} y={27} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h2 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "87.94px", lineHeight: "114.33px", fontWeight: "400" }}>
          <span style={{ textAlign: "left" }}>
            task queue implementation
          </span>
        </h2>
      </div>
    </B>
    <B x={492.52} y={155.83} w={925.71} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h3 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "60.17px", lineHeight: "78.22px", fontWeight: "400" }}>
          core algorithm
        </h3>
      </div>
    </B>
    <B x={280.37} y={232.97} w={1383.94} h={683.49} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Detect if the queue is running or not, use promise to wait it if it is running */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" result"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" err: "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Error"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"let"}</span>{" task: Task"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (taskQueue.runningTask === taskQueue.concurrency) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" promise = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{"("}<span><span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"function"}</span>{" ("}<span>{"resolve"}</span>{") "}</span>{"{"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"        task = {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"          unlock: resolve,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"          preError: "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"null"}</span>{","}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"          inheritPreErr: option?.inheritPreErr,"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"        }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"      })"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"      taskQueue.queue.push(task)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" promise"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"      taskQueue.runningTask += "}<span>{"1"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (option?.noBlockCurr) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"      taskQueue.runningTask += "}<span>{"1"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{".resolve()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"20"}</span>{"      taskQueue.runningTask += "}<span>{"1"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"21"}</span>{"    }"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={492.52} y={615.71} w={161.26} h={45.02} z={13}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 105 29" style={{ overflow: 'visible', display: 'block' }}>
          <defs>
            <clipPath id="shape-mask-2-1626275328825">
              <ellipse rx="52.259" ry="14.58865" cx="52.259" cy="14.58865" fill="rgba(0, 0, 0, 0)" stroke="#ff9900" strokeWidth="4" />
            </clipPath>
          </defs>
          <ellipse rx="52.259" ry="14.58865" cx="52.259" cy="14.58865" fill="rgba(0, 0, 0, 0)" stroke="#ff9900" strokeWidth="4" clipPath="url(#shape-mask-2-1626275328825)" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 27
const P27: Page = () => (
  <Stage bg={BG}>
    <B x={308.92} y={0} w={1326.86} h={570.86} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Run the task */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (task?.preError) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"      err = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"new"}</span>{" PreviousTaskError(task.preError.message ?? task.preError)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"    } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"try"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** this will be constructor function for static method case */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" value = func.apply("}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"this"}</span>{", args)"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"        "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Detect if it is a async/promise function or not */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{"        "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (value && "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"typeof"}</span>{" value.then === "}<span style={{ color: "rgb(166, 226, 46)" }}>{"'function'"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"          result = "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"await"}</span>{" value"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"        } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"else"}</span>{" {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"          result = value"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{"        }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"      } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"catch"}</span>{" (error) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"        err = error"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"17"}</span>{"      }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"18"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"19"}</span>{"    taskQueue.runningTask -= "}<span>{"1"}</span></span>
          </code>
        </pre>
      </div>
    </B>
    <B x={301.97} y={570.86} w={1340.74} h={490.63} z={11}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", overflow: "hidden", position: "relative", width: "100%", height: "100%" }}>
        <pre style={{ fontFamily: "Courier, monospace", fontSize: "24.69px", lineHeight: "29.31px", textAlign: "left", whiteSpace: "pre-wrap", height: "100%" }}>
          <code style={{ color: "rgb(221, 221, 221)", whiteSpace: "pre", overflowWrap: "normal", paddingTop: "7.71px", paddingRight: "7.71px", paddingBottom: "7.71px", paddingLeft: "7.71px", backgroundColor: "rgb(39, 40, 34)", fontFamily: "Courier, monospace", fontSize: "24.69px", height: "100%", display: "block", overflow: "auto" }}>
            <span><span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"1"}</span>{"    "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** After the task is executed, check the following tasks */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"2"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (taskQueue.queue.length > "}<span>{"0"}</span>{") {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"3"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"const"}</span>{" nextTask: Task = taskQueue.queue.shift()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"4"}</span>{"      "}<span style={{ color: "rgb(117, 113, 94)" }}>{"/** Pass error to next task */"}</span>{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"5"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (err && nextTask.inheritPreErr) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"6"}</span>{"        nextTask.preError = err"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"7"}</span>{"      }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"8"}</span>{"      nextTask.unlock()"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"9"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"10"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"11"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"if"}</span>{" (err) {"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"12"}</span>{"      "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"throw"}</span>{" err"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"13"}</span>{"    }"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"14"}</span>{" "}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"15"}</span>{"    "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"return"}</span>{" result"}{"\n"}<span style={{ display: "inline-block", width: "2ch", paddingRight: "18.51px", boxSizing: "content-box", textAlign: "right", opacity: "0.6", userSelect: "none" }}>{"16"}</span>{"  } "}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"as"}</span>{" (...args: Parameters<"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"typeof"}</span>{" func>) => "}<span style={{ color: "rgb(166, 226, 46)" }}>{"Promise"}</span>{"<UnwrapPromise<"}<span style={{ fontWeight: "700", color: "rgb(249, 38, 114)" }}>{"typeof"}</span>{" func>>"}</span>
          </code>
        </pre>
      </div>
    </B>
    <B x={575.54} y={756} w={137.6} h={95.47} z={12}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "0px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 89 62" style={{ overflow: 'visible', display: 'block' }}>
          <defs>
            <clipPath id="shape-mask-1-1626275293919">
              <ellipse rx="44.594" ry="30.9402" cx="44.594" cy="30.9402" fill="rgba(0, 0, 0, 0)" stroke="#ff9900" strokeWidth="4" />
            </clipPath>
          </defs>
          <ellipse rx="44.594" ry="30.9402" cx="44.594" cy="30.9402" fill="rgba(0, 0, 0, 0)" stroke="#ff9900" strokeWidth="4" clipPath="url(#shape-mask-1-1626275293919)" />
        </svg>
      </div>
    </B>
  </Stage>
);

// page 28
const P28: Page = () => (
  <Stage bg={BG}>
    <B x={338.23} y={410.4} w={1243.54} z={10}>
      <div style={{ fontFamily: "\"Open Sans\", sans-serif", fontSize: "46.29px", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "60.17px", textAlign: "center", overflowWrap: "break-word", position: "relative", width: "100%" }}>
        <h1 style={{ fontFamily: "Montserrat, Helvetica, sans-serif", fontSize: "115.71px", lineHeight: "150.43px", marginBottom: "17.36px", fontWeight: "400" }}>
          Thank you!
        </h1>
        <p>
          {"Q & A time "}
        </p>
      </div>
    </B>
  </Stage>
);

export const meta: SlideMeta = {
  title: "COSCUP 2021 · d4c-queue",
  createdAt: "2021-07-10T00:00:00.000Z",
};

export default [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P26, P27, P28] satisfies Page[];
