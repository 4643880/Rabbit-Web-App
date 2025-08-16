import { app } from "./app.js";

app.listen(process.env.PORT || 8080, () => {
  console.log(`Connected to PORT: http://localhost:${process.env.PORT}`);
});
