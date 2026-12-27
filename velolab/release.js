// Keep the release-page link as a working fallback without JavaScript or API access.
(async () => {
  const repository = 'Whiteware-Lab/VeloLab-releases';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    if (!response.ok) return;
    const release = await response.json();
    if (release.draft || release.prerelease) return;
    const match = /^v(\d+\.\d+\.\d+)-build\.(\d+)$/.exec(release.tag_name);
    if (!match || !Array.isArray(release.assets)) return;
    const filename = `velolab-${match[1]}-build.${match[2]}-android.apk`;
    const asset = release.assets.find(item => item.name === filename && item.state === 'uploaded');
    const expectedUrl = `https://github.com/${repository}/releases/download/${release.tag_name}/${filename}`;
    if (!asset || asset.browser_download_url !== expectedUrl) return;
    document.getElementById('download-apk').href = expectedUrl;
    document.getElementById('release-info').textContent = `Versione ${match[1]} · build ${match[2]} · APK Android ufficiale.`;
  } catch {
    // The existing link still opens GitHub's latest release.
  } finally {
    clearTimeout(timeout);
  }
})();
