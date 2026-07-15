import type {
  ThemeTemplate,
  SiteTheme,
} from "@/types/theme"

export function useThemeApi() {
  const api = useApi()

  const getThemeTemplates = async () => {
    return await api.request<ThemeTemplate[]>(
      "/api/landing/theme-templates/"
    )
  }

  const getThemeTemplate = async (id: number) => {
    return await api.request<ThemeTemplate>(
      `/api/landing/theme-templates/${id}/`
    )
  }

  const createThemeTemplate = async (data: FormData) => {
    return await api.request(
      "/api/landing/theme-templates/",
      {
        method: "POST",
        body: data,
      }
    )
  }

  const updateThemeTemplate = async (
    id: number,
    data: FormData
  ) => {
    return await api.request(
      `/api/landing/theme-templates/${id}/`,
      {
        method: "PUT",
        body: data,
      }
    )
  }

  const deleteThemeTemplate = async (id: number) => {
    return await api.request(
      `/api/landing/theme-templates/${id}/`,
      {
        method: "DELETE",
      }
    )
  }

  const getSiteThemes = async () => {
    return await api.request<SiteTheme[]>(
      "/api/landing/site-themes/"
    )
  }

  const getSiteTheme = async (id: number) => {
    return await api.request<SiteTheme>(
      `/api/landing/site-themes/${id}/`
    )
  }

  const getActiveTheme = async () => {
    return await api.request<SiteTheme>(
      "/api/landing/site-themes/active/"
    )
  }

  const createSiteTheme = async (data: FormData) => {
    return await api.request(
      "/api/landing/site-themes/",
      {
        method: "POST",
        body: data,
      }
    )
  }

  const updateSiteTheme = async (
    id: number,
    data: FormData
  ) => {
    return await api.request(
      `/api/landing/site-themes/${id}/`,
      {
        method: "PUT",
        body: data,
      }
    )
  }

  const deleteSiteTheme = async (id: number) => {
    return await api.request(
      `/api/landing/site-themes/${id}/`,
      {
        method: "DELETE",
      }
    )
  }

  const setActiveTheme = async (id: number) => {
    return await api.request(
      `/api/landing/site-themes/${id}/set_active/`,
      {
        method: "POST",
      }
    )
  }

  return {
    getThemeTemplates,
    getThemeTemplate,
    createThemeTemplate,
    updateThemeTemplate,
    deleteThemeTemplate,

    getSiteThemes,
    getSiteTheme,
    getActiveTheme,
    createSiteTheme,
    updateSiteTheme,
    deleteSiteTheme,
    setActiveTheme,
  }
}