# Vercel deployment of the accounts site

These two files are the whole deployment: Vercel runs `node build.mjs`, which pulls the app from GitHub
(branch `KMS_REF`, default `accounts`) without the large data folders, and produces a static app shell plus one
`/api` function (Build Output API v3). See docs/ACCOUNTS.md for the environment variables.
