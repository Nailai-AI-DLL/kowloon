// Transfer decompressed buffers without copying. A blocked blob worker falls back
// to the main thread's native decompression stream.
export async function inflate(res: Response) {
  const blob = await res.blob()
  if (typeof Worker !== 'undefined') {
    const url = URL.createObjectURL(
      new Blob(
        [
          `onmessage=async({data})=>{
 try { const buffer=await new Response(data.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()
 postMessage(buffer,[buffer]) } catch { postMessage(null) }
 }`,
        ],
        { type: 'text/javascript' },
      ),
    )
    let worker: Worker | undefined
    try {
      worker = new Worker(url)
      const bytes = await new Promise<ArrayBuffer | null>(resolve => {
        const w = worker!
        w.onmessage = e => resolve(e.data)
        w.onerror = () => resolve(null)
        w.postMessage(blob)
      })
      if (bytes) return bytes
    } catch {
    } finally {
      worker?.terminate()
      URL.revokeObjectURL(url)
    }
  }
  return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
