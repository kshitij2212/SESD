import App from "./app";
import PlayerRoutes from "./routes/player.routes";

const app = new App([new PlayerRoutes()]);

app.startServer();
