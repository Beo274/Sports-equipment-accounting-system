import { toast } from "@/components/ui/toast";
import { apiRequest, StatusMapping } from "@/lib/api/client";
import ApiError from "@/types/apiError";
import { OrganizationResponse } from "@/types/organization/response";
import { StateCreator } from "zustand";
import { Store } from "..";

export interface OrganizationState {
  organizationId: number | null;
  organizations: OrganizationResponse[];
  organizationsLoading: boolean;

  fetchOrganizations: () => Promise<void>;

  setOrganization: (organizationId: number | null) => void;
}

export const useOrganizationSlice: StateCreator<
  Store,
  [],
  [],
  OrganizationState
> = (set) => ({
  organizationId: null,
  organizations: [],
  organizationsLoading: false,

  async fetchOrganizations() {
    try {
      set({ organizationsLoading: true });

      const organizations: OrganizationResponse[] =
        await apiRequest<OrganizationResponse[]>("/organization");
      set({ organizations });
    } catch (error) {
      toast.add({
        title: "Ошибка запроса организаций",
        description:
          error instanceof ApiError
            ? statusMapping.find[error.status]
            : "Неизвестаная оишбка",
        type: "error",
      });

      console.error(error);
    } finally {
      set({ organizationsLoading: false });
    }
  },

  setOrganization(organizationId) {
    set({ organizationId });
  },
});

const statusMapping: StatusMapping = {
  find: {
    500: "Ошибка сервера",
  },
};
