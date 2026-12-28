# vageesh.in

My portfolio, written as a git log: work and side projects are commits on their own branches, and Orbit, the platform I'm building, gets an interactive demo.

Live at [www.vageesh.in](https://www.vageesh.in).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
```

## Where things live

- `data/`: the log, projects, jobs, stack and Orbit roadmap, in plain TypeScript. The build checks that every tool in the stack is used by a job or project.
- `components/`: the log graph, the Orbit demos, the stack map, the command palette (`Ctrl K` or `/`) and the contact box.
- `app/`: the page and its copy, metadata, Open Graph image, icons, sitemap and robots.

Built with Next.js and Tailwind CSS, set in Hubot Sans, with GitHub's Primer colours. Deployed on Vercel.
