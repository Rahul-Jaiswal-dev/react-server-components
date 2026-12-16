// import { use } from "react";
// // createFromFetch is a React Server Components (RSC) client API used to 
// // consume a React Server Components (Flight) response returned by fetch().
// import { createFromFetch } from "react-server-dom-webpack/client";
import { createRoot } from "react-dom/client";
import {
  createFromReadableStream
} from 'react-server-dom-webpack/client';


import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));

async function loadRSC() {
  const response = await fetch('/react', {
    headers: {
      Accept: 'text/x-component'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch RSC');
  }

  // This is the ReadableStream<Uint8Array>
  const stream = response.body;

  const rscResponse = createFromReadableStream(stream);

  root.render(rscResponse);
}

loadRSC();

// const root = createRoot(document.getElementById("root"));
// root.render(<Root />);

// const cache = new Map();

// function Root() {
//   let content = cache.get("home");
//   if (!content) {
//     content = createFromFetch(fetch("/react"));
//     cache.set("home", content);
//     // rsc data(RSC payload)
// // 0:"$L1"
// // 2:"$Sreact.suspense"
// // 4:I{"id":"./src/Counter.js","chunks":["client0"],"name":"Counter"}
// // 1:["$","div",null,{"className":"main","children":[["$","$2",null,{"fallback":["$","div",null,{"children":"loading..."}],"children":"$L3"}],["$","$L4",null,{}]]}]
// // 3:[["$","div",null,{"children":["Before: ","Mon, 14 Dec 2026 11:30:20 GMT"]}],["$","div",null,{"children":["After: ","Mon, 14 Dec 2026 11:30:21 GMT"]}]]
//   }

//   return (
//     <>
//       {use(content)}
//     </>
//   );
// }
