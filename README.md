# Q1 2027 revenue forecast (static page behind a password)

Deploy (needs your Vercel login):

    cd q1-forecast-site
    npx vercel login
    npx vercel link --yes --project q1-2027-forecast --scope vbw
    npx vercel env add SITE_PASSWORD production      # paste the password when asked; mark it sensitive
    npx vercel deploy --prod

The password gate is middleware.js (HTTP basic auth: any username, the password is SITE_PASSWORD).
If SITE_PASSWORD is not set the site returns 503 and stays locked.
Fonts in /fonts are trial cuts of ABC Oracle and GT Pressura Mono; license them before wider use.
