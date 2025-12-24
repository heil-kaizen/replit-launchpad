import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateLaunchRequest } from "@shared/routes";

export function useLaunches() {
  return useQuery({
    queryKey: [api.launches.list.path],
    queryFn: async () => {
      const res = await fetch(api.launches.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch launches");
      return api.launches.list.responses[200].parse(await res.json());
    },
  });
}

export function useLaunch(id: number) {
  return useQuery({
    queryKey: [api.launches.get.path, id],
    queryFn: async () => {
      const res = await fetch(api.launches.get.path.replace(":id", String(id)), {
        credentials: "include",
      });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch launch");
      return api.launches.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateLaunch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateLaunchRequest) => {
      const res = await fetch(api.launches.create.path, {
        method: api.launches.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.launches.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create launch");
      }
      return api.launches.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.launches.list.path] }),
  });
}
