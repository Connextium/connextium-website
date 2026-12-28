# Connextium website

Static HTML, CSS and JavaScript with locally hosted Geist fonts. No build step is required.

## Local preview

Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000/.

## Deployment

Vercel tracks `main` in the `connextium-website` project. Successful production deployments update [www.connextium.xyz](https://www.connextium.xyz/). The root domain [connextium.xyz](https://connextium.xyz/) redirects to the same site.

The separate `connextium-review` project does not control either custom domain. Keep Vercel Authentication enabled on the production project during private review.
