/** JSON that is safe inside a <script> element. Undefined values are dropped. */
export const jsonScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
