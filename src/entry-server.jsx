import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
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

export function render(url) {
  return new Promise((resolve, reject) => {
    const errors = [];
    const chunks = [];
    const sink = new Writable({
      write(chunk, _enc, cb) {
        chunks.push(chunk);
        cb();
      },
    });
    sink.on('finish', () => {
      if (errors.length) {
        reject(errors[0]);
      } else {
        resolve(chunks.map((chunk) => chunk.toString('utf8')).join(''));
      }
    });

    const { pipe } = renderToPipeableStream(tree(url), {
      onAllReady() { pipe(sink); },
      onShellError: reject,
      onError(err) { errors.push(err); },
    });
  });
}