// Redirige a HTTPS si alguien entra por http:// (en producción también configúralo en el servidor)
if (location.protocol === 'http:' && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
  location.replace('https:' + location.href.substring(location.protocol.length));
}
