import React from 'react';

// Power Toggle Icons
export const PowerOnIcon = () => (
  <svg 
    viewBox="0 0 512 512" 
    width="24" 
    height="24" 
    fill="currentColor"
    style={{ display: 'block' }}
  >
    <path d="M96 416V96l320 160z" />
  </svg>
);

export const PowerOffIcon = () => (
  <svg 
    viewBox="0 0 512 512" 
    width="24" 
    height="24" 
    fill="currentColor"
    style={{ display: 'block' }}
  >
    <path d="M288 96h96v320h-96zM96 416h96V96H96z" />
  </svg>
);

export const FansIcon = () => (
  <svg 
    viewBox="0 0 512 512" 
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    style={{ display: 'block' }}
  >
    <path d="M352.57 128c-28.09 0-54.09 4.52-77.06 12.86l12.41-123.11C289 7.31 279.81-1.18 269.33.13 189.63 10.13 128 77.64 128 159.43c0 28.09 4.52 54.09 12.86 77.06L17.75 224.08C7.31 223-1.18 232.19.13 242.67c10 79.7 77.51 141.33 159.3 141.33 28.09 0 54.09-4.52 77.06-12.86l-12.41 123.11c-1.05 10.43 8.11 18.93 18.59 17.62 79.7-10 141.33-77.51 141.33-159.3 0-28.09-4.52-54.09-12.86-77.06l123.11 12.41c10.44 1.05 18.93-8.11 17.62-18.59-10-79.7-77.51-141.33-159.3-141.33zM256 288a32 32 0 1 1 32-32 32 32 0 0 1-32 32z"/>
  </svg>
);

export const TemperatureIcon = () => (
  <svg
    viewBox="0 0 320 512"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    style={{ display: 'block' }}
  >
    <path d="M176 322.9V160c0-8.75-7.25-16-16-16s-16 7.25-16 16v162.9c-18.62 6.625-32 24.25-32 45.13c0 26.5 21.5 48 48 48s48-21.5 48-48C208 347.1 194.6 329.5 176 322.9zM272 278.5V112c0-61.87-50.12-112-111.1-112S48 50.13 48 112v166.5c-19.75 24.75-32 55.5-32 89.5c0 79.5 64.5 143.1 144 143.1S304 447.5 304 368C304 334 291.8 303.1 272 278.5zM160 448c-44.13 0-80-35.87-80-79.1c0-25.5 12.25-48.88 32-63.75v-192.3c0-26.5 21.5-48 48-48s48 21.5 48 48v192.3c19.75 14.75 32 38.25 32 63.75C240 412.1 204.1 448 160 448z"/>
  </svg>
);

export const DiningRoomIcon = () => (
  <svg
    id="plate"
    style={{ enableBackground: "new 0 0 32 32", display: "block" }}
    version="1.1"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
  >
    <g>
      <path d="M16,2C8.3,2,2,8.3,2,16s6.3,14,14,14s14-6.3,14-14S23.7,2,16,2z M16,28C9.4,28,4,22.6,4,16S9.4,4,16,4s12,5.4,12,12   S22.6,28,16,28z"/>
      <path d="M16,7c-5,0-9,4-9,9s4,9,9,9s9-4,9-9S21,7,16,7z M16,23c-3.9,0-7-3.1-7-7s3.1-7,7-7s7,3.1,7,7S19.9,23,16,23z"/>
      <path d="M21,15c-0.6,0-1,0.4-1,1c0,2.2-1.8,4-4,4c-0.6,0-1,0.4-1,1s0.4,1,1,1c3.3,0,6-2.7,6-6C22,15.4,21.6,15,21,15z"/>
      <path d="M16,10.9c-0.1-0.5-0.6-0.9-1.2-0.8c-1.4,0.3-2.7,1.1-3.6,2.3c-0.3,0.4-0.2,1.1,0.2,1.4c0.2,0.1,0.4,0.2,0.6,0.2   c0.3,0,0.6-0.1,0.8-0.4c0.6-0.8,1.4-1.3,2.4-1.5C15.7,12,16.1,11.4,16,10.9z"/>
    </g>
  </svg>
);

export const BedroomIcon = () => (
  <svg
    height="24"
    width="24"
    viewBox="0 0 32 32"
    style={{
      fillRule: "evenodd",
      clipRule: "evenodd",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeMiterlimit: 2,
      display: "block"
    }}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      height="2.934"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
      width="1.734"
      x="2"
      y="22.455"
    />
    <rect
      height="2.934"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
      width="1.734"
      x="28.266"
      y="22.455"
    />
    <path
      d="M2,16.938l0,3.974l28,-0l-0,-3.974c-0,-0.731 -0.594,-1.324 -1.325,-1.324l-25.35,-0c-0.731,-0 -1.325,0.593 -1.325,1.324Z"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
    />
    <path
      d="M4.312,8.862l0,6.752l23.376,-0l-0,-6.752c-0,-1.242 -0.496,-2.251 -1.106,-2.251l-21.164,0c-0.61,0 -1.106,1.009 -1.106,2.251Z"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
    />
    <rect
      height="1.543"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
      width="28"
      x="2"
      y="20.912"
    />
    <path
      d="M14.583,13.368c0,-0.413 -0.335,-0.748 -0.748,-0.748l-6.535,0c-0.413,0 -0.748,0.335 -0.748,0.748l-0,1.497c-0,0.413 0.335,0.749 0.748,0.749l6.535,-0c0.413,-0 0.748,-0.336 0.748,-0.749l0,-1.497Z"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
    />
    <path
      d="M25.448,13.368c0,-0.413 -0.335,-0.748 -0.748,-0.748l-6.535,0c-0.413,0 -0.748,0.335 -0.748,0.748l-0,1.497c-0,0.413 0.335,0.749 0.748,0.749l6.535,-0c0.413,-0 0.748,-0.336 0.748,-0.749l0,-1.497Z"
      style={{ fill: "none", stroke: "#000", strokeWidth: "0.7px" }}
    />
  </svg>
);

export const LivingRoomIcon = () => (
  <svg
    data-name="Layer 3 copy"
    id="Layer_3_copy"
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    style={{ display: 'block' }}
  >
    <title />
    <path d="M86.35,49.83A8,8,0,0,0,80,42.41V39c0-4.53-4-8-8.5-8h-43C24,31,20,34.43,20,39v3.45a8,8,0,0,0-6.35,7.43,7.32,7.32,0,0,0,3.17,5.94L20.53,69H25V68H75v1h4.24l3.65-13A7.34,7.34,0,0,0,86.35,49.83Zm-2.15,0a5.5,5.5,0,1,1-5.5-5.5A5.51,5.51,0,0,1,84.21,49.83ZM62,57l-1.32-3H72.37A6.36,6.36,0,0,0,75,56.07V57Zm-37-.78A7.2,7.2,0,0,0,27.62,54H39.3L38,57H25ZM60,59v7H40V59ZM40.18,57l1.32-3h17l1.32,3ZM42,52V33H58V52ZM78,39v3.45a7.44,7.44,0,0,0-6.65,7.51A9.16,9.16,0,0,0,71.49,52H60V33H71.5C74.92,33,78,35.54,78,39ZM28.5,33H40V52H28.51a9.16,9.16,0,0,0,.13-2.08A7.44,7.44,0,0,0,22,42.41V39C22,35.54,25.08,33,28.5,33ZM15.79,49.83a5.5,5.5,0,1,1,5.5,5.5A5.51,5.51,0,0,1,15.79,49.83ZM22.06,67,19.28,56.93a6.76,6.76,0,0,0,1.91.34c.66,0,1.81,0,1.81-.2V67ZM25,59H38v7H25Zm37,7V59H75v7Zm15.71,1H77V57c0,.21,1.18.32,1.93.32A6.66,6.66,0,0,0,80.58,57Z" />
  </svg>
);

export const RoomIcon = () => (
  <svg
    height="32"
    id="svg8"
    version="1.1"
    viewBox="0 0 8.4666665 8.4666669"
    width="32"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="layer1" transform="translate(0,-288.53332)">
      <path
        d="m 0.76176871,292.66033 6.58752319,0.0118"
        id="path4439"
        style={{
          opacity: 1,
          fill: "none",
          fillOpacity: 1,
          fillRule: "nonzero",
          stroke: "#000000",
          strokeWidth: 1.01133358,
          strokeLinecap: "square",
          strokeLinejoin: "miter",
          strokeMiterlimit: 4,
          strokeDasharray: "none",
          strokeDashoffset: 6.80813837,
          strokeOpacity: 1,
          paintOrder: "stroke fill markers"
        }}
      />
      <path
        d="m 0.76176871,290.8865 v 4.56145 -2.78762"
        id="path4441"
        style={{
          opacity: 1,
          fill: "#000000",
          fillOpacity: 1,
          fillRule: "nonzero",
          stroke: "#000000",
          strokeWidth: 1.01133358,
          strokeLinecap: "square",
          strokeLinejoin: "miter",
          strokeMiterlimit: 4,
          strokeDasharray: "none",
          strokeDashoffset: 6.80813837,
          strokeOpacity: 1,
          paintOrder: "stroke fill markers"
        }}
      />
      <path
        d="m 1.0514956,291.63151 1.8854119,0.86424"
        id="path4443"
        style={{
          opacity: 1,
          fill: "#000000",
          fillOpacity: 1,
          fillRule: "nonzero",
          stroke: "#000000",
          strokeWidth: 1.01133358,
          strokeLinecap: "square",
          strokeLinejoin: "miter",
          strokeMiterlimit: 4,
          strokeDasharray: "none",
          strokeDashoffset: 6.80813837,
          strokeOpacity: 1,
          paintOrder: "stroke fill markers"
        }}
      />
      <path
        d="m 0.76176871,294.43417 6.58752319,0.0118"
        id="path4765"
        style={{
          opacity: 1,
          fill: "none",
          fillOpacity: 1,
          fillRule: "nonzero",
          stroke: "#000000",
          strokeWidth: 1.01133358,
          strokeLinecap: "square",
          strokeLinejoin: "miter",
          strokeMiterlimit: 4,
          strokeDasharray: "none",
          strokeDashoffset: 6.80813837,
          strokeOpacity: 1,
          paintOrder: "stroke fill markers"
        }}
      />
      <path
        d="m 7.7861566,292.67273 v 2.25488"
        id="path4767"
        style={{
          opacity: 1,
          fill: "#000000",
          fillOpacity: 1,
          fillRule: "nonzero",
          stroke: "#000000",
          strokeWidth: 1.01133358,
          strokeLinecap: "square",
          strokeLinejoin: "miter",
          strokeMiterlimit: 4,
          strokeDasharray: "none",
          strokeDashoffset: 6.80813837,
          strokeOpacity: 1,
          paintOrder: "stroke fill markers"
        }}
      />
    </g>
  </svg>
);

// Export all icons together
export default {
  PowerOnIcon,
  PowerOffIcon,
  FansIcon,
  TemperatureIcon,
  DiningRoomIcon,
  BedroomIcon,
  LivingRoomIcon,
  RoomIcon,
};