import { authService } from "@/api/services/auth/auth.service";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: authService.login,

    onError: (error: AxiosError<ApiErrorResponse>) => {
      const message = error.response?.data.message;

      notifications.show({
        title: "Login failed",
        message,
        color: "red",
      });
    },

    onSuccess: () => {
      notifications.show({
        title: "Success",
        message: "Logged in successfully",
        color: "blue",
      });
    },
  });
};
