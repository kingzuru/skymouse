# Static runtime security

The Dockerfile is the source-controlled alternative to Coolify's generated static build. It builds the Next.js export with a pinned Node builder and serves only the static files through pinned Nginx/Alpine. The Nginx routing retains the previous preview's relative redirects, extensionless paths, and custom 404. TLS remains at the existing ingress; this image exposes HTTP port 80 only and contains no certificate or private key.

## Security review

The previously scanned Nginx/Alpine image had BusyBox packages at 1.37.0-r31, affected by CVE-2026-124747, CVE-2026-140044 and CVE-2026-38754. Pin all three packages to 1.37.0-r35 and their required musl dependency to 1.2.6-r5. This is an explicit patch, not an unrestricted OS upgrade.

Build and test privately:
```sh
docker build --platform linux/amd64 -t skymouse-runtime:test .
docker run --rm -d --name skymouse-runtime-test -p 127.0.0.1:18080:80 skymouse-runtime:test
sh deploy/verify-runtime.sh skymouse-runtime-test http://127.0.0.1:18080
docker rm -f skymouse-runtime-test
```

CI enforces npm audit, lint, type checking, static build, exact runtime package versions, route smoke tests and a Trivy HIGH/CRITICAL image scan. The scanner examines an image archive without mounting the Docker socket. Do not promote an image whose scan or smoke tests fail. Record the tested commit and image ID before promotion; rescan the exact image at release time.

For Coolify promotion, select the repository Dockerfile build pack, port 80, and the explicitly approved commit. Keep existing domains, proxy, TLS, DNS and email settings unchanged. Verify privately first; do not enable public routing or promote production without approval.

Package repositories and vulnerability databases change over time. Pinned package versions may become unavailable; update the base digest and package pins in a reviewed security PR, rebuild, smoke-test, and rescan. Never weaken the scan gate to bypass a finding. Pins and the npm lockfile make inputs reviewable, not a guarantee of bit-for-bit identical exports or permanent availability.
