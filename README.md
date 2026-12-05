# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Automatic GitHub Pages publishing

1. Connect this project to GitHub in Lovable's Project settings → Git.
2. In the new GitHub repository, open **Settings → Pages** and select **GitHub Actions** under **Source**.
3. Open **Actions → Publish portfolio to GitHub Pages → Run workflow** for the first deployment. Later pushes to the repository's default branch publish automatically.

The workflow tests the routing, exports all four pages to static HTML, verifies the export, and publishes only `dist/client`. GitHub supplies the correct address prefix automatically, including repository sites and root/custom-domain sites. Refreshing `/certifications/`, `/projects/`, and `/skills/` works without a server.

GitHub Pages may require a public repository or an eligible paid GitHub plan for a private repository. If Pages is unavailable, check the repository's visibility and your GitHub plan.

GitHub Pages and Lovable publishing are independent: this workflow updates the GitHub Pages address, not the published Lovable address. No private keys or external services are required.
