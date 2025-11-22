import '@testing-library/jest-dom';

import { TextEncoder, TextDecoder } from 'util';

import fetchMock from "jest-fetch-mock";

fetchMock.enableMocks();

Object.assign(global, { TextDecoder, TextEncoder });