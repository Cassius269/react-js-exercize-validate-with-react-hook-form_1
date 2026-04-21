import React from "react";
import { useForm } from "react-hook-form";
import "./assets/styles/App.scss";

export default function App() {
  // Gérer la validation de données avec yup

  // Gérer le formulaire
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // gestionnaire d'évenement de la soumission de formulaire
  const onSubmit = (data) => {
    console.log("Données soumises :", data);
  };

  return (
    <div>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Nom :</label>
          <input {...register("name")} />
        </div>

        <div>
          <label>Email :</label>
          <input {...register("email")} />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" {...register("password")} />
        </div>

        <button type="submit">S'inscrire</button>
      </form>
    </div>
  );
}
