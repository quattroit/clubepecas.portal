"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { ResendConfirmationButton } from "@/components/auth/ResendConfirmationButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { UserRole } from "@/contracts/common/enums";
import { ROUTES } from "@/constants/routes";
import { useLogin } from "@/hooks/api/useLogin";
import { getSafeAuthNextPath } from "@/lib/announce-flow";
import { getFriendlyErrorMessage, hasErrorCode } from "@/lib/auth/messages";

const loginSchema = z.object({
  email: z.string().min(1, "Informe o e-mail").email("E-mail inválido"),
  password: z.string().min(1, "Informe a senha"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const searchParams = useSearchParams();
  const nextPath = getSafeAuthNextPath(searchParams.get("next"));
  const registerHref = nextPath
    ? (`${ROUTES.REGISTER}?next=${encodeURIComponent(nextPath)}` as const)
    : ROUTES.REGISTER;

  const loginMutation = useLogin();
  const [needsRoleSelection, setNeedsRoleSelection] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    shouldFocusError: true,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isPending = loginMutation.isPending;
  const emailNotConfirmed = hasErrorCode(
    loginMutation.error,
    "authentication.email_not_confirmed",
  );
  const roleRequired =
    needsRoleSelection ||
    hasErrorCode(loginMutation.error, "authentication.role_required");

  const submitWithRole = (role?: UserRole) => {
    const values = getValues();
    loginMutation.mutate(
      {
        email: values.email,
        password: values.password,
        role,
      },
      {
        onError: (error) => {
          setNeedsRoleSelection(
            hasErrorCode(error, "authentication.role_required"),
          );
        },
        onSuccess: () => {
          setNeedsRoleSelection(false);
        },
      },
    );
  };

  const onSubmit = handleSubmit(() => {
    if (isPending) return;
    setNeedsRoleSelection(false);
    submitWithRole(undefined);
  });

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-5"
      noValidate
      aria-busy={isPending}
    >
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-h1">Entrar</h1>
        <p className="text-small">Acesse sua conta no ClubePeças.</p>
      </div>

      {loginMutation.isError && !roleRequired ? (
        <ErrorMessage
          title={emailNotConfirmed ? "E-mail não confirmado" : "Falha no login"}
          message={getFriendlyErrorMessage(loginMutation.error)}
        />
      ) : null}

      {emailNotConfirmed ? (
        <ResendConfirmationButton
          email={getValues("email")}
          label="Reenviar confirmação"
        />
      ) : null}

      {roleRequired ? (
        <div className="flex flex-col gap-3 rounded-md border p-4">
          <p className="text-small text-center">
            Este e-mail possui mais de um perfil. Como deseja entrar?
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="primary"
              className="w-full"
              disabled={isPending}
              onClick={() => submitWithRole(UserRole.Seller)}
            >
              Vendedor
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              disabled={isPending}
              onClick={() => submitWithRole(UserRole.ProfessionalBuyer)}
            >
              Comprador
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="login-email">E-mail</Label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          disabled={isPending}
          {...register("email")}
        />
        {errors.email ? (
          <p
            id="login-email-error"
            className="text-destructive text-xs"
            role="alert"
          >
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="login-password">Senha</Label>
          <Link
            href={ROUTES.FORGOT_PASSWORD}
            className="text-primary text-xs font-medium underline-offset-4 hover:underline"
          >
            Esqueci minha senha
          </Link>
        </div>
        <PasswordInput
          id="login-password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? "login-password-error" : undefined
          }
          disabled={isPending}
          {...register("password")}
        />
        {errors.password ? (
          <p
            id="login-password-error"
            className="text-destructive text-xs"
            role="alert"
          >
            {errors.password.message}
          </p>
        ) : null}
      </div>

      {!roleRequired ? (
        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isPending}
          aria-busy={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Entrando…
            </>
          ) : (
            "Entrar"
          )}
        </Button>
      ) : null}

      <p className="text-small text-center">
        Ainda não tem conta?{" "}
        <Link
          href={registerHref}
          className="text-primary font-medium underline-offset-4 hover:underline"
        >
          Cadastre-se
        </Link>
      </p>
    </form>
  );
}

export { LoginForm };
