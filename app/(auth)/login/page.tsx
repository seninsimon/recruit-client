"use client";

import { useForm } from "@mantine/form";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
} from "@mantine/core";
import { useLoginMutation } from "@/api/mutations/auth/login.mutation";
import { LoginRequest } from "@/api/services/auth/auth.type";

export default function LoginPage() {
  const { mutate, isPending } = useLoginMutation();

  const form = useForm({
    initialValues: { email: "", password: "" },
    validateInputOnChange: true,
    validate: {
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : "Enter a valid email"),
      password: (v) => (v.length >= 6 ? null : "Min 6 characters required"),
    },
  });

  const handleSubmit = form.onSubmit((values: LoginRequest) => mutate(values));

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#F9FAFB",
        padding: 20,
      }}
    >
      <Paper
        withBorder
        shadow="sm"
        p={30}
        style={{ width: "100%", maxWidth: 420 }}
      >
        <Title
          order={2}
          style={{
            color: "#1F2937",
            fontWeight: 600,
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          Sign In
        </Title>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <TextInput
            label="Email"
            placeholder="you@example.com"
            {...form.getInputProps("email")}
          />

          <PasswordInput
            label="Password"
            placeholder="Your password"
            {...form.getInputProps("password")}
          />

          <Button type="submit" loading={isPending} fullWidth>
            {isPending ? "Signing in..." : "Login"}
          </Button>
        </form>

        <p
          style={{
            marginTop: 16,
            fontSize: 12,
            color: "#6B7280",
            textAlign: "center",
          }}
        >
          Forgot password?{" "}
          <span
            style={{
              color: "#1F2937",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Reset
          </span>
        </p>
      </Paper>
    </div>
  );
}
