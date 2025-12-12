import { getAssetFromKV } from '@cloudflare/kv-asset-handler'

// Configure asset handling
const DEBUG = false

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event))
})

async function handleRequest(event) {
  const url = new URL(event.request.url)
  
  try {
    // Serve static assets from KV
    const options = {
      cacheControl: {
        browserTTL: 60 * 60 * 24 * 30, // 30 days
        edgeTTL: 60 * 60 * 24 * 30,
        bypassCache: DEBUG,
      },
    }

    // Try to serve the asset
    try {
      return await getAssetFromKV(event, options)
    } catch (e) {
      // If asset not found and it's not a file extension, serve index.html for SPA routing
      if (!url.pathname.includes('.')) {
        const notFoundResponse = await getAssetFromKV(event, {
          mapRequestToAsset: req => new Request(`${new URL(req.url).origin}/index.html`, req),
        })
        return new Response(notFoundResponse.body, {
          ...notFoundResponse,
          status: 200,
        })
      }
      
      throw e
    }
  } catch (e) {
    // Return a 404 for actual errors
    return new Response(`Error: ${e.message}`, { status: 404 })
  }
}
