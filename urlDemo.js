import url from 'url'

const urlString = 'https://www.google.com/search?q=hello+word'

// URL Object
const urlObj = new URL(urlString)
console.log(urlObj)

// format()
console.log(url.format(urlObj))

// import.meta.url - file URL
console.log(import.meta.url)

// fileURLToPath()
console.log(url.fileURLToPath(import.meta.url))

const paramns = new URLSearchParams(urlObj.search)
console.log(paramns.get('q'))
paramns.append('limit', '5')
paramns.delete('limit')
console.log(paramns)
