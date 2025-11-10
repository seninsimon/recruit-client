import { authService } from "@/api/services/auth/auth.service";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: authService.register,

    onError: (error: AxiosError<ApiErrorResponse>) => {
      const message = error.response?.data.message;
      notifications.show({
        title: "Registration failed",
        message,
        color: "red",
      });
    },

    onSuccess: () => {
      notifications.show({
        title: "Success",
        message: "Registered successfully",
        color: "blue",
      });
    },
  });
};
