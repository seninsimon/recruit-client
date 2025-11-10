"use client";
import {
  TextInput,
  PasswordInput,
  Select,
  Button,
  Paper,
  Title,
  SimpleGrid,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useRegisterMutation } from "@/api/mutations/auth/register.mutation";

export default function RegisterPage() {
  const { mutate, isPending } = useRegisterMutation();

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      city: "",
      state: "",
      pincode: "",
      phone: "",
    },

    validate: {
      name: (value) =>
        value.trim().length < 3 ? "Name must be at least 3 characters" : null,

      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email address",

      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,

      age: (value) =>
        Number(value) > 0 && Number(value) < 120 ? null : "Invalid age",

      city: (value) => (value ? null : "City is required"),

      state: (value) => (value ? null : "State is required"),

      pincode: (value) =>
        /^[0-9]{6}$/.test(value) ? null : "Pincode must be 6 digits",

      phone: (value) =>
        /^[0-9]{10}$/.test(value) ? null : "Phone must be 10 digits",
    },
  });

  const handleSubmit = async (values: any) => {
    mutate(values);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Paper
        withBorder
        shadow="sm"
        p={30}
        style={{
          width: "100%",
          maxWidth: 650,
          borderRadius: 8,
          fontFamily: "Inter, sans-serif",
        }}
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
          Register
        </Title>

        <form
          onSubmit={form.onSubmit(handleSubmit)}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <SimpleGrid cols={2} spacing={16}>
            <TextInput
              label="Full Name"
              placeholder="Enter your full name"
              {...form.getInputProps("name")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />

            <TextInput
              label="Email"
              type="email"
              placeholder="name@example.com"
              {...form.getInputProps("email")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />
          </SimpleGrid>

          <SimpleGrid cols={2} spacing={16}>
            <PasswordInput
              label="Password"
              placeholder="Enter password"
              {...form.getInputProps("password")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />

            <TextInput
              label="Age"
              placeholder="Your age"
              {...form.getInputProps("age")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />
          </SimpleGrid>

          <SimpleGrid cols={2} spacing={16}>
            <Select
              label="City"
              placeholder="Select city"
              data={["Bengaluru", "Kozhikode", "Mumbai", "Chennai"]}
              {...form.getInputProps("city")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />

            <Select
              label="State"
              placeholder="Select state"
              data={["Karnataka", "Maharashtra", "Tamil Nadu", "Kerala"]}
              {...form.getInputProps("state")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />
          </SimpleGrid>

          <SimpleGrid cols={2} spacing={16}>
            <TextInput
              label="Pincode"
              placeholder="Enter pincode"
              {...form.getInputProps("pincode")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />

            <TextInput
              label="Phone Number"
              placeholder="Enter phone number"
              {...form.getInputProps("phone")}
              styles={{
                input: { borderRadius: 8, borderColor: "#D1D5DB", padding: 10 },
              }}
            />
          </SimpleGrid>

          <Button
            type="submit"
            loading={isPending}
            
            fullWidth
          >
            Register
          </Button>
        </form>
      </Paper>
    </div>
  );
}
