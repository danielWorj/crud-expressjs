import express from "express";
import pkg from "@prisma/client";        // ← import par défaut
const { PrismaClient } = pkg;            // ← destructuration ensuite

const app = express();
app.use(express.json());


// Initialisation du client Prisma
const prisma = new PrismaClient();

// declaration d;une route get 
app.get("/test", (req, res) => {
    res.json({ message: "Notre premiere route fonctionne", status: 200 }); // jsoninsation d'une reponse 
});

// declaration d'une route post
app.post("/post", async (req, res) => {
    const { title, content } = req.body; // recupération des données du corps de la requête post 

    try {
        //on charge ces donnees recupere de la requete dans l'objet post et on le cree en base de données avec la methode create de prisma
        const post = await prisma.post.create({ 
            data: { title, content }
        });

        // on renvoie une reponse json avec un status code 201 (created) et le post créé
        return res.status(201).json({
            message: "Post créé avec succès",
            post: post
        });  // jsoninsation d'une reponse

    } catch (error) {
        // en cas d'erreur, on renvoie une reponse json avec un status code 500 (internal server error) et un message d'erreur
        return res.status(500).json({ error: "Erreur lors de la création du post" });
    }
    
});

// declaration d'une route get pour recuperer tous les posts
app.get('/posts', async (req,res)=>{
    try{
        const posts = await prisma.post.findMany();
        return res.status(200).json({
            message: "Posts récupérés avec succès",
            posts: posts
        });
    }catch(error){
        return res.status(500).json({ error: "Erreur lors de la récupération des posts" });
    }
}); 

//get post by id 
app.get('/post/:id', async (req,res)=>{
    try{
        const {id} = req.params; 

        const posts = await prisma.post.findUnique({
            where:{id: parseInt(id)}
        });
        return res.status(200).json({
            message: "Posts"+ id + "récupérés avec succès",
            posts: posts
        });
    }catch(error){
        return res.status(500).json({ error: "Erreur lors de la récupération des posts" });
    }
}); 


// declaration ppir la mise a jour d'un post
app.put('/post/:id', async (req,res)=>{
    const { id } = req.params; // recupération de l'id du post à mettre à jour depuis les paramètres de la requête
    const { title, content } = req.body; // recupération des nouvelles données du corps de la requête

    try{
        // on charge l'id et els datat dans l'objet a mettre a jour
        const post = await prisma.post.update({
            where: { id: parseInt(id) }, // on convertit l'id en entier
            data: { title, content } // on met à jour le titre et le contenu du post
        });

        // envoie d'un message pour assyr la mise a jour est effective
        return res.status(200).json({
            message: "Post mis à jour avec succès",
        });
    }catch(error){
        return res.status(500).json({ error: "Erreur lors de la mise à jour du post" });
    }
}); 


// declaration pour la supprensiion d'un post 
app.delete('/post/:id',async(req, res)=>{
    const {id} = req.params; // on recupere l'id de la requete 
    try{
        // suppression du post dont l'id eest l'id recupere
        await prisma.post.delete({
            where:{id:parseInt(id)}
        }); 
        res.status(200).json({message: "Le post a bien ete supprime"}); 
    }catch(error){
        res.status(500).json({message: "Erreyr de suppression du post"}); 
    }
}); 

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});