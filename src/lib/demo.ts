export const standalone = window.location.protocol === 'file:';
export const demoMode = standalone || new URLSearchParams(window.location.search).get('demo') === '1';
