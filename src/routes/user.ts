import { Hono } from "hono";
import { z } from 'zod';
import { zValidator } from "@hono/zod-validator";



const app = new Hono();
let users: Record<string, any> = {};



// User Schema ! 

const user_schema = z.object(
  {
    name: z.string(),
    age: z.number(),

  }
)

const user_info_schema = z.object({
  id: z.string(),
  name: z.string().optional(),
  age: z.number().optional(),

})

/*
      Example data  to be expected ! 
`` user_id: {
   "name": "str",
   "age":"int"
}

*/

app.get("/list", (c) => {

  return c.json(users)
})


app.post('/add', zValidator('json', user_schema), async (c) => {
  const valid_body = c.req.valid('json');
  const id = crypto.randomUUID();
  users[id] = { name: valid_body.name, age: valid_body.age }
  return c.json({
    "id": id,
    "user": users[id]
  }
  )

})

app.delete("/delete", zValidator('json', user_info_schema), async (c) => {
  const valid_body = c.req.valid('json');
  for (const id in users) {
    if (id == valid_body.id) {
      delete users[id]
      break
    }
  }
  return c.json({
    'delted_id': valid_body.id,
    'status': "200"
  })
})
app.patch("/update/:id", zValidator('json', user_info_schema), async (c) => {
  const id = c.req.param('id');
  const valid_body = c.req.valid('json');

  if (!users[id]) {
    return c.json({ message: 'user not found' }, 404);
  }

  if (!valid_body.name && !valid_body.age) {
    return c.json({ message: 'either name or age must be present' }, 400);
  }

  users[id] = { ...users[id], ...valid_body };

  return c.json({ message: 'updated', user: users[id] });
});

export default app
