# Leo Automotives website

Static website for Leo Automotives, Hosur (https://leoautomotives.com).
Plain HTML, CSS and JavaScript: no build step, no database.

## Pages
Home, About us, Capabilities, Infrastructure, Products, Quality, Team, Contact.

## Deploying on Hostinger
1. Hostinger hPanel › Websites › your site › **Git** (Advanced › Git).
2. Repository: `https://github.com/jagdeeshg1997-cmd/Leo-automotives.git`, branch `main`, install path left empty (deploys to `public_html`).
3. Click **Create**, then **Deploy**. Turn on **Auto deployment** to publish every push to `main`.
4. The `.htaccess` file forces HTTPS, redirects www to leoautomotives.com, and blocks other sites from embedding the photos.

## Domain (registered at GoDaddy)
Point the domain to Hostinger, either:
- **Nameservers (simplest):** in GoDaddy › My Products › leoautomotives.com › DNS › Nameservers › Change › "I'll use my own nameservers", enter the two Hostinger nameservers shown in hPanel (for example `ns1.dns-parking.com`, `ns2.dns-parking.com`).
- **Or DNS records:** keep GoDaddy nameservers and set the `A` record for `@` to the IP shown in hPanel, and a `CNAME` for `www` to `leoautomotives.com`.

Then enable the free SSL certificate in hPanel › Security › SSL.

Designed and developed by Webapp Studio – https://www.webappstudio.in
