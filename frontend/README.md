This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Chakra Component Snippet

If you don't already have the snippet, run the following command to add the `component-name` snippet
`npx @chakra-ui/cli snippet add component-name`

- if there is an error when running this command:
  `npx @chakra-ui/cli snippet add component-name`
  and if there is no `@chakra-ui/cli` installed, it will be prompted to install the package first, then proceed to Yes will give this essor
  ```
  node:internal/modules/esm/resolve:853
      throw new ERR_MODULE_NOT_FOUND(packageName, fileURLToPath(base), null);
  ```
- as a workaround try to install the `chakra-ui/cli` seperately using this command `npm i @chakra-ui/cli `
- then only run the `npx @chakra-ui/cli snippet add component-name`

# Build dockerfile

To build the Docker image, navigate to your project’s root directory in the terminal and run the following command:

```
docker build -t masak2-fe:latest .
```

This command tells Docker to build an image based on the Dockerfile in the current directory . and tag it with the name masak2-fe:latest.

# Run docker container

When you run your container, inject them with -e (environment variable) or (better) --env-file:

```
docker run -p 3000:3000 \
  -e MASAK_MASAK_BASE_API_URL=https://api.example.com/masak \
  -e MASAK_MASAK_API_KEY=supersecretkey \
  masak-masak:latest
```

Or with an .env file:

```
docker run -p 3000:3000 --env-file .env.local masak2-fe:latest
```
