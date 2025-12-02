import estilo from "./Login.module.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import api from "../services/api";

const schemaLogin = z.object({
  username: z
    .string()
    .trim()
    .min(1, "Informe um nome")
    .max(25, "Máximo de 25 caracteres"),

  password: z
    .string()
    .trim()
    .min(1, "Informe uma senha")
    .max(15, "Máximo de 15 caracteres"),
});

export function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaLogin),
  });

  // 🔥 ALTERAÇÃO: função de login chamando o backend
  async function enviarDados(data) {
    try {
      const response = await api.post("/token/", {
        username: data.username,
        password: data.password,
      });

      const { access, refresh } = response.data;

      // salvar tokens
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      console.log("Login realizado com sucesso!");
      navigate("/inicial");

    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Usuário ou senha incorretos!");
    }
  }

  return (
    <section className={estilo.container}>
      <form className={estilo.formulario} onSubmit={handleSubmit(enviarDados)}>
        <h2 className={estilo.titulo}>Acesso ao Sistema</h2>

        <label htmlFor="usuario">Usuário:</label>
        <input
          id="usuario"
          type="text"
          placeholder="Digite seu usuário"
          {...register("username")}
        />
        {errors.username && (
          <p className={estilo.erro}>{errors.username.message}</p>
        )}

        <label htmlFor="senha">Senha:</label>
        <input
          id="senha"
          type="password"
          placeholder="Digite sua senha"
          {...register("password")}
        />
        {errors.password && (
          <p className={estilo.erro}>{errors.password.message}</p>
        )}

        <button className={estilo.botao}>Entrar</button>
      </form>
    </section>
  );
}
