import React from "react";
import { useForm } from "react-hook-form";
import "./assets/styles/App.scss";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

export default function App() {
  // Gérer la validation de données avec yup

  const userSchema = yup.object({
    name: yup
      .string()
      .required("Le nom est requis")
      .min(3, "Minimum 3 caractères")
      .max(12, "Ne doit pas avoir plus de 12 caractères"),
    email: yup.string().required("L'email est requis").email("Email invalide"),
    password: yup
      .string()
      .required("Le mot de passe est requis")
      .min(6, "Minimum 6 caractères"),
  });
  // Gérer le formulaire
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: yupResolver(userSchema), // lier le schéma de validation de données au formulaire
    // criteriaMode: "all", // activer l'affichage de toutes les erreurs
  });

  // gestionnaire d'évenement de la soumission de formulaire
  const onSubmit = async (data) => {
    console.log("Données soumises :", data);

    try {
      const response = await fetch("https://www.restapi.fr/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Nouvel utilisateur", data);
      }
    } catch (error) {
      console.log(`Erreur: ${error.message}`);
    }
  };

  return (
    <div className="container">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-2">
          <label className="form-label">Nom :</label>
          <input className="form-control" {...register("name")} />
          {errors?.name && <p className="text-danger">{errors.name.message}</p>}
        </div>

        <div className="mt-2">
          <label className="form-label">Email :</label>
          <input className="form-control" {...register("email")} />{" "}
          {errors?.email && (
            <p className="text-danger">{errors.email.message}</p>
          )}
        </div>

        <div className="mt-2">
          <label className="form-label">Mot de passe :</label>
          <input
            className="form-control"
            type="password"
            {...register("password")}
          />
          {errors?.password && (
            <p className="text-danger">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-secondary text-white mt-3">
          S'inscrire
        </button>
      </form>
    </div>
  );
}
