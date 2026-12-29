import { createCsrfMiddleware, createStart } from '@tanstack/react-start'

// Server functions accept same-origin calls only.
export const startInstance = createStart(() => ({
  requestMiddleware: [
    createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === 'serverFn' }),
  ],
}))
