import { createRouter } from '@tanstack/react-router'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

export interface RouterContext {
  isLoading: boolean
}

// Create a new router instance
export const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {
      isLoading: false,
    } as RouterContext,

    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  })

  return router
}
