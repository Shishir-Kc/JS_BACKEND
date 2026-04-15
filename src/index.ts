import { Hono } from 'hono';
import user from "./routes/user";

const app = new Hono()
app.get("/", (c) => {
  return c.text("this is a test backend code ! ")
})

app.route('/user', user)


export default app
