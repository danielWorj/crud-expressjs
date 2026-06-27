import prisma from "../config/prisma.js";

//le controllelr 

//la methode de creation avec la reqyete et la reponse 
export const createPost = async (req, res) => {
    try {
        //on recupere les title et content du body de la requete 
        const { title, content } = req.body;
        //on insert les variables title , content dans l'objet post et ensuite on l'insert dans la bd 
        const post = await prisma.post.create({ data: { title, content } });
        //on renvoie la reponse un message et l'objet cree 
        return res.status(201).json({ message: "Post créé avec succès.", post });

    } catch (error) {
        //si la ceration n/est pas effective
        return res.status(500).json({ error: "Erreur lors de la création du post." });
    }
};

// la methode de find all des posts 
export const getAllPosts = async (req, res) => {
    try {
        // find all by ordere id desc 
        const posts = await prisma.post.findMany({ orderBy: { id: "desc" } });
        // renvoie la reponse 
        return res.status(200).json({ message: "Posts récupérés avec succès.", posts });
    } catch (error) {
        //erreur au cas ou il y'a erreur 
        return res.status(500).json({ error: "Erreur lors de la récupération des posts." });
    }
};

//Methode de recupereation du post a partur de son id avec l'id en parametre /:id 
export const getPostById = async (req, res) => {
    try {
        //on recupere d'abord l'id
        const id = parseInt(req.params.id);
        //find by id where id = id
        const post = await prisma.post.findUnique({ where: { id } });

        // s'il y'a pas le post pn affcihe le message de post introuvable dans la bd
        if (!post) return res.status(404).json({ error: `Post #${id} introuvable.` });
        // s'il y;a le post on affche le message et le post recupere
        return res.status(200).json({ message: `Post #${id} récupéré avec succès.`, post });
    } catch (error) {
        //gestion des erreurs
        return res.status(500).json({ error: "Erreur lors de la récupération du post." });
    }
};

//Methode de mise a jour du post 
export const updatePost = async (req, res) => {
    try {
        //recupereaion de l'od /:id
        const id = parseInt(req.params.id);
        //recuperation des vakeurs contenusa dans les champs
        const { title, content } = req.body;
        //on lance la mise a jour dans l'objet d'id tel et avec les donnees
        const post = await prisma.post.update({ where: { id }, data: { title, content } });
        //renvoie de la repponse 
        return res.status(200).json({ message: `Post #${id} mis à jour avec succès.`, post });
    } catch (error) {
        return res.status(500).json({ error: "Erreur lors de la mise à jour du post." });
    }
};

//Methode de suppression
export const deletePost = async (req, res) => {
    try {
        //recuperation de l'id dans la erequete 
        const id = parseInt(req.params.id);
        // suppression du psot avec l'id 
        await prisma.post.delete({ where: { id } });
        //renvoue de la reponse 
        return res.status(200).json({ message: `Post #${id} supprimé avec succès.` });
    } catch (error) {
        return res.status(500).json({ error: "Erreur lors de la suppression du post." });
    }
};