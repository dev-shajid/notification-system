import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authApi } from "@/lib/auth-api";
import { useAuth } from "@/providers/auth-provider";

export function useLogin() {
  const { login } = useAuth();
  const router = useRouter();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authApi.login(email, password),
    onSuccess: (data) => {
      login(data.user, data.token);
      toast.success("Welcome back!");
      router.push("/notifications");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Login failed");
    },
  });
}

export function useRegister() {
  const { login } = useAuth();
  const router = useRouter();

  return useMutation({
    mutationFn: ({ name, email, password }: { name: string; email: string; password: string }) =>
      authApi.register(name, email, password),
    onSuccess: (data) => {
      login(data.user, data.token);
      toast.success("Account created");
      router.push("/notifications");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Registration failed");
    },
  });
}
