const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i

/**
 * True when the browser is drawing 3D on the processor because there is no
 * usable graphics card. The corridor runs at about a frame a second there and
 * locks up the page.
 */
export function isSoftwareRendered(
  gl: WebGLRenderingContext | WebGL2RenderingContext
): boolean {
  const info = gl.getExtension("WEBGL_debug_renderer_info")
  const name: unknown = gl.getParameter(
    info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER
  )
  return typeof name === "string" && SOFTWARE.test(name)
}
