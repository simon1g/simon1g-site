import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import './i18n';
import App from './App.jsx';
import { SoundProvider } from './context/SoundContext.jsx';

const tree = (url) => (
  <StaticRouter location={url}>
    <SoundProvider>
      <App />
    </SoundProvider>
  </StaticRouter>
);

// Pass 1: lets React load the lazy() route chunks (output is discarded)
function warmUp(url) {
  return new Promise((resolve, reject) => {
    const errors = [];
    const sink = new Writable({
      write(_chunk, _enc, cb) { cb(); },
    });
    sink.on('finish', () => (errors.length ? reject(errors[0]) : resolve()));

    const { pipe } = renderToPipeableStream(tree(url), {
      onAllReady() { pipe(sink); },
      onShellError: reject,
      onError(err) { errors.push(err); },
    });
  });
}

export async function render(url) {
  await warmUp(url);
  // Pass 2: chunks are loaded now, so everything renders inline
  // (no "Loading..." fallback, no hidden <div> + swap script)
  return renderToString(tree(url));
}