# Preparing a paid version (not implemented)

**Today the full app is public.** Anyone with the site or repository address can use and copy it.
The demo is a separate, smaller copy. It does not protect the full version.

## Before selling
1. Publish only `demo/` publicly.
2. Take the full files off public GitHub Pages and out of the public repository.
   Copies already downloaded, forked or cached cannot be recalled.

## Adding Gumroad verification later
- The buyer enters a licence key on a page of your site.
- A small server function (not the browser) checks it using Gumroad's licence verification,
  limits repeated attempts, and handles refunds.
- Only after a successful check does the server deliver the full files.
- Secrets and access tokens stay in the server's settings, never in HTML or JavaScript.
- A check done only in the browser can be bypassed. Buyers can still copy what they receive.

Check Gumroad's current documentation and your host's terms before building this.
