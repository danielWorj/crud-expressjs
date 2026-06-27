import express from "express";
import "dotenv/config";
import postRoutes from "./src/routes/post.routes.js";
import blogRoutes from "./src/routes/blog.routes.js"; 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

//expose les routes de posts
app.use("/posts", postRoutes);
//expose les routes de blogs 
app.use("/blogs", blogRoutes); 

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});