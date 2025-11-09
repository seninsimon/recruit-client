import { authService } from "@/services/auth/auth.service";
import { useMutation } from "@tanstack/react-query";

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: authService.register,
  });
};
