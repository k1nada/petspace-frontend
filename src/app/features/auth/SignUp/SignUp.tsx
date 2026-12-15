"use client";

import { ROUTES } from "@/routes/routes";
import { useRouter } from "@/i18n/navigation";
import styles from "./SignUp.module.scss";
import { useForm } from "react-hook-form";
import {
  emailValidationMax,
  emailValidationPattern,
  nameValidationPattern,
  passwordValidationMax,
  passwordValidationMin,
  passwordValidationPattern,
  requiredValidation,
  usernameValidationMax,
  usernameValidationMin,
  usernameValidationPattern,
} from "@/utils/validations";
import { useTranslations } from "next-intl";
import { Input } from "@/app/uikit/form/Input/Input";
import { Button } from "@/app/uikit/form/Button/Button";
import { ButtonLink } from "@/app/uikit/navigation/ButtonLink/ButtonLink";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { FormField } from "@/app/uikit/form/FormField/FormField";
import { signUp } from "@/services/api/auth";
import { reconnectSocket } from "@/services/socket";
import { SignUpData } from "@/types";
import { useAuthStore } from "@/app/hooks/auth/useAuthStore";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export const SignUp = () => {
  const t = useTranslations();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpData>();

  const handleError = (e: unknown) => {
    if (!isAxiosError(e)) {
      toast.error(t("toasts.error"));
      return;
    }
    const type = e.response?.data?.type;
    if (type === "EMAIL_ALREADY_EXISTS") {
      toast.error(t("errors.EMAIL_ALREADY_EXISTS"));
    } else if (type === "USERNAME_ALREADY_EXISTS") {
      toast.error(t("errors.USERNAME_ALREADY_EXISTS"));
    } else {
      toast.error(t("toasts.error"));
    }
  };

  const onSubmit = async (data: SignUpData) => {
    try {
      const { token } = await signUp(data);

      localStorage.setItem("token", token);
      reconnectSocket();
      useAuthStore.getState().fetchCurrentUser();
      router.push(ROUTES.registrationSteps);
    } catch (e) {
      handleError(e);
    }
  };

  return (
    <form className={styles.signUpForm} onSubmit={handleSubmit(onSubmit)}>
      <div>
        <h1 className={styles.title}>{t("signUp.title")}</h1>
        <p className={styles.subtitle}>{t("signUp.subtitle")}</p>
      </div>
      <div className={styles.fields}>
        <FormField
          id="name"
          label={t("signUp.name")}
          hint={t("signUp.displayNameHint")}
          error={errors.name?.message}
        >
          <Input
            {...register("name", {
              required: t(requiredValidation),
              minLength: usernameValidationMin(t),
              maxLength: usernameValidationMax(t),
              pattern: nameValidationPattern(t),
            })}
            id="name"
            type="text"
            appearance="primary"
            placeholder={t("signUp.namePlaceholder")}
            autoComplete="off"
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="username"
          label={t("signUp.username")}
          hint={t("signUp.displayUsernameHint")}
          error={errors.username?.message}
        >
          <Input
            {...register("username", {
              required: t(requiredValidation),
              minLength: usernameValidationMin(t),
              maxLength: usernameValidationMax(t),
              pattern: usernameValidationPattern(t),
            })}
            id="username"
            type="text"
            appearance="primary"
            placeholder={t("signUp.usernamePlaceholder")}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="email"
          label={t("common.email")}
          error={errors.email?.message}
        >
          <Input
            {...register("email", {
              required: t(requiredValidation),
              maxLength: emailValidationMax(t),
              pattern: emailValidationPattern(t),
            })}
            id="email"
            type="email"
            appearance="primary"
            placeholder={t("signUp.emailPlaceholder")}
            autoComplete="username"
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="password"
          label={t("common.password")}
          error={errors.password?.message}
        >
          <div className={styles.password}>
            <Input
              {...register("password", {
                required: t(requiredValidation),
                minLength: passwordValidationMin(t),
                maxLength: passwordValidationMax(t),
                pattern: passwordValidationPattern(t),
              })}
              id="password"
              type={showPassword ? "text" : "password"}
              appearance="primary"
              className={styles.passwordInput}
              placeholder={t("signUp.passwordPlaceholder")}
              autoComplete="new-password"
              disabled={isSubmitting}
            />
            <Button
              appearance="ghost"
              className={styles.passwordButton}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
            </Button>
          </div>
        </FormField>

        <div className={styles.buttons}>
          <Button type="submit" appearance="primary" disabled={isSubmitting}>
            {t("common.createAccount")}
          </Button>
          <ButtonLink href={ROUTES.signin} appearance="secondary">
            {t("signUp.haveAccount")}
          </ButtonLink>
        </div>
      </div>
    </form>
  );
};
