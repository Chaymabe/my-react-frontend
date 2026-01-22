import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./LoginForm.css";
import type { FormData } from "./LoginForm.types";
import { INITIAL_FORM_DATA } from "./LoginForm.constants";

interface LoginFormProps {
  isSignup?: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ isSignup = false }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSignup && formData.password !== formData.confirmPassword) {
      alert(t("login.passwordMismatch"));
      return;
    }

    setLoading(true);

    try {
      const url = isSignup
        ? "http://localhost:5000/auth/signup"
        : "http://localhost:5000/auth/login";

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Erreur lors de la connexion/inscription");
        setLoading(false);
        return;
      }

      console.log("Succès :", data);

      if (!isSignup) {
        // Login réussi → stocker le token
        localStorage.setItem("token", data.token);
        navigate("/"); // redirection vers la page d'accueil
      } else {
        // Signup réussi → rediriger vers login pour se connecter
        navigate("/login");
        alert("Inscription réussie ! Connectez-vous.");
      }
    } catch (err: any) {
      console.error("Erreur fetch login/signup :", err);
      alert("Erreur serveur, impossible de se connecter/inscrire");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2>{isSignup ? t("login.signupTitle") : t("login.loginTitle")}</h2>
          <div className="header-underline"></div>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <div className="form-group">
                <input
                  type="text"
                  name="firstName"
                  placeholder={t("login.firstName")}
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="lastName"
                  placeholder={t("login.lastName")}
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder={t("login.email")}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder={t("login.password")}
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {isSignup && (
            <div className="form-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder={t("login.confirmPassword")}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading
              ? t("login.loading")
              : isSignup
              ? t("login.signupButton")
              : t("login.loginButton")}
          </button>

          <p className="auth-toggle">
            {isSignup ? t("login.alreadyHaveAccount") : t("login.noAccountYet")}
            <span onClick={() => navigate(isSignup ? "/login" : "/signup")}>
              {isSignup ? t("login.loginButton") : t("login.signupButton")}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
