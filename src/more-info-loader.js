const moduleUrl = new URL('/hacsfiles/soft-home-card/soft-home-more-info.js', location.origin);

async function loadMoreInfo() {
  let revision;
  try {
    const response = await fetch(moduleUrl, { method: 'HEAD', cache: 'no-store', redirect: 'error' });
    if (response.ok) {
      revision = response.headers.get('ETag') || response.headers.get('Last-Modified');
    }
  } catch {
    // A fresh module URL also works when the server cannot answer HEAD.
  }
  moduleUrl.searchParams.set('revision', revision || String(Date.now()));
  await import(moduleUrl.href);
}

loadMoreInfo().catch(error => console.warn('Soft Home could not load the HACS more-info module.', error));
