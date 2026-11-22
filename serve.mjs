// Proje kökünü http://localhost:3000 adresinde sunar (Vite dev server).
import { createServer } from "vite";
const server = await createServer({ server: { port: 3000 } });
await server.listen();
server.printUrls();
