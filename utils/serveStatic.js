import path from 'node:path'
import fs from 'node:fs/promises'

export async function serveStatic(req, res, baseDir) {

  const publicPath = path.join(baseDir, 'public')
  const mainPath = path.join(publicPath, req.url === '/' ? 'index.html' : req.url)

  const ext = path.extname(mainPath)
  const contentType = getContentType(ext)

  try {
    const content = await fs.readFile(mainPath)
    sendResponse(res, 200, contentType, content)
  } catch (err) {
    if(err.code === 'ENOENT'){
      const errorPath = path.join(publicPath, '404.html')
      const content = await fs.readFile(errorPath)
      sendResponse(res, 404, 'text/html', content)
    }else{
      console.log(err)
      sendResponse(res, 500, 'text/html', `<html><h1>Server Error: ${err.code}</h1></html>`)
    }

  }
}

export function sendResponse(res, statusCode, contentType, payLoad){
    res.statusCode = statusCode;
    res.setHeader('Content-Type', contentType)
    res.end(payLoad)
}

export function getContentType(ext) {

  const types = {
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml"
  }
  
  return types[ext.toLowerCase()] || "text/html"
}