import { initializeFaro, getWebInstrumentations } from '@grafana/faro-web-sdk';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';
import { env } from '../config';

const url = env('VITE_FARO_URL');

if (url) {
  initializeFaro({
    url,
    app: { name: 'frontend', version: '1.0.0', environment: 'production' },
    instrumentations: [...getWebInstrumentations(), new TracingInstrumentation()],
  });
}
