import prisma from "../config/prisma.js"; // ✅ CORRECTION 1 : ajout du .js

// find all blogs
export const findAllBlog = async (req, res) => {
    try {
        const blogs = await prisma.blog.findMany({ orderBy: { id: "desc" } }); // ✅ CORRECTION 2 : findMany (pas finMany)
        return res.status(200).json({ message: "Recuperation de tous les blogs", blogs });
    } catch (error) {
        return res.status(500).json({ error: "Erreur de recuperation de la liste des blogs" });
    }
};

// créer un blog
export const createBlog = async (req, res) => {
    try {
        const { title, description } = req.body;
        const blog = await prisma.blog.create({ data: { title, description } });
        return res.status(201).json({ message: "Blog créé avec succès", blog }); // ✅ CORRECTION 3 : message de succès (pas d'erreur) + renvoyer le blog
    } catch (error) {
        return res.status(500).json({ error: "Erreur de creation du blog" });
    }
};

// récupérer un blog par id
export const getBlogById = async (req, res) => {
    try {
        const id = parseInt(req.params.id); // ✅ CORRECTION 4 : parseInt (id est un Int dans le schéma)
        const blog = await prisma.blog.findUnique({ where: { id } });

        if (!blog) return res.status(404).json({ error: `Blog #${id} introuvable.` }); // ✅ CORRECTION 5 : gérer le cas null

        return res.status(200).json({ message: `Blog #${id} récupéré avec succès`, blog }); // ✅ CORRECTION 6 : réponse manquante
    } catch (error) {
        return res.status(500).json({ error: "Erreur de recuperation du blog by id" });
    }
};

// mettre à jour un blog
export const updateBlog = async (req, res) => {
    try {
        const id = parseInt(req.params.id); // ✅ CORRECTION 7 : parseInt
        const { title, description } = req.body;
        const blog = await prisma.blog.update({ where: { id }, data: { title, description } });
        return res.status(200).json({ message: "Le blog a bien ete mis a jour", blog });
    } catch (error) {
        return res.status(500).json({ error: "Erreur lors de la mise a jour du blog" });
    }
};

// supprimer un blog
export const deleteBlog = async (req, res) => {
    try {
        const id = parseInt(req.params.id); // ✅ CORRECTION 8 : parseInt
        await prisma.blog.delete({ where: { id } });
        return res.status(200).json({ message: "Blog supprimé avec succès" }); // ✅ CORRECTION 9 : réponse de succès manquante (était dans le catch !)
    } catch (error) {
        return res.status(500).json({ error: "Erreur lors de la suppression du blog" });
    }
};