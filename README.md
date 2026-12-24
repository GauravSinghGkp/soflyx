# Soflyx website

The website of Soflyx, the company behind Dexto and PaisaNote: https://www.soflyx.com

Built with Astro and Tailwind CSS. Every page is plain HTML, hosted on Netlify.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321, updates as you edit
npm run build    # writes the finished site to dist/
npm run check    # looks for mistakes in the code
```

## Where things are

| To change                                 | Edit                                        |
| ----------------------------------------- | ------------------------------------------- |
| Address, phone, email, business hours     | `src/config/business.ts`                    |
| Menu and footer links                     | `src/config/navigation.ts`                  |
| What the site says about Dexto, PaisaNote | `src/data/apps.ts`                          |
| Home page sections                        | `src/components/home/`                      |
| Live demos                                | `src/components/dexto/`, `src/components/paisanote/` |
| Logo                                      | `src/components/ui/Logo.astro`, and the icons in `public/` |
| Colours and font                          | `src/styles/global.css`                     |
| Pages, including privacy and terms        | `src/pages/`                                |

The address is empty until it is copied from the Udyam certificate into `src/config/business.ts`. Until then
the live site leaves it out, and `npm run dev` shows a yellow reminder.

## Publish it

Pushing to `main` builds and publishes the site on Netlify. Its settings are in `netlify.toml`.

Don't move or rename these two:

- `public/app-ads.txt` lets AdMob verify PaisaNote's ads.
- `src/pages/spend-wise-privacy-policy.html` is PaisaNote's own privacy policy. The app and its Google Play
  listing link to it.
