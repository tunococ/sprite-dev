import { defineConfig, mergeConfig } from 'vite'
import baseConfig from './vite.config.js'

export default defineConfig((env) => {
  // Resolve the base config whether it's an object or a function
  const resolvedBase =
    typeof baseConfig === 'function' ? baseConfig(env) : baseConfig

  return mergeConfig(resolvedBase, {
    server: {
      host: true,
      allowedHosts: true,
    },
  })
})
