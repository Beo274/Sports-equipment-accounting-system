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
  addOrganization: (name: string) => Promise<OrganizationResponse | undefined>;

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

  async addOrganization(name: string) {
    try {
      set({ organizationsLoading: true });

      return await apiRequest<OrganizationResponse>("/organization", {
        method: "POST",
        body: JSON.stringify({ name: name }),
      });
    } catch (error) {
      toast.add({
        title: "Ошибка добавления организации",
        description:
          error instanceof ApiError
            ? statusMapping.add[error.status]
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
  add: {
    500: "Ошибка сервера",
    409: "Организация с таким именем уже создана",
  },
};
